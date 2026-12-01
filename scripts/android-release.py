"""Sign and verify a release APK without putting keys or passwords in a repository."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import subprocess
import tempfile


def run(args, env=None):
    result = subprocess.run([str(arg) for arg in args], env=env, text=True, capture_output=True)
    if result.returncode:
        raise RuntimeError(result.stdout + result.stderr)
    return result.stdout + result.stderr


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--name', required=True, help='Stable app slug; selects its private signing key')
    parser.add_argument('--input', type=Path, help='APK from assembleRelease')
    parser.add_argument('--output', type=Path, help='Versioned, signed distribution APK')
    parser.add_argument('--create-key', action='store_true', help='Create a dedicated key if none exists')
    parser.add_argument('--key-only', action='store_true')
    parser.add_argument('--java-home', type=Path, default=Path.home() / '.jdks' / 'jbr-21.0.11')
    parser.add_argument('--sdk', type=Path, default=Path(os.environ['LOCALAPPDATA']) / 'Android' / 'sdk')
    args = parser.parse_args()
    if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', args.name):
        parser.error('--name must be a lowercase app slug')
    if not args.key_only and (not args.input or not args.output):
        parser.error('--input and --output are required unless --key-only is used')

    key_dir = Path.home() / '.android' / 'release-keystores'
    key_dir.mkdir(parents=True, exist_ok=True)
    key_path = key_dir / f'{args.name}.p12'
    properties_path = key_dir / f'{args.name}.properties'
    java = args.java_home / 'bin' / 'java.exe'
    keytool = args.java_home / 'bin' / 'keytool.exe'
    signing_env = os.environ.copy()
    if properties_path.exists():
        properties = dict(line.strip().split('=', 1) for line in properties_path.read_text().splitlines()
                          if line.strip() and not line.startswith('#'))
        if Path(properties['storeFile']).resolve() != key_path.resolve() or not key_path.is_file():
            raise RuntimeError('Existing signing properties and keystore do not agree; refusing to replace them')
    else:
        if not args.create_key or key_path.exists():
            raise RuntimeError('A matching private keystore/properties pair is required; refusing to replace an existing key')
        password = secrets.token_urlsafe(48)
        signing_env['CODEX_APK_STORE_PASSWORD'] = password
        run([keytool, '-genkeypair', '-keystore', key_path, '-storetype', 'PKCS12',
             '-alias', 'release', '-keyalg', 'RSA', '-keysize', '3072', '-validity', '10000',
             '-dname', 'CN=Nur Mohammad Bijoy, C=BD',
             '-storepass:env', 'CODEX_APK_STORE_PASSWORD', '-keypass:env', 'CODEX_APK_STORE_PASSWORD', '-noprompt'], signing_env)
        properties = {'storeFile': key_path.as_posix(), 'storePassword': password,
                      'keyAlias': 'release', 'keyPassword': password}
        # Credentials are written only outside the repositories/public download folders.
        with properties_path.open('x', encoding='utf-8') as stream:
            stream.write(''.join(f'{key}={value}\n' for key, value in properties.items()))
    if args.key_only:
        print(json.dumps({'app': args.name, 'signing_properties': str(properties_path)}))
        return

    tools_dir = args.sdk / 'build-tools' / '36.0.0'
    signer = [java, '-jar', tools_dir / 'lib' / 'apksigner.jar']
    info = run([tools_dir / 'aapt.exe', 'dump', 'badging', args.input])
    if 'application-debuggable' in info:
        raise RuntimeError('Refusing a debuggable APK; build the release variant first')
    package = re.search(r"package: name='([^']+)' versionCode='([^']+)' versionName='([^']+)'", info)
    sdk = re.search(r"sdkVersion:'(\d+)'", info)
    if not package or not sdk:
        raise RuntimeError('Cannot read APK package/version/minimum SDK')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    if args.output.exists():
        raise RuntimeError(f'Refusing to replace an existing distribution APK: {args.output}')
    signing_env['CODEX_APK_STORE_PASSWORD'] = properties['storePassword']
    signing_env['CODEX_APK_KEY_PASSWORD'] = properties['keyPassword']
    with tempfile.TemporaryDirectory(prefix=f'{args.name}-release-') as temp:
        aligned = Path(temp) / 'aligned.apk'
        signed = Path(temp) / 'signed.apk'
        run([tools_dir / 'zipalign.exe', '-P', '16', '-f', '4', args.input, aligned])
        run([*signer, 'sign', '--ks', key_path, '--ks-key-alias', properties['keyAlias'],
             '--ks-pass', 'env:CODEX_APK_STORE_PASSWORD', '--key-pass', 'env:CODEX_APK_KEY_PASSWORD',
             '--out', signed, aligned], signing_env)
        verification = run([*signer, 'verify', '--verbose', '--print-certs', signed])
        if 'CN=Android Debug' in verification:
            raise RuntimeError('Refusing a debug signing certificate')
        run([tools_dir / 'zipalign.exe', '-c', '-P', '16', '4', signed])
        args.output.write_bytes(signed.read_bytes())
    cert = re.search(r'certificate SHA-256 digest: (\w+)', verification)
    cert_sha1 = re.search(r'certificate SHA-1 digest: (\w+)', verification)
    with args.output.open('rb') as stream:
        digest = hashlib.file_digest(stream, 'sha256').hexdigest()
    metadata = {'app': args.name, 'package': package[1], 'version_code': int(package[2]),
                'version': package[3], 'min_sdk': int(sdk[1]), 'debuggable': False,
                'bytes': args.output.stat().st_size,
                'sha256': digest, 'certificate_sha256': cert[1] if cert else None,
                'certificate_sha1': cert_sha1[1] if cert_sha1 else None, 'artifact': args.output.name}
    args.output.with_suffix('.apk.json').write_text(json.dumps(metadata, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(metadata, indent=2))


if __name__ == '__main__':
    main()

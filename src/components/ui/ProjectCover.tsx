import type { CSSProperties } from 'react'
import { BookOpen, Check, ChevronRight, FileText, Folder, Image, Landmark, LockKeyhole, Power, Scale, Search, ShieldCheck, Sun, Volume2, Zap } from 'lucide-react'
import type { Project } from '@/data/projects'
import '@fontsource/hind-siliguri/400.css'
import './ProjectCover.css'

function Rules({ count = 4 }: { count?: number }) {
  return <div className="pc-rules">{Array.from({ length: count }, (_, index) => <i key={index} />)}</div>
}

function Artwork({ project }: { project: Project }) {
  switch (project.cover.motif) {
    case 'law':
      return <div className="pc-law"><div className="pc-law-book"><span>বাংলাদেশের আইন</span><Scale /><Rules count={3} /><small>LAW & JUSTICE</small></div><div className="pc-book-edge" /></div>
    case 'study':
      return <div className="pc-screenshot"><div className="pc-phone"><img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" /></div><span className="pc-image-label">App screenshot</span></div>
    case 'dictionary':
      return <div className="pc-word-stack"><div className="pc-word-back">অ আ ক খ</div><div className="pc-word-card"><span className="pc-mini">ENGLISH / বাংলা</span><strong>word<span>শব্দ</span></strong><small>/wɜːd/ <em>noun</em></small><div className="pc-word-bottom"><BookOpen size={15} /><i /><Volume2 size={15} /></div></div></div>
    case 'archive':
      return <div className="pc-archive"><div className="pc-folder-tab">INFOSEC / ARCHIVE</div><div className="pc-archive-paper"><ShieldCheck /><Rules count={2} /></div><div className="pc-archive-front"><Folder /><span>Past papers<small>Questions · Answers · Revision</small></span></div></div>
    case 'bank':
      return <div className="pc-bank"><Landmark className="pc-bank-mark" strokeWidth={1.2} /><div className="pc-notebook"><span className="pc-mini">VIVA / REVISION</span>{['Banking', 'Economics', 'Current affairs'].map(text => <p key={text}><span><Check size={10} /></span>{text}</p>)}</div></div>
    case 'controls':
      return <div className="pc-control-panel"><div className="pc-control-grid">{[Power, Sun, Zap, Volume2].map((Icon, index) => <span key={index}><Icon strokeWidth={1.5} /></span>)}</div><div className="pc-slider"><Sun size={12} /><i><b /></i></div><div className="pc-slider"><Volume2 size={12} /><i><b /></i></div></div>
    case 'anchor':
      return <div className="pc-files"><div className="pc-files-bar"><Folder size={14} /><span>My files</span><Search size={12} /></div><div className="pc-file-grid">{[{ Icon: FileText, text: 'Documents' }, { Icon: Image, text: 'Images' }, { Icon: Folder, text: 'Archives' }].map(({ Icon, text }) => <div key={text}><Icon /><span>{text}</span></div>)}</div><div className="pc-vault"><LockKeyhole size={13} /><span>Private vault</span><ChevronRight size={13} /></div></div>
    case 'memory':
      return <div className="pc-editorial"><div className="pc-editorial-left"><small>THE MEMORY ISSUE</small><strong>The little<br />things.</strong><Rules count={5} /><span>01 — A story to keep</span></div><div className="pc-editorial-right"><div className="pc-editorial-photo"><svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice"><rect width="100" height="130" fill="#b6b7ac" /><circle cx="70" cy="34" r="15" fill="#f2d2a3" /><path d="M0 92 36 43 100 113V130H0Z" fill="#576e62" /><path d="M0 118 63 67 100 96V130H0Z" fill="#8c9a80" /></svg></div><span>Some days become stories.</span><Rules count={2} /></div></div>
    case 'vocab':
      return <div className="pc-vocab"><div className="pc-vocab-word"><span className="pc-mini">A LITTLE EVERY DAY</span><strong>Learn.<br />Recall.<br />Repeat.</strong><div><Check size={12} /> Make it a habit.</div></div><div className="pc-vocab-phone"><img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" /></div><span className="pc-image-label">Design preview</span></div>
    case 'scan':
      return <div className="pc-scan"><div className="pc-scan-paper"><span className="pc-mini">QUESTION PAPER</span><div className="pc-question"><b>01</b><Rules count={3} /></div>{['A', 'B', 'C'].map((letter, index) => <div className={`pc-answer ${index === 1 ? 'pc-answer-checked' : ''}`} key={letter}><span>{index === 1 ? <Check size={9} /> : letter}</span><i /></div>)}</div><i className="pc-scan-corner pc-scan-corner-a" /><i className="pc-scan-corner pc-scan-corner-b" /><span className="pc-scan-check"><Check /></span></div>
    case 'ledger':
      return <div className="pc-ledger"><div className="pc-ledger-head"><span>আজকের হিসাব</span><span>৳</span></div><div className="pc-ledger-columns"><span>বিবরণ</span><span>হিসাব</span></div>{['বিক্রি', 'মজুত', 'বাকি'].map((text, index) => <div className="pc-ledger-row" key={text}><span>{text}</span><i style={{ width: `${48 + index * 9}%` }} /></div>)}<div className="pc-ledger-total"><span>সব এক জায়গায়</span><Check size={14} /></div></div>
    case 'pdf':
      return <div className="pc-pdf"><div className="pc-pdf-brand"><img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" /></div><div className="pc-pdf-page"><span className="pc-mini">A CLEARER READ</span><strong>Read between<br />the lines.</strong><Rules count={3} /><mark /><Rules count={3} /><span className="pc-pdf-note"><FileText size={12} /> Read · OCR · Annotate</span></div></div>
  }
}

/** Original product icons, actual interface captures and purpose-specific editorial artwork. */
export function ProjectCover({ project, detail = false }: { project: Project; detail?: boolean }) {
  const description = project.image
    ? `${project.title}: ${project.imageAlt}. ${project.cover.headline}`
    : `${project.title} branded artwork: ${project.cover.headline} ${project.cover.detail}`

  return (
    <figure
      className={`project-cover pc-motif-${project.cover.motif}${project.featured && !detail ? ' pc-featured' : ''}${detail ? ' pc-detail' : ''}`}
      style={{ '--pc-accent': project.cover.accent } as CSSProperties}
      role="img"
      aria-label={description}
    >
      <div className="pc-copy" aria-hidden="true">
        <img className="pc-icon" src={project.icon} alt="" loading="lazy" decoding="async" />
        <span className="pc-kicker">{project.cover.label}</span>
        <strong className="pc-headline">{project.cover.headline}</strong>
        <span className="pc-detail-copy">{project.cover.detail}</span>
      </div>
      <div className="pc-art" aria-hidden="true"><Artwork project={project} /></div>
      <span className="pc-edition" aria-hidden="true">{project.platforms.join(' + ')} <i /> {String(projectsIndex(project)).padStart(2, '0')}</span>
    </figure>
  )
}

function projectsIndex(project: Project) {
  return ['law', 'study', 'dictionary', 'archive', 'bank', 'controls', 'anchor', 'memory', 'vocab', 'scan', 'ledger', 'pdf'].indexOf(project.cover.motif) + 1
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, GitFork, Globe, Search, Star, type LucideIcon } from 'lucide-react'
import { projectCategories, projects, type Project } from '@/data/projects'
import { site } from '@/data/site'
import { ProjectCover } from '@/components/ui/ProjectCover'
import { GithubIcon } from '@/components/ui/Icons'
import { Modal } from '@/components/ui/Modal'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StatusChip } from '@/components/ui/StatusChip'
import { useGithub } from '@/hooks/useGithub'
import { useMedia } from '@/hooks/useMedia'
import { cn } from '@/lib/cn'
import { relativeTime } from '@/lib/format'
import { onSpotMove } from '@/lib/spotlight'
import './ProjectPost.css'

interface LinkSpec {
  href: string
  label: string
  icon: LucideIcon | 'github'
  download?: boolean
}

function linksOf(p: Project): LinkSpec[] {
  const list: LinkSpec[] = []
  if (p.download) list.push({ href: p.download.href, label: p.download.label, icon: Download, download: p.download.href.startsWith('/') })
  if (p.repo) list.push({ href: `https://github.com/${site.github}/${p.repo}`, label: 'Source on GitHub', icon: 'github' })
  if (p.live) list.push({ href: p.live, label: 'Live site', icon: Globe })
  return list
}

function IconLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-1">
      {linksOf(project).filter((link) => link.icon !== Download).map(({ href, label, icon }) => {
        const Icon = icon === 'github' ? null : icon
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title}: ${label}`}
            title={label}
            className="grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-accent-ink"
          >
            {Icon ? <Icon size={18} /> : <GithubIcon size={18} />}
          </a>
        )
      })}
    </div>
  )
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const gh = useGithub()
  const repo =
    p.repo && gh.status === 'ready' ? gh.data.repos.find((r) => r.name.toLowerCase() === p.repo!.toLowerCase()) : undefined
  const wide = p.featured

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={onSpotMove}
      id={`project-${p.id}`}
      aria-labelledby={`title-${p.id}`}
      className={cn('card spot group flex min-w-0 flex-col', wide && 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-2')}
    >
      <div className={cn('relative overflow-hidden border-b border-line', wide ? 'aspect-[16/9] lg:aspect-auto lg:min-h-72 lg:border-r lg:border-b-0' : 'aspect-[16/9]')}>
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          <ProjectCover project={p} />
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="tag bg-surface/80 backdrop-blur">{p.category}</span>
        </div>
        <span className="tag absolute top-3 right-3 bg-surface/80 backdrop-blur">{p.year}</span>
        {wide && (
          <span className="tag absolute bottom-3 left-3 !border-accent/60 bg-surface/80 !text-accent-ink backdrop-blur">Featured</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <StatusChip status={p.status} />
          <span className="font-mono text-xs text-ink-3">{p.platforms.join(' · ')}</span>
        </div>
        <h3 id={`title-${p.id}`} className={cn('font-display leading-tight font-semibold tracking-tight [font-stretch:88%]', wide ? 'text-[clamp(1.9rem,3vw,2.4rem)]' : 'text-[1.7rem]')}>
          {p.title}
        </h3>
        <p className="mt-2 text-[0.95rem] text-ink-2">{p.blurb}</p>

        {p.highlights && (
          <ul className="mt-4 space-y-1.5 text-sm text-ink-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span aria-hidden className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          {p.download ? (
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <a href={p.download.href} download={p.download.href.startsWith('/') || undefined}
                target={p.download.href.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer"
                aria-label={`${p.title}: ${p.download.label}`} className="chip !border-accent/40 !text-accent-ink hover:!border-accent">
                <Download size={14} /> {p.download.label}
              </a>
              <span className="font-mono text-[0.65rem] text-ink-3">{p.download.version} · {p.download.size}</span>
            </div>
          ) : (
            <p className="mb-4 font-mono text-xs text-ink-3">{p.availability}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <button type="button" className="chip" onClick={() => onOpen(p)} aria-haspopup="dialog" aria-label={`Read about ${p.title}`}>
              Project post <ArrowUpRight size={13} />
            </button>
            {repo && (
              <p className="flex items-center gap-3 font-mono text-xs text-ink-3">
                <span className="flex items-center gap-1">
                  <Star size={13} /> {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={13} /> {repo.forks_count}
                </span>
                <span>pushed {relativeTime(repo.pushed_at)}</span>
              </p>
            )}
            <IconLinks project={p} />
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function CaseSection({ n, title, children }: { n: string; title: string; children: string }) {
  return (
    <section className="project-post-story">
      <h4 className="flex items-baseline gap-2 font-mono text-xs tracking-widest text-ink-3 uppercase">
        <span className="text-accent-ink">{n}</span> {title}
      </h4>
      <p>{children}</p>
    </section>
  )
}

function ProjectDetail({ project: p }: { project: Project }) {
  const links = linksOf(p)
  const expanded = useMedia('(min-width: 1100px) and (min-height: 840px)')
  const [page, setPage] = useState('overview')
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/#projects/${p.id}`)
      setCopied(true)
      setCopyFailed(false)
    } catch {
      setCopyFailed(true)
    }
  }
  return (
    <article className={cn('project-post', expanded && 'project-post-expanded')}>
      <div className="project-post-topbar">
        <span className="eyebrow">Project post</span>
        <span className="project-post-path">{p.id}</span>
      </div>

      <div className="project-post-main">
        <aside className="project-post-visual" aria-label="Project artwork and features">
          <div className="project-post-cover"><ProjectCover project={p} detail /></div>
          {expanded && <ProjectFeatures project={p} />}
        </aside>

        <div className="project-post-copy">
          <header className="project-post-heading">
            <img className="project-post-icon" src={p.icon} alt="" />
            <div>
              <div className="project-post-tags"><span className="tag">{p.category}</span><StatusChip status={p.status} /></div>
              <h3 id="project-dialog-title" className="display">{p.title}</h3>
            </div>
          </header>

          {!expanded && (
            <div className="project-post-tabs" role="group" aria-label="Project post sections">
              {[['overview', 'Overview'], ['features', 'Features'], ['idea', 'The idea'], ['build', 'The build']].map(([id, label]) => (
                <button key={id} type="button" className="chip" aria-pressed={page === id} aria-controls="project-post-content" onClick={() => setPage(id)}>{label}</button>
              ))}
            </div>
          )}

          <div id="project-post-content" className="project-post-content" aria-live={expanded ? undefined : 'polite'}>
            {(expanded || page === 'overview') && <div className="project-post-overview">
              <p className="project-post-blurb">{p.blurb}</p>
              <dl className="project-post-meta">
                <div><dt className="eyebrow">Platform</dt><dd>{p.platforms.join(' · ')}</dd></div>
                <div><dt className="eyebrow">Year</dt><dd>{p.year}</dd></div>
                <div className="project-post-stack"><dt className="eyebrow">Built with</dt><dd>{p.stack.join(' · ')}</dd></div>
              </dl>
            </div>}
            {!expanded && page === 'features' && <ProjectFeatures project={p} />}
            {(expanded || page === 'idea') && <CaseSection n="01" title="The idea">{p.case.problem}</CaseSection>}
            {(expanded || page === 'build') && <CaseSection n="02" title="The build">{p.case.approach}</CaseSection>}
            {p.case.learned && (expanded || page === 'build') && <CaseSection n="03" title="Learned">{p.case.learned}</CaseSection>}
          </div>
        </div>
      </div>

      <footer className="project-post-footer">
        <div className="project-post-release">
          <div className="project-post-links">
            {links.map(({ href, label, icon, download }, i) => {
              const Icon = icon === 'github' ? null : icon
              return (
                <a
                  key={label}
                  href={href}
                  download={download || undefined}
                  target={download ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={`${p.title}: ${label}`}
                  title={label}
                  className={cn('btn', i === 0 ? 'btn-primary' : 'btn-ghost', icon === 'github' && 'project-post-source')}
                >
                  {Icon ? <Icon size={17} /> : <GithubIcon size={17} />} <span>{label}</span>
                </a>
              )
            })}
          </div>
          {p.download && <p className="project-post-release-note">{p.download.version} · {p.download.size} · {p.download.requirements ?? (p.download.href.endsWith('.apk') ? 'Android 8+' : 'Windows')}</p>}
          {p.availability && <p className="project-post-release-note">{p.availability}</p>}
        </div>
        <div className="project-post-share">
          <button type="button" className="chip" onClick={() => void copyLink()} aria-label="Copy project link">
            {copied ? <Check size={14} /> : <Copy size={14} />} <span>{copied ? 'Copied' : 'Copy link'}</span>
          </button>
          <span role="status" className="sr-only">{copied ? 'Project link copied' : copyFailed ? 'Copy the page address to share this project.' : ''}</span>
        </div>
      </footer>
    </article>
  )
}

function ProjectFeatures({ project }: { project: Project }) {
  return <section className="project-post-features" aria-label="Project features">
    <h4 className="eyebrow">What it does</h4>
    <ul>{project.highlights.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" /><span>{feature}</span></li>)}</ul>
  </section>
}

/** Closes the grid: a cell, not a banner, so it never leaves a hole in the last row. */
function GithubCell() {
  return (
    <a
      href={`https://github.com/${site.github}?tab=repositories`}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={onSpotMove}
      className="card spot group flex min-h-64 flex-col justify-between p-6 sm:p-8"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-surface-2 text-ink">
        <GithubIcon size={24} />
      </span>
      <span>
        <span className="block font-display text-2xl leading-tight font-semibold tracking-tight">Everything else lives on GitHub</span>
        <span className="mt-2 block text-sm text-ink-2">Experiments, forks and work in progress, unfiltered.</span>
        <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink">
          github.com/{site.github}
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </span>
    </a>
  )
}

export function Projects() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>('All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const close = useCallback(() => {
    setOpenId(null)
    if (window.location.hash.startsWith('#projects/')) window.history.replaceState(null, '', '#projects')
  }, [])
  const open = useCallback((p: Project) => {
    setOpenId(p.id)
    window.history.pushState(null, '', `#projects/${p.id}`)
  }, [])

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice('#projects/'.length)
      setOpenId(window.location.hash.startsWith('#projects/') && projects.some((p) => p.id === id) ? id : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase()
    const list = projects.filter((p) => (category === 'All' || p.category === category) &&
      `${p.title} ${p.blurb} ${p.platforms.join(' ')} ${p.stack.join(' ')} ${p.highlights.join(' ')}`.toLocaleLowerCase().includes(q))
    // Only the first featured project gets the wide card, and it always leads.
    const first = list.find((p) => p.featured)
    return list
      .map((p) => (p.featured && p !== first ? { ...p, featured: false } : p))
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  }, [category, query])

  const count = (c: string) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)
  const active = projects.find((p) => p.id === openId)

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Projects"
          title={
            <>
              Things I've built,
              <br />
              <span className="text-accent-ink">and why.</span>
            </>
          }
          lede="Twelve apps for learning, working and the everyday in between. Explore the features, read the story behind each build, or pick up an available release."
        />

        <Reveal className="mb-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow"><span className="text-accent-ink">{projects.length} projects</span><span className="mx-3 text-line-strong">/</span>Android · Web · Windows</p>
            <label className="flex w-full items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 sm:w-72">
              <Search size={16} className="shrink-0 text-ink-3" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" placeholder="Find a project, feature or platform…" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3" />
            </label>
          </div>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
                <span className="opacity-60">{count(c)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <p role="status" aria-live="polite" className="sr-only">{visible.length} projects shown</p>
        {visible.length === 0 && (
          <div className="card mb-5 p-8 text-center">
            <p className="text-ink-2">No projects match your search.</p>
            <button type="button" className="chip mt-4" onClick={() => { setQuery(''); setCategory('All') }}>Show all projects</button>
          </div>
        )}

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={open} />
            ))}
          </AnimatePresence>
          <GithubCell />
        </motion.div>

      </div>

      <Modal open={!!active} onClose={close} labelledBy="project-dialog-title" fullscreen>
        {active && <ProjectDetail key={active.id} project={active} />}
      </Modal>
    </section>
  )
}

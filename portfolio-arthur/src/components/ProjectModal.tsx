import { useEffect, useRef } from 'react';
import { ui, type Lang, type Project } from '../data';

export default function ProjectModal({ project, lang, onClose }: { project: Project; lang: Lang; onClose: () => void }) {
  const t = ui[lang];
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const label = (l: Project['links'][number]) => (l.kind === 'code' ? t.code : l.kind === 'demo' ? t.demo : l.label);

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-line bg-bg p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-2xl font-bold">{project.name}</h2>
        <div className="my-3 flex flex-wrap gap-1.5">
          {project.stack.map((s) => <span key={s} className="rounded border border-warm px-2 py-0.5 text-sm text-warm">{s}</span>)}
        </div>
        <p className="mb-2">{project.desc[lang]}</p>
        <p className="mb-2 text-mute">{t.arch}: {project.arch[lang]}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line px-3 py-1.5 text-sm text-acc hover:border-acc">{label(l)}</a>
          ))}
          <button ref={btn} onClick={onClose} className="rounded-md bg-acc px-3 py-1.5 text-sm font-medium text-on">{t.close}</button>
        </div>
      </div>
    </div>
  );
}

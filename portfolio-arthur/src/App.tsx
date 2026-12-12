import { lazy, Suspense, useEffect, useState } from 'react';
import Sections, { type Mode } from './components/Sections';
import ProjectModal from './components/ProjectModal';
import { Icon } from './components/Icons';
import { EMAIL, GH, LINKEDIN, WHATS, projects, ui, type Lang } from './data';

const Scene = lazy(() => import('./components/Scene'));
const IDS = ['home', 'about', 'skills', 'projects', 'contact'];
const NAV_ICONS = ['home', 'user', 'cap', 'code'];

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

function useWide(): boolean {
  const [wide, setWide] = useState(() => window.innerWidth >= 1024);
  useEffect(() => {
    const on = () => setWide(window.innerWidth >= 1024);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return wide;
}

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [active, setActive] = useState(0);
  const [canGL] = useState(hasWebGL);
  const [mode, setMode] = useState<Mode>(canGL ? '3d' : 'simple');
  const [project, setProject] = useState<number | null>(null);
  const wide = useWide();
  const t = ui[lang];

  useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(IDS.indexOf(e.target.id)); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = (i: number) => document.getElementById(IDS[i])?.scrollIntoView({ behavior: 'smooth' });

  const item = 'flex items-center gap-2 border-b-2 px-2.5 py-2 text-sm font-semibold transition hover:text-acc';
  const small = 'rounded-full border border-line px-3 py-1.5 text-xs font-semibold hover:border-acc hover:text-acc';
  const menuLink = 'block rounded px-3 py-1.5 text-sm hover:bg-bg2';

  return (
    <>
      {mode === '3d' && (
        <Suspense fallback={null}>
          <Scene active={active} wide={wide} onSelect={go} />
        </Suspense>
      )}

      <header className="fixed inset-x-0 top-0 z-10 flex items-center gap-2 border-b border-line bg-panel px-4 pb-1 pt-[calc(0.5rem+env(safe-area-inset-top))] backdrop-blur">
        <button onClick={() => go(0)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-acc font-display text-sm font-bold text-on" aria-label="Home">AS</button>

        <nav className="flex flex-1 items-center justify-center gap-0.5 sm:gap-2">
          {t.nav.slice(0, 4).map((label, i) => (
            <button key={label} onClick={() => go(i)} aria-label={label}
              className={`${item} ${active === i ? 'border-acc text-acc' : 'border-transparent'}`}>
              <Icon name={NAV_ICONS[i]} className="h-5 w-5" /><span className="hidden md:inline">{label}</span>
            </button>
          ))}
          <details className="relative">
            <summary className={`${item} ${active === 4 ? 'border-acc text-acc' : 'border-transparent'}`} aria-label={t.menuContact}>
              <Icon name="mail" className="h-5 w-5" /><span className="hidden md:inline">{t.menuContact}</span><Icon name="chev" className="h-3 w-3" />
            </summary>
            <div className="absolute right-0 z-20 mt-2 w-44 rounded-xl border border-line bg-bg p-1 shadow-lg">
              <a className={menuLink} href={GH} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className={menuLink} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className={menuLink} href={WHATS} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a className={menuLink} href={`mailto:${EMAIL}`}>{t.mail}</a>
              <button className={menuLink + ' w-full text-left'} onClick={() => go(4)}>{t.nav[4]}</button>
            </div>
          </details>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          {canGL && <button className={small} onClick={() => setMode(mode === '3d' ? 'simple' : '3d')}>{mode === '3d' ? t.simple : t.scene}</button>}
          <button className={small} onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')} aria-label="Language">{lang === 'pt' ? 'EN' : 'PT'}</button>
          <button className="grid h-8 w-8 place-items-center rounded-full border border-line hover:border-acc" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Theme">
            <Icon name={theme === 'dark' ? 'moon' : 'sun'} />
          </button>
        </div>
      </header>

      <Sections lang={lang} mode={mode} onProject={setProject} onNav={go} />

      <a
        href={WHATS} target="_blank" rel="noopener noreferrer" aria-label={t.talk}
        className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-5 z-10 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_0_24px_rgba(37,211,102,.55)] transition hover:scale-105"
      ><Icon name="wa" className="h-7 w-7" /></a>

      {project !== null && <ProjectModal project={projects[project]} lang={lang} onClose={() => setProject(null)} />}
    </>
  );
}

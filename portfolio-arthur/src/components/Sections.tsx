import { useEffect, useState } from 'react';
import { EMAIL, GH, LINKEDIN, WHATS, groups, projects, skills, ui, type Lang } from '../data';
import { Icon } from './Icons';

export type Mode = '3d' | 'simple';
interface Props { lang: Lang; mode: Mode; onProject: (i: number) => void; onNav: (i: number) => void }

const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const chip = 'rounded-md border border-line px-2 py-0.5 text-sm';
const pill = 'inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-4 py-2 text-sm font-medium transition hover:border-acc hover:text-acc';
const sec = 'relative z-[2] flex min-h-screen items-center px-4 py-24 sm:px-8';
const BADGE: Record<string, string> = { 'spring-api': 'REST · Spring', vasscommerce: 'API + Web', treinos: 'Flask · JSON', gof: 'GoF × 16', calculadora: 'Streamlit', biblioteca: 'MySQL' };
const HUE: Record<string, number> = { 'spring-api': 205, vasscommerce: 185, treinos: 160, gof: 255, calculadora: 30, biblioteca: 225 };

function Title({ text, center = false }: { text: string; center?: boolean }) {
  const parts = text.split(' ');
  const last = parts.pop();
  return (
    <h2 className={`font-display text-3xl font-bold sm:text-4xl ${center ? 'text-center' : ''}`}>
      {parts.join(' ')} <span className="text-acc">{last}</span>
    </h2>
  );
}

function Typed({ words }: { words: readonly string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (still) return;
    const w = words[i % words.length];
    let delay = del ? 35 : 70;
    let fn = () => setN(n + (del ? -1 : 1));
    if (!del && n >= w.length) { delay = 1500; fn = () => setDel(true); }
    else if (del && n <= 0) { delay = 250; fn = () => { setDel(false); setI((i + 1) % words.length); }; }
    const id = setTimeout(fn, delay);
    return () => clearTimeout(id);
  }, [n, del, i, words]);
  const text = still ? words[0] : words[i % words.length].slice(0, n);
  return (
    <p className="mt-3 h-7 font-mono text-lg text-mute" aria-label={words[0]}>
      <span className="text-acc">&gt;</span> {text}
      <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-acc align-middle" />
    </p>
  );
}

export default function Sections({ lang, mode, onProject, onNav }: Props) {
  const t = ui[lang];
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const [hasCv, setHasCv] = useState(false);
  const shown = filter === 'all' ? skills : skills.filter((g) => g.key === filter);

  useEffect(() => {
    fetch('/curriculo.pdf', { method: 'HEAD' })
      .then((r) => setHasCv(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setHasCv(false));
  }, []);

  const copy = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(EMAIL); ok = true; } catch { ok = false; }
    setCopied(ok ? 'ok' : 'fail');
    setTimeout(() => setCopied('idle'), 2200);
  };

  const social = (
    <>
      <a className={pill} href={GH} target="_blank" rel="noopener noreferrer"><Icon name="gh" /> GitHub</a>
      <a className={pill} href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Icon name="in" className="h-5 w-5" /> LinkedIn</a>
      <a className={pill} href={WHATS} target="_blank" rel="noopener noreferrer"><Icon name="wa" /> WhatsApp</a>
      <a className={pill} href={`mailto:${EMAIL}`}><Icon name="mail" /> {t.mail}</a>
    </>
  );
  const round = 'grid h-11 w-11 place-items-center rounded-full bg-bg2 text-acc transition hover:brightness-125';

  return (
    <main>
      {/* HOME */}
      <section id="home" className={sec}>
        <div className="mx-auto w-full max-w-4xl text-center">
          <h1 className="font-display text-5xl font-bold leading-tight sm:text-7xl" style={{ textShadow: '0 2px 24px rgba(0,0,0,.5)' }}>Arthur Soares</h1>
          <div className="flex justify-center"><Typed key={lang} words={t.typed} /></div>
          <p className="mx-auto mt-4 max-w-xl text-mute">{t.tagline}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button className="btn-grad inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold" onClick={() => onNav(3)}>{t.ctaProjects} <Icon name="down" /></button>
            <button className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold hover:border-acc" onClick={() => onNav(1)}>{t.ctaAbout} <Icon name="user" /></button>
          </div>
          <div className="mx-auto mt-14 flex h-9 w-5 justify-center rounded-full border-2 border-mute pt-1.5" aria-label={t.scroll}>
            <span className="h-2 w-0.5 animate-bounce rounded bg-mute" />
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="about" className={sec}>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-center gap-6 lg:min-h-[360px] lg:justify-end">
            {mode === 'simple' && <div className="grid h-40 w-40 place-items-center rounded-full bg-bg2 font-display text-5xl font-bold text-acc">AS</div>}
            <div className="flex gap-3">
              <a className={round} href={GH} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="gh" className="h-5 w-5" /></a>
              <a className={round} href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="in" className="h-6 w-6" /></a>
              <a className={round} href={WHATS} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="wa" className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <Title text={t.aboutTitle} />
            <span className="mt-3 inline-block rounded-full bg-acc/15 px-3 py-1 text-sm font-semibold text-acc">{t.badge}</span>
            <p className="mt-4 max-w-prose">{t.about}</p>
            <p className="mt-3 max-w-prose"><b className="font-display">{t.eduTitle}:</b> {t.edu}</p>
            <p className="mt-3 text-mute">{t.coursesTitle}</p>
            <div className="my-2 flex flex-wrap gap-1.5">
              {t.courses.map((c) => <span key={c} className={`${chip} border-warm text-warm`}>{c}</span>)}
            </div>
            <p className="text-mute">{t.english}</p>
            <div className="mt-5 flex flex-wrap gap-6 border-t border-line pt-4">
              {t.stats.map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold text-acc">{s.v}</div>
                  <div className="max-w-[9rem] text-xs text-mute">{s.l}</div>
                </div>
              ))}
            </div>
            {hasCv && <a className="btn-grad mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold" href="/curriculo.pdf" target="_blank" rel="noopener noreferrer"><Icon name="file" /> {t.cv}</a>}
          </div>
        </div>
      </section>

      {/* COMPETÊNCIAS */}
      <section id="skills" className={sec}>
        <div className="mx-auto w-full max-w-6xl">
          <Title text={t.skillsTitle} center />
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[{ key: 'all', label: t.all }, ...skills.map((g) => ({ key: g.key, label: g.label[lang] }))].map((f) => (
              <button
                key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}
                className={`rounded-full border px-4 py-1.5 text-sm ${filter === f.key ? 'btn-grad border-transparent' : 'border-line hover:border-acc'}`}
              >{f.label}</button>
            ))}
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((g) => (
              <div key={g.key} className="rounded-2xl border border-line bg-bg2 p-5">
                <h3 className="mb-3 font-display text-lg font-bold">{g.label[lang]}</h3>
                <div className="flex flex-wrap gap-1.5">{g.items.map((s) => <span key={s} className={chip}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projects" className={sec}>
        <div className="mx-auto w-full max-w-6xl">
          <Title text={t.projectsTitle} center />
          <p className="mb-10 mt-2 text-center text-mute">{t.projectsSub}</p>
          {groups.map((g, gi) => (
            <div key={g.ids[0]} className="mb-10">
              <h3 className="mb-4 flex items-center gap-2 font-display text-2xl font-bold">
                <Icon name={gi === 0 ? 'server' : 'layers'} className="h-7 w-7 text-acc" /> {g.title[lang]}
              </h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.ids.map((id) => {
                  const i = projects.findIndex((p) => p.id === id);
                  const p = projects[i];
                  const h = HUE[id] ?? 210;
                  return (
                    <button key={id} onClick={() => onProject(i)} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-bg2 text-left transition hover:-translate-y-1 hover:border-acc">
                      <div className="relative grid h-36 place-items-center" style={{ background: `linear-gradient(135deg, hsl(${h} 60% 24%), hsl(${h + 40} 70% 11%))` }}>
                        <span className="absolute left-3 top-3 font-mono text-xs text-white/40">{'</>'}</span>
                        <span className="font-mono text-2xl font-bold text-white/90">{BADGE[id]}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <b className="font-display text-lg leading-snug">{p.name}</b>
                        <p className="mt-1 line-clamp-3 text-sm text-mute">{p.desc[lang]}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
                          {p.stack.map((s) => <span key={s} className={chip}>{s}</span>)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTATO */}
      <section id="contact" className={sec + ' flex-col justify-center'}>
        <div className="mx-auto w-full max-w-3xl text-center">
          <Title text={t.contactTitle} center />
          <div className="mx-auto mt-6 grid h-16 w-16 place-items-center rounded-full bg-acc font-display text-xl font-bold text-on">AS</div>
          <p className="mt-3 font-display text-xl font-bold text-acc">Arthur do Nascimento Soares</p>
          <p className="text-sm text-mute">{t.role}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-mute"><Icon name="pin" className="h-4 w-4" /> Vassouras - RJ · (22) 99702-0593</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {social}
            <button onClick={copy} className={pill}><Icon name="copy" /> {copied === 'ok' ? t.copied : copied === 'fail' ? EMAIL : t.copy}</button>
            {hasCv && <a className={pill} href="/curriculo.pdf" target="_blank" rel="noopener noreferrer"><Icon name="file" /> {t.cv}</a>}
          </div>
        </div>
        <p className="mt-16 text-center text-xs text-mute">© 2026 Arthur do Nascimento Soares. {t.rights}</p>
      </section>
    </main>
  );
}

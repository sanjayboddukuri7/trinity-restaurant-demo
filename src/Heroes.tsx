import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Bike, Clock, Leaf, Sparkles, Star } from 'lucide-react';
import { photoUrl, type Restaurant } from './restaurants';
import { Status } from './Site';
import { reducedMotion, scrollToId } from './trinity/kit';

/* Each restaurant gets its own hero. */

const ease = [0.16, 1, 0.3, 1] as const;

function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

export function RestaurantHero({ r, onCta, special }: { r: Restaurant; onCta: () => void; special?: string }) {
  if (r.slug === 'fine-dining') return <FineHero r={r} onCta={onCta} />;
  if (r.slug === 'bakery') return <BakeryHero r={r} onCta={onCta} />;
  if (r.slug === 'tiffins') return <TiffinHero r={r} onCta={onCta} special={special} />;
  return <BiryaniHero r={r} onCta={onCta} />;
}

/** Delivery-first: bold red band, the dish photo bleeding off the right. */
function BiryaniHero({ r, onCta }: { r: Restaurant; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : 30]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-accent text-on-accent">
      <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-8 items-center pt-12 sm:pt-16 pb-16 min-h-[600px]">
        <div className="relative z-10">
          <div className="flex flex-wrap gap-2 text-sm"><span className="rounded-full bg-black/20 px-3 py-1">{r.cuisine}</span><span className="rounded-full bg-black/20 px-3 py-1"><Status r={r} /></span></div>
          <h1 className="mt-6 font-display text-[48px] sm:text-[80px] leading-[0.95] font-bold"><Words text={r.hero.title} /></h1>
          <p className="mt-5 text-lg opacity-90 max-w-lg">{r.hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={onCta} className="h-14 px-8 rounded-full bg-white text-black font-bold inline-flex items-center gap-2 hover:scale-105 transition-transform">{r.hero.cta} <ArrowRight className="w-5 h-5" /></button>
            <span className="inline-flex items-center gap-2 text-sm"><Bike className="w-5 h-5" /> Free delivery above ₹499</span>
          </div>
          <div className="mt-10 flex gap-8">
            {[['35', 'min delivery'], ['4.6', 'on 2,400 orders'], ['10%', 'off first order']].map(([v, l]) => <div key={l}><div className="font-display text-4xl font-bold">{v}</div><div className="text-sm opacity-80">{l}</div></div>)}
          </div>
        </div>
        <div className="relative h-[360px] lg:h-[560px]">
          <motion.div style={{ rotate: rot }} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease }}
            className="absolute lg:-right-40 right-0 top-1/2 -translate-y-1/2 w-[340px] h-[340px] lg:w-[620px] lg:h-[620px] rounded-full overflow-hidden border-[12px] border-white/20 shadow-2xl">
            <img src={photoUrl(r.hero.photo.id, 1200)} alt={r.hero.title} className="w-full h-full object-cover" fetchPriority="high" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Fine dining: dark, centred, thin gold lines; the photo shrinks into a frame as you scroll. */
function FineHero({ r, onCta }: { r: Restaurant; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const clip = useTransform(scrollYProgress, [0, 0.7], reducedMotion() ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : ['inset(0% 0% 0% 0%)', 'inset(8% 10% 8% 10% round 24px)']);
  const o = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  return (
    <section ref={ref} className="relative h-[110vh] bg-bg">
      <motion.div style={{ clipPath: clip }} className="sticky top-0 h-screen overflow-hidden">
        <img src={photoUrl(r.hero.photo.id, 2000)} alt="" className="absolute inset-0 w-full h-full object-cover kenburns" fetchPriority="high" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),rgba(0,0,0,0.85))]" />
        <motion.div style={{ opacity: o }} className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
          <span className="text-xs tracking-[0.5em] uppercase text-accent">{r.cuisine}</span>
          <span className="mt-6 h-px w-24 bg-accent" />
          <h1 className="mt-8 font-display text-[48px] sm:text-[96px] leading-[0.95] max-w-5xl"><Words text={r.hero.title} /></h1>
          <p className="mt-6 text-lg text-white/75 max-w-xl">{r.hero.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button onClick={onCta} className="h-12 px-8 border border-accent text-accent hover:bg-accent hover:text-on-accent transition-colors tracking-[0.2em] uppercase text-sm">{r.hero.cta}</button>
            <button onClick={() => scrollToId('menu')} className="h-12 px-8 tracking-[0.2em] uppercase text-sm text-white/80 hover:text-white">Tasting menu</button>
          </div>
          <span className="mt-10 text-sm text-white/60"><Status r={r} /></span>
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Bakery: soft pastel, arched photo with smaller treats scattered around. */
function BakeryHero({ r, onCta }: { r: Restaurant; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rm = reducedMotion();
  const ys = [useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -120]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -60]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -180])];
  const small = r.gallery.slice(1, 4);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-10 items-center pt-12 sm:pt-16 pb-20">
        <div>
          <p className="font-display italic text-2xl text-accent">good morning ☕</p>
          <h1 className="mt-3 font-display text-[50px] sm:text-[80px] leading-[0.95]"><Words text={r.hero.title} /></h1>
          <p className="mt-5 text-lg text-muted max-w-md">{r.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onCta} className="btn-accent h-12 px-6">{r.hero.cta} <Sparkles className="w-4 h-4" /></button>
            <button onClick={() => scrollToId('menu')} className="btn-line h-12 px-6">See the counter</button>
          </div>
          <p className="mt-6 text-sm text-muted inline-flex items-center gap-2"><Clock className="w-4 h-4" /> <Status r={r} /></p>
        </div>
        <div className="relative h-[460px] sm:h-[560px]">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="absolute left-[12%] right-[12%] top-0 bottom-0 rounded-t-full overflow-hidden shadow-2xl">
            <img src={photoUrl(r.hero.photo.id, 1000)} alt="" className="w-full h-full object-cover" fetchPriority="high" />
          </motion.div>
          {small.map((p, i) => (
            <motion.div key={p.id} style={{ y: ys[i] }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.15, type: 'spring', stiffness: 120 }}
              className={'absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-[6px] border-bg shadow-xl ' + ['left-0 top-[18%]', 'right-0 top-[42%]', 'left-[6%] bottom-[2%]'][i]}>
              <img src={photoUrl(p.id, 400)} alt="" className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** South Indian tiffins: a chalk menu board of today's specials beside the leaf photo. */
function TiffinHero({ r, onCta, special }: { r: Restaurant; onCta: () => void; special?: string }) {
  const hour = new Date().getHours();
  const greet = hour < 11 ? 'Breakfast is on' : hour < 16 ? 'Lunch meals are on' : 'Evening tiffin is on';
  const items = r.menu.flatMap(c => c.items).slice(0, 6);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(var(--accent)_1.5px,transparent_1.5px)] [background-size:22px_22px]" aria-hidden />
      <div className="wrap relative grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center pt-12 sm:pt-16 pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent text-on-accent px-3 py-1 text-sm font-semibold"><Leaf className="w-4 h-4" /> 100% veg · {greet}</span>
          <h1 className="mt-5 font-display text-[50px] sm:text-[80px] leading-[0.95]"><Words text={r.hero.title} /></h1>
          <p className="mt-5 text-lg text-muted max-w-md">{r.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3"><button onClick={onCta} className="btn-accent h-12 px-6">{r.hero.cta} <ArrowRight className="w-4 h-4" /></button></div>
          <div className="mt-10 relative h-56 sm:h-72 rounded-[28px] overflow-hidden">
            <img src={photoUrl(r.hero.photo.id, 1200)} alt="" className="w-full h-full object-cover kenburns" fetchPriority="high" />
          </div>
        </div>
        <motion.div initial={{ opacity: 0, rotate: 3, y: 40 }} animate={{ opacity: 1, rotate: -1.5, y: 0 }} transition={{ duration: 0.9, ease }}
          className="rounded-[20px] bg-[#1F2A1E] text-[#F3EFE2] p-7 sm:p-9 shadow-2xl border-[10px] border-[#6B4F2E]">
          <div className="flex items-center justify-between"><span className="font-display text-3xl">Today's menu</span><Status r={r} /></div>
          {special && <div className="mt-4 rounded-xl bg-[#F3EFE2]/10 px-4 py-3 text-sm flex items-center gap-2"><Star className="w-4 h-4 text-yellow-300 fill-yellow-300" /> Special: <b>{special}</b></div>}
          <ul className="mt-5 space-y-3 font-display text-lg">
            {items.map((it, i) => (
              <motion.li key={it.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="flex items-baseline gap-3">
                <span>{it.name}</span><span className="flex-1 border-b border-dotted border-[#F3EFE2]/30" /><span>₹{it.price}</span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-[#F3EFE2]/60">Scan the table QR to see the full menu on your phone.</p>
        </motion.div>
      </div>
    </section>
  );
}

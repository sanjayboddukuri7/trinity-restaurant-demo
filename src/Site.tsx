import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Clock, MapPin, Menu as MenuIcon, Phone, Plus, Search, ShoppingBag, Sparkles, Star, X } from 'lucide-react';
import { DAILY_SPECIAL, RESTAURANTS, creditUrl, fmt, inr, openStatus, photoUrl, type Item, type Restaurant } from './restaurants';
import { CakeBuilder, CartPanel, QrSection, Reserve, Stepper, type Cart } from './Extras';
import { PrototypeBar, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, useStored, useTheme } from './shared';

const neighbours = (r: Restaurant) => {
  const i = RESTAURANTS.findIndex(x => x.slug === r.slug);
  return { index: i, prev: RESTAURANTS[i - 1], next: RESTAURANTS[i + 1] };
};
const CTA_TARGET: Record<Restaurant['extra'], string> = { order: 'menu', reserve: 'special', cake: 'special', qr: 'menu' };

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60_000); return () => clearInterval(t); }, []);
  return now;
}

export function Status({ r, className = '' }: { r: Restaurant; className?: string }) {
  const s = openStatus(r, useNow());
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`w-2 h-2 rounded-full ${s.open ? 'bg-green-500' : 'bg-red-500'}`} />{s.text}
    </span>
  );
}

/** Indian food-type marker: green for veg, amber for egg, brown triangle for non-veg. */
export function FoodMark({ item }: { item: Item }) {
  const color = item.veg ? '#15803D' : item.egg ? '#CA8A04' : '#92400E';
  const label = item.veg ? 'Vegetarian' : item.egg ? 'Contains egg' : 'Non-vegetarian';
  return (
    <span className="w-4 h-4 border-[1.5px] grid place-items-center shrink-0 bg-white rounded-[3px]" style={{ borderColor: color }} title={label} aria-label={label} role="img">
      {item.veg || item.egg ? <span className="w-2 h-2 rounded-full" style={{ background: color }} />
        : <span className="w-0 h-0 border-x-[4px] border-x-transparent border-b-[7px]" style={{ borderBottomColor: color }} />}
    </span>
  );
}

/* ================================================================ header / footer */

function Header({ r, cartCount, onCart }: { r: Restaurant; cartCount: number; onCart: () => void }) {
  const [open, setOpen] = useState(false);
  const nav = [['Menu', 'menu'], ['About', 'about'], ['Gallery', 'gallery'], ['Visit', 'visit']] as const;
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line" style={{ background: r.theme.bg }}>
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a href={`#/${r.slug}`} className="font-display text-2xl font-bold leading-none whitespace-nowrap">{r.name}</a>
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="px-3 h-9 rounded-full hover:bg-soft">{l}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          {r.extra === 'order' ? (
            <button onClick={onCart} className="btn-accent h-10 px-4" aria-label={`Cart, ${cartCount} items`}><ShoppingBag className="w-4 h-4" /> <span className="hidden sm:inline">Cart</span> {cartCount > 0 && <span className="rounded-full bg-white/25 px-1.5 text-xs">{cartCount}</span>}</button>
          ) : (
            <button onClick={() => go(CTA_TARGET[r.extra])} className="btn-accent h-10 px-4 hidden sm:inline-flex">{r.hero.cta}</button>
          )}
          <button onClick={() => setOpen(o => !o)} className="md:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-line wrap py-3 grid grid-cols-2 gap-2">
          {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
          {r.extra !== 'order' && <button onClick={() => go(CTA_TARGET[r.extra])} className="col-span-2 h-11 rounded-xl bg-accent text-on-accent text-sm font-semibold">{r.hero.cta}</button>}
        </nav>
      )}
    </header>
  );
}

function Footer({ r }: { r: Restaurant }) {
  const photos = [...new Map([r.hero.photo, r.about.photo, ...r.gallery, ...r.menu.flatMap(c => c.items.flatMap(i => (i.photo ? [i.photo] : [])))].map(p => [p.by, p])).values()];
  return (
    <footer className="no-print border-t border-line">
      <div className="wrap py-10 grid md:grid-cols-[1fr_1.2fr] gap-8">
        <div>
          <div className="font-display text-2xl font-bold">{r.name}</div>
          <p className="mt-2 text-sm text-muted max-w-sm">{r.tagline}</p>
          <p className="mt-4 text-xs text-muted">A sample restaurant website by Trinity Tech. The restaurant, menu, prices and reviews are made up.</p>
        </div>
        <div className="text-xs text-muted">
          <div className="font-semibold text-fg mb-2">Photos from Unsplash</div>
          <p className="leading-relaxed">{photos.map((p, i) => <span key={p.by}>{i > 0 && ', '}<a href={creditUrl(p.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-fg">@{p.by}</a></span>)}</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="font-semibold text-fg hover:underline underline-offset-2">Want a website like this? Start a project →</a>
          <TrinityCredit dark={!!r.theme.dark} />
        </div>
      </div>
    </footer>
  );
}

/* ================================================================ menu */

function MenuSection({ r, cart, setQty }: { r: Restaurant; cart?: Cart; setQty?: (name: string, q: number) => void }) {
  const [cat, setCat] = useState(r.menu[0].cat);
  const [vegOnly, setVegOnly] = useState(false);
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const searching = term !== '';
  const groups = r.menu
    .filter(c => searching || c.cat === cat)
    .map(c => ({ ...c, items: c.items.filter(i => (!vegOnly || i.veg) && (!term || `${i.name} ${i.desc}`.toLowerCase().includes(term))) }))
    .filter(c => c.items.length);

  return (
    <div>
      <div className="flex flex-col xl:flex-row xl:items-center gap-3 justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Menu categories">
          {r.menu.map(c => (
            <button key={c.cat} role="tab" aria-selected={!searching && cat === c.cat} onClick={() => { setCat(c.cat); setQ(''); }}
              className={`shrink-0 h-10 px-4 rounded-full text-sm font-semibold border transition-colors ${!searching && cat === c.cat ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{c.cat}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {!r.pureVeg && (
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer whitespace-nowrap">
              <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} className="w-4 h-4 accent-green-700" /> Veg only
            </label>
          )}
          <label className="relative flex-1 xl:w-56">
            <span className="sr-only">Search the menu</span>
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search dishes…" className="field h-10 pl-10 rounded-full text-sm" />
          </label>
        </div>
      </div>

      <div className="mt-6 space-y-8">
        {groups.map(g => (
          <div key={g.cat}>
            {searching && <h3 className="font-display text-2xl font-bold mb-3">{g.cat}</h3>}
            <ul className="grid sm:grid-cols-2 gap-4">
              {g.items.map(i => (
                <li key={i.name} className="rounded-2xl border border-line bg-card p-4 flex gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <FoodMark item={i} />
                      {i.tag && <span className="rounded-full bg-soft text-accent px-2 py-0.5 text-[11px] font-bold inline-flex items-center gap-1"><Star className="w-3 h-3 fill-current" />{i.tag}</span>}
                    </div>
                    <div className="mt-1.5 font-semibold leading-snug">{i.name}</div>
                    <div className="mt-0.5 font-semibold tabular-nums">{inr(i.price)}</div>
                    <p className="mt-1 text-sm text-muted">{i.desc}</p>
                  </div>
                  <div className="w-28 shrink-0 flex flex-col items-center">
                    {i.photo
                      ? <img src={photoUrl(i.photo.id, 300)} alt={i.name} loading="lazy" className="w-28 h-24 rounded-xl object-cover bg-soft" />
                      : <div className="w-28 h-4" />}
                    {setQty && cart && (
                      <div className={i.photo ? '-mt-4' : 'mt-auto'}>
                        {cart[i.name]
                          ? <div className="bg-card rounded-full shadow-md"><Stepper q={cart[i.name]} set={n => setQty(i.name, n)} label={i.name} /></div>
                          : <button onClick={() => setQty(i.name, 1)} className="h-9 px-5 rounded-full bg-card border border-accent text-accent text-sm font-bold shadow-md inline-flex items-center gap-1 hover:bg-soft"><Plus className="w-3.5 h-3.5" />Add</button>}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {!groups.length && <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">No dishes match. <button onClick={() => { setQ(''); setVegOnly(false); }} className="underline underline-offset-2 text-fg">Clear filters</button></p>}
      </div>
    </div>
  );
}

/* ================================================================ restaurant page */

export function RestaurantPage({ r }: { r: Restaurant }) {
  useTheme(r.theme);
  const { index, prev, next } = neighbours(r);
  const [cart, setCart] = useStored<Cart>(`cart:${r.slug}`, {});
  const [sheet, setSheet] = useState(false);
  const count = Object.values(cart).reduce((s, n) => s + n, 0);
  const total = r.menu.flatMap(c => c.items).reduce((s, i) => s + (cart[i.name] ?? 0) * i.price, 0);
  const setQty = (name: string, q: number) => { const c = { ...cart }; if (q <= 0) delete c[name]; else c[name] = q; setCart(c); };
  const now = useNow();
  useEffect(() => { document.title = `${r.name} · Trinity Restaurant (Prototype)`; }, [r]);
  useEffect(() => { document.body.style.overflow = sheet ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [sheet]);
  const openCart = () => (window.matchMedia('(min-width: 1024px)').matches ? scrollToId('menu') : setSheet(true));

  return (
    <div className="min-h-screen">
      <PrototypeBar r={r} index={index} total={RESTAURANTS.length} prev={prev} next={next} />
      <Header r={r} cartCount={count} onCart={openCart} />

      <main>
        {/* hero */}
        <section className="relative min-h-[560px] sm:min-h-[620px] flex items-end overflow-hidden">
          <img src={photoUrl(r.hero.photo.id, 1800)} alt="" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
          <div className="wrap relative pb-14 sm:pb-20 pt-24 text-white">
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1">{r.cuisine}</span>
              <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1"><Status r={r} /></span>
              {r.pureVeg && <span className="rounded-full bg-green-700 px-3 py-1 font-semibold">100% veg</span>}
            </div>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-display text-[44px] sm:text-[72px] leading-[1.02] font-bold max-w-3xl">{r.hero.title}</motion.h1>
            <p className="mt-5 text-lg text-white/85 max-w-xl">{r.hero.text}</p>
            {r.slug === 'tiffins' && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white/15 backdrop-blur px-4 py-2.5 text-sm">
                <Sparkles className="w-4 h-4 text-yellow-300" /> Today's special: <b>{DAILY_SPECIAL[now.getDay()]}</b>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId(CTA_TARGET[r.extra])} className="btn-accent h-12 px-6">{r.hero.cta} <ArrowRight className="w-4 h-4" /></button>
              <button onClick={() => scrollToId('menu')} className="btn h-12 px-6 bg-white/15 text-white hover:bg-white/25 backdrop-blur">View menu</button>
            </div>
          </div>
        </section>

        {r.extra === 'reserve' && <Reserve r={r} />}
        {r.extra === 'cake' && <CakeBuilder />}

        {/* menu */}
        <section id="menu" className="py-20 sm:py-24 scroll-mt-16">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <span className="eyebrow">{r.extra === 'order' ? 'Order online' : 'Menu'}</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">{r.extra === 'order' ? 'What are you craving?' : 'Our menu'}</h2>
              {r.extra === 'order' && <p className="mt-3 text-muted text-lg">Free delivery above ₹499. Use code <b className="text-fg">BAZAAR10</b> for 10% off.</p>}
            </Reveal>
            {r.extra === 'order' ? (
              <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
                <MenuSection r={r} cart={cart} setQty={setQty} />
                <aside className="hidden lg:block sticky top-24 rounded-3xl border border-line bg-card overflow-hidden" aria-label="Cart">
                  <CartPanel r={r} cart={cart} setQty={setQty} clear={() => setCart({})} />
                </aside>
              </div>
            ) : (
              <div className="mt-8"><MenuSection r={r} /></div>
            )}
          </div>
        </section>

        {r.extra === 'qr' && <QrSection r={r} />}

        {/* about */}
        <section id="about" className="py-20 sm:py-24 scroll-mt-16">
          <div className="wrap grid lg:grid-cols-2 gap-12 items-center">
            <Reveal><img src={photoUrl(r.about.photo.id, 1000)} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-[32px] bg-soft" /></Reveal>
            <Reveal delay={0.08}>
              <span className="eyebrow">Our story</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{r.about.title}</h2>
              <p className="mt-5 text-lg text-muted">{r.about.text}</p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {r.about.stats.map(s => <div key={s.l} className="rounded-2xl bg-soft p-4"><div className="font-display text-2xl sm:text-3xl font-bold text-accent">{s.v}</div><div className="text-xs text-muted mt-1">{s.l}</div></div>)}
              </div>
            </Reveal>
          </div>
        </section>

        {/* gallery */}
        <section id="gallery" className="pb-20 sm:pb-24 scroll-mt-16">
          <div className="wrap">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {r.gallery.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.05} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                  <img src={photoUrl(p.id, i === 0 ? 1200 : 600)} alt="" loading="lazy" className="w-full h-full min-h-[160px] aspect-square object-cover rounded-2xl sm:rounded-3xl bg-soft" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* reviews */}
        <section className="py-20 sm:py-24 bg-soft">
          <div className="wrap">
            <h2 className="font-display text-4xl sm:text-5xl font-bold">What guests say</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {r.reviews.map(v => (
                <figure key={v.name} className="rounded-3xl bg-card border border-line p-6">
                  <div className="flex gap-0.5 text-amber-500" aria-label={`${v.stars} out of 5 stars`} role="img">{Array.from({ length: 5 }, (_, k) => <Star key={k} className={`w-4 h-4 ${k < v.stars ? 'fill-current' : 'opacity-30'}`} />)}</div>
                  <blockquote className="mt-3 text-[17px]">“{v.text}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold">{v.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* visit */}
        <section id="visit" className="py-20 sm:py-24 scroll-mt-16">
          <div className="wrap grid lg:grid-cols-2 gap-8">
            <div>
              <span className="eyebrow">Visit us</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">{r.contact.area}, {r.contact.city}</h2>
              <p className="mt-4 text-lg"><Status r={r} className="font-semibold" /></p>
              <div className="mt-6 space-y-3">
                <div className="flex gap-3"><MapPin className="w-5 h-5 text-accent shrink-0" />{r.name}, {r.contact.area}, {r.contact.city} <span className="text-muted">(sample address)</span></div>
                <div className="flex gap-3"><Phone className="w-5 h-5 text-accent shrink-0" />{r.contact.phone} <span className="text-muted">(sample number)</span></div>
              </div>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent(`${r.contact.area}, ${r.contact.city}`)}`} target="_blank" rel="noreferrer" className="btn-line mt-6"><MapPin className="w-4 h-4" /> Directions on Google Maps</a>
            </div>
            <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <div className="font-semibold flex items-center gap-2"><Clock className="w-5 h-5 text-accent" /> Opening hours</div>
              <ul className="mt-4 divide-y divide-line">
                {r.hours.map(h => {
                  const today = h.days.includes(now.getDay());
                  return (
                    <li key={h.label} className={`py-3 flex justify-between gap-4 ${today ? 'font-semibold' : ''}`}>
                      <span>{h.label}{today && <span className="ml-2 text-xs text-accent">Today</span>}</span>
                      <span className={h.days.length ? '' : 'text-muted'}>{h.days.length ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Closed'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer r={r} />
      {r.extra === 'order' && count > 0 && <div className="lg:hidden h-20" aria-hidden />}

      {/* mobile cart bar + sheet */}
      {r.extra === 'order' && count > 0 && !sheet && (
        <button onClick={() => setSheet(true)} className="lg:hidden fixed bottom-4 inset-x-4 z-40 h-14 rounded-2xl bg-accent text-on-accent shadow-2xl px-5 flex items-center justify-between font-semibold">
          <span className="flex items-center gap-2"><ShoppingBag className="w-5 h-5" /> {count} {count === 1 ? 'item' : 'items'} · {inr(total)}</span>
          <span className="flex items-center gap-1">View cart <ArrowRight className="w-4 h-4" /></span>
        </button>
      )}
      <AnimatePresence>
        {sheet && (
          <motion.div className="lg:hidden fixed inset-0 z-[70] bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Cart" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={e => e.stopPropagation()} className="absolute bottom-0 inset-x-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-card">
              <CartPanel r={r} cart={cart} setQty={setQty} clear={() => setCart({})} onClose={() => setSheet(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ================================================================ phone menu (opened from the table QR code) */

export function PhoneMenu({ r }: { r: Restaurant }) {
  useTheme(r.theme);
  const now = useNow();
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const groups = useMemo(() => r.menu.map(c => ({ ...c, items: c.items.filter(i => !term || `${i.name} ${i.desc}`.toLowerCase().includes(term)) })).filter(c => c.items.length), [r, term]);
  useEffect(() => { document.title = `Menu · ${r.name}`; }, [r]);

  return (
    <div className="min-h-screen">
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12px] text-center py-1.5 px-3">
        <b>PROTOTYPE</b> · What customers see after scanning the table QR code
      </div>
      <header className="sticky top-0 z-30 border-b border-line" style={{ background: r.theme.bg }}>
        <div className="max-w-xl mx-auto px-4 pt-4 pb-3">
          <div className="flex items-center justify-between gap-3">
            <a href={`#/${r.slug}`} className="inline-flex items-center gap-1 text-sm text-muted"><ArrowLeft className="w-4 h-4" /> Website</a>
            <span className="text-xs text-muted">Table 7</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold">{r.name}</h1>
          <div className="mt-1 text-sm flex flex-wrap gap-x-3 gap-y-1"><Status r={r} />{r.pureVeg && <span className="text-green-700 font-semibold">100% veg</span>}</div>
          <label className="relative block mt-3">
            <span className="sr-only">Search the menu</span>
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search dosa, coffee…" className="field h-11 pl-10 rounded-full" />
          </label>
          <nav className="mt-3 flex gap-2 overflow-x-auto -mx-4 px-4 pb-1" aria-label="Jump to category">
            {groups.map(c => <button key={c.cat} onClick={() => scrollToId(`m-${c.cat}`)} className="chip shrink-0 h-8">{c.cat}</button>)}
          </nav>
        </div>
      </header>
      <main className="max-w-xl mx-auto px-4 pb-16">
        {r.slug === 'tiffins' && !term && (
          <div className="mt-4 rounded-2xl bg-accent text-on-accent p-4 flex items-center gap-3">
            <Sparkles className="w-5 h-5 shrink-0" /><div><div className="text-xs opacity-85">Today's special</div><div className="font-semibold">{DAILY_SPECIAL[now.getDay()]}</div></div>
          </div>
        )}
        {groups.map(c => (
          <section key={c.cat} id={`m-${c.cat}`} className="scroll-mt-48 pt-6">
            <h2 className="font-display text-2xl font-bold">{c.cat}</h2>
            <ul className="mt-2 divide-y divide-line">
              {c.items.map(i => (
                <li key={i.name} className="py-3.5 flex gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2"><FoodMark item={i} /><span className="font-semibold">{i.name}</span></div>
                    <p className="mt-1 text-sm text-muted">{i.desc}</p>
                    <div className="mt-1 font-semibold">{inr(i.price)}</div>
                  </div>
                  {i.photo && <img src={photoUrl(i.photo.id, 240)} alt={i.name} loading="lazy" className="w-20 h-20 rounded-xl object-cover shrink-0 bg-soft" />}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!groups.length && <p className="mt-10 text-center text-muted">No dishes match “{q.trim()}”.</p>}
        <p className="mt-10 text-center text-sm text-muted">Please order at the counter. Prices include taxes.</p>
      </main>
    </div>
  );
}

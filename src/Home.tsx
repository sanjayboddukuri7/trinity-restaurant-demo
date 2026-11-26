import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarCheck, Check, Clock, Images, MapPin, MessageCircle, QrCode, Search, ShoppingBag, Smartphone, Star, UtensilsCrossed, X,
} from 'lucide-react';
import { RESTAURANTS, inr, photoUrl, type Restaurant, type Theme } from './restaurants';
import { Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Theme = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F', soft: '#241D16',
  display: '"Playfair Display", Georgia, serif', dark: true,
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => {
    document.title = 'Trinity Restaurant (Prototype) — restaurant websites by Trinity Tech';
  }, []);

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample restaurant websites by Trinity Tech. The restaurants, menus and reviews are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY RESTAURANT <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your website <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is a restaurant website?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Your menu, your orders,<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">your customers.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              A restaurant website is <b className="text-white">where hungry people check your menu, prices, timings and location</b>, and
              then order, book a table or walk in. When they order directly from you, you keep the money that delivery apps take as commission.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{RESTAURANTS.length} sample restaurant websites</b>: a cloud kitchen, fine dining, a café and a tiffin centre.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {RESTAURANTS.length} websites <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the restaurant websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <CommissionCard />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Delivery apps rent you customers. A website lets you keep them.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">Stay on the apps for discovery. Use your own website for regulars, bookings and direct orders.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><Smartphone className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Only food-app listings</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Up to 25–30% commission on each order', 'Customer details stay with the app', 'Your listing sits next to competitors', 'No table bookings or cake orders'].map(x => (
                    <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><UtensilsCrossed className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your own website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Direct orders with zero commission', 'Know your regular customers', 'Table bookings and custom orders', 'Menu, timings and map on Google', 'QR menu for your tables'].map(x => (
                    <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Restaurant models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Four kitchens, four websites.</h2>
            <p className="mt-4 text-white/60 text-lg">Each has a different look and one special feature. Open any and try it: add to cart, book a table, design a cake or scan the QR menu.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {RESTAURANTS.map((r, i) => <ModelCard key={r.slug} r={r} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">A different kind of food business?</div>
                <p className="text-sm text-white/60 mt-1">Pizzeria, juice bar, sweet shop, catering, food truck, hotel restaurant… we build around how you serve.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every restaurant website includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: UtensilsCrossed, t: 'Full menu', d: 'Categories, photos, prices, veg and non-veg marks.' },
              { icon: Search, t: 'Menu search & filters', d: 'Find a dish or show veg only in one tap.' },
              { icon: Clock, t: 'Live open / closed', d: 'Timings that show if you are open right now.' },
              { icon: MapPin, t: 'Location & directions', d: 'One tap to Google Maps.' },
              { icon: ShoppingBag, t: 'Orders or bookings', d: 'Cart, table reservations or custom orders.' },
              { icon: QrCode, t: 'QR table menu', d: 'Update prices without reprinting menus.' },
              { icon: Images, t: 'Photo gallery', d: 'Your food and space, at their best.' },
              { icon: Star, t: 'Reviews', d: 'Happy guests help new ones decide.' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5">
                <x.icon className="w-5 h-5 text-[#B9771E]" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#3B362E]">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <UtensilsCrossed className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready to take orders directly?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Send us your menu and a few photos. Trinity Tech builds a website that brings guests to your tables and orders to your kitchen.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the restaurant websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Restaurant (Prototype)</b> is a prototype by Trinity Tech. Food photos from Unsplash.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

const ICON = { order: ShoppingBag, reserve: CalendarCheck, cake: Star, qr: QrCode } as const;

function ModelCard({ r, index }: { r: Restaurant; index: number }) {
  const t = r.theme;
  const Icon = ICON[r.extra];
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${r.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" style={{ background: t.bg, color: t.text }}>
        <div className="relative h-56 overflow-hidden">
          <img src={photoUrl(r.hero.photo.id, 800)} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
          <div className="absolute left-6 bottom-5 text-white">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">Model {index + 1} · {r.kind}</div>
            <div className="mt-1 text-3xl font-bold" style={{ fontFamily: t.display }}>{r.name}</div>
          </div>
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm" style={{ color: t.muted }}>{r.tagline}</p>
          <div className="mt-4 rounded-2xl p-4 flex gap-3 items-start" style={{ background: t.soft }}>
            <Icon className="w-5 h-5 shrink-0 mt-0.5" style={{ color: t.accent }} />
            <p className="text-sm"><b>Special:</b> {r.special}</p>
          </div>
          <p className="mt-3 text-sm flex-1" style={{ color: t.muted }}><b style={{ color: t.text }}>For:</b> {r.usedBy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.accent }}>
            Open this website <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

/** Shows what a restaurant keeps on a direct order compared with an app order. */
function CommissionCard() {
  const order = 600;
  const app = Math.round(order * 0.27);
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label={`On a ${inr(order)} order, a delivery app can take around ${inr(app)} as commission. A direct order through your website keeps it.`}>
      <div className="rounded-3xl bg-white text-[#17140F] p-6 shadow-[0_30px_80px_-20px_rgba(232,163,61,0.5)]">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9771E]">One {inr(order)} biryani order</div>
        <div className="mt-5 space-y-4">
          {[{ l: 'Through a delivery app', keep: order - app, cut: app, note: `about 27% commission (${inr(app)})` }, { l: 'Through your website', keep: order, cut: 0, note: 'no commission' }].map((x, i) => (
            <motion.div key={x.l} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.25 }}>
              <div className="flex justify-between text-sm"><span className="font-semibold">{x.l}</span><span className="font-bold tabular-nums">You keep {inr(x.keep)}</span></div>
              <div className="mt-2 h-4 rounded-full bg-[#F1ECE2] overflow-hidden flex gap-[2px]">
                <motion.div className="h-full rounded-full bg-[#E8A33D]" initial={{ width: 0 }} animate={{ width: `${(x.keep / order) * 100}%` }} transition={{ delay: 0.5 + i * 0.25, duration: 0.8 }} />
                {x.cut > 0 && <motion.div className="h-full rounded-full bg-[#C0897E]" initial={{ width: 0 }} animate={{ width: `${(x.cut / order) * 100}%` }} transition={{ delay: 0.5, duration: 0.8 }} />}
              </div>
              <div className="mt-1 text-xs text-[#6F685C]">{x.note}</div>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#6F685C]">Illustration only. Commission rates vary by app and agreement.</p>
      </div>
    </div>
  );
}

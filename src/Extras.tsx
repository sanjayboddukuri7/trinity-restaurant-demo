import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bike, CalendarCheck, Check, Minus, Plus, QrCode, ShoppingBag, Store, Tag, Trash2, Users, X } from 'lucide-react';
import QRCode from 'qrcode';
import { inr, type Restaurant } from './restaurants';
import { useStored } from './shared';

const PHONE = /^[6-9]\d{9}$/;
const cleanPhone = (p: string) => p.replace(/\D/g, '').slice(-10);
const code = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

/* ================================================================ cloud kitchen: cart & checkout */

export type Cart = Record<string, number>;

export function CartPanel({ r, cart, setQty, clear, onClose }: { r: Restaurant; cart: Cart; setQty: (name: string, q: number) => void; clear: () => void; onClose?: () => void }) {
  const items = r.menu.flatMap(c => c.items).filter(i => cart[i.name]);
  const subtotal = items.reduce((s, i) => s + i.price * cart[i.name], 0);
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState('');
  const [f, setF] = useState({ name: '', phone: '', address: '' });
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState<{ id: string; total: number; mode: string; lines: string[] } | null>(null);

  useEffect(() => { if (items.length && placed) setPlaced(null); }, [items.length, placed]);
  const discount = applied ? Math.min(100, Math.round(subtotal * 0.1)) : 0;
  const delivery = mode === 'delivery' && subtotal > 0 && subtotal < 499 ? 40 : 0;
  const packing = subtotal > 0 ? 20 : 0;
  const total = subtotal - discount + delivery + packing;

  const apply = () => {
    if (coupon.trim().toUpperCase() === 'BAZAAR10') { setApplied(true); setCouponMsg('BAZAAR10 applied: 10% off, up to ₹100.'); }
    else { setApplied(false); setCouponMsg('That code is not valid. Try BAZAAR10.'); }
  };
  const place = (e: FormEvent) => {
    e.preventDefault();
    if (!items.length) return setError('Your cart is empty.');
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!PHONE.test(cleanPhone(f.phone))) return setError('Please enter a 10-digit mobile number.');
    if (mode === 'delivery' && f.address.trim().length < 8) return setError('Please enter your delivery address.');
    setError('');
    setPlaced({ id: code('BB'), total, mode, lines: items.map(i => `${cart[i.name]} × ${i.name}`) });
    clear();
  };

  if (placed) {
    return (
      <div className="p-6" role="status">
        <span className="w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-6 h-6" /></span>
        <h3 className="mt-4 font-display text-2xl font-bold">Order placed!</h3>
        <p className="text-muted text-sm mt-1">Order <b className="text-fg">{placed.id}</b> · {inr(placed.total)} · {placed.mode === 'delivery' ? 'arrives in about 35 minutes' : 'ready for pickup in 20 minutes'}</p>
        <div className="mt-4 rounded-2xl bg-soft p-4 text-sm">
          <div className="font-semibold mb-1">The kitchen receives:</div>
          <ul className="space-y-0.5 text-muted">{placed.lines.map(l => <li key={l}>{l}</li>)}</ul>
        </div>
        <p className="mt-3 text-xs text-muted">Prototype: no order is sent and no payment is taken. A real site can send this to the kitchen on WhatsApp or a dashboard, with UPI or card payment.</p>
        <button onClick={() => { setPlaced(null); onClose?.(); }} className="btn-line mt-4 w-full">Back to menu</button>
      </div>
    );
  }

  return (
    <form onSubmit={place} noValidate className="flex flex-col">
      <div className="p-5 border-b border-line flex items-center justify-between">
        <div className="font-display text-xl font-bold flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-accent" /> Your order</div>
        {onClose && <button type="button" onClick={onClose} aria-label="Close cart" className="w-9 h-9 rounded-full hover:bg-soft grid place-items-center"><X className="w-4 h-4" /></button>}
      </div>
      {items.length === 0 ? (
        <p className="p-6 text-sm text-muted text-center">Your cart is empty. Tap <b className="text-fg">Add</b> on any dish.</p>
      ) : (
        <div className="p-5 space-y-4">
          <ul className="space-y-3">
            {items.map(i => (
              <li key={i.name} className="flex items-center gap-3 text-sm">
                <div className="flex-1 min-w-0"><div className="font-medium truncate">{i.name}</div><div className="text-muted">{inr(i.price)}</div></div>
                <Stepper q={cart[i.name]} set={q => setQty(i.name, q)} label={i.name} />
                <div className="w-16 text-right font-semibold tabular-nums">{inr(i.price * cart[i.name])}</div>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Delivery or pickup">
            {(['delivery', 'pickup'] as const).map(m => (
              <button type="button" key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)}
                className={`h-11 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 ${mode === m ? 'border-accent text-accent' : 'border-line text-muted'}`}>
                {m === 'delivery' ? <Bike className="w-4 h-4" /> : <Store className="w-4 h-4" />}{m === 'delivery' ? 'Delivery' : 'Pickup'}
              </button>
            ))}
          </div>
          <div>
            <div className="flex gap-2">
              <label className="sr-only" htmlFor="coupon">Coupon code</label>
              <input id="coupon" value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" className="field h-11 uppercase" />
              <button type="button" onClick={apply} className="btn-line h-11 px-4"><Tag className="w-4 h-4" /> Apply</button>
            </div>
            {couponMsg && <p className={`mt-1.5 text-xs ${applied ? 'text-green-700' : 'text-red-600'}`} aria-live="polite">{couponMsg}</p>}
          </div>
          <dl className="text-sm space-y-1.5 border-t border-line pt-3">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{inr(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-green-700"><dt>Coupon discount</dt><dd className="tabular-nums">−{inr(discount)}</dd></div>}
            {mode === 'delivery' && <div className="flex justify-between"><dt className="text-muted">Delivery {subtotal >= 499 && <span className="text-green-700">(free above ₹499)</span>}</dt><dd className="tabular-nums">{delivery ? inr(delivery) : 'Free'}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted">Packing</dt><dd className="tabular-nums">{inr(packing)}</dd></div>
            <div className="flex justify-between font-bold text-base pt-1"><dt>Total</dt><dd className="tabular-nums">{inr(total)}</dd></div>
          </dl>
          <div className="space-y-2">
            <input aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Your name" className="field h-11" autoComplete="name" />
            <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number" className="field h-11" autoComplete="tel" />
            {mode === 'delivery' && <textarea aria-label="Delivery address" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} placeholder="Flat, street, landmark" rows={2} className="field h-auto py-2.5" />}
          </div>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <button className="btn-accent w-full h-12">Place order · {inr(total)}</button>
          <p className="text-[11px] text-muted text-center">Prototype: no order is sent, no payment is taken.</p>
        </div>
      )}
    </form>
  );
}

export function Stepper({ q, set, label }: { q: number; set: (q: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-accent text-accent h-9">
      <button type="button" onClick={() => set(q - 1)} aria-label={`Remove one ${label}`} className="w-8 h-full grid place-items-center">{q === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}</button>
      <span className="min-w-[1.5ch] text-center font-bold text-sm tabular-nums" aria-live="polite">{q}</span>
      <button type="button" onClick={() => set(q + 1)} aria-label={`Add one more ${label}`} className="w-8 h-full grid place-items-center"><Plus className="w-3.5 h-3.5" /></button>
    </div>
  );
}

/* ================================================================ fine dining: reservations */

const LUNCH = ['12:30', '13:00', '13:30', '14:00'];
const DINNER = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
type Booking = { code: string; date: string; time: string; guests: number; name: string; occasion: string };

/** Deterministic "fully booked" slots so the grid looks lived-in. */
const isFull = (date: string, time: string) => {
  let h = 0;
  for (const c of date + time) h = (h * 31 + c.charCodeAt(0)) % 1000;
  return h % 5 === 0;
};
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = (s: string) => new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
const time12 = (t: string) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };

export function Reserve({ r }: { r: Restaurant }) {
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; }).filter(d => d.getDay() !== 1), []);
  const [date, setDate] = useState(iso(days[0]));
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [f, setF] = useState({ name: '', phone: '', occasion: 'None', note: '' });
  const [error, setError] = useState('');
  const [bookings, setBookings] = useStored<Booking[]>(`bookings:${r.slug}`, []);
  const [done, setDone] = useState<Booking | null>(null);
  const now = new Date();
  const past = (t: string) => date === iso(now) && Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) <= now.getHours() * 60 + now.getMinutes() + 30;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!time) return setError('Please pick a time.');
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!PHONE.test(cleanPhone(f.phone))) return setError('Please enter a 10-digit mobile number.');
    setError('');
    const b = { code: code('EO'), date, time, guests, name: f.name.trim(), occasion: f.occasion };
    setBookings([...bookings, b]);
    setDone(b);
    setTime('');
  };

  return (
    <section id="special" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
        <div>
          <span className="eyebrow">Reservations</span>
          <h2 className="mt-3 font-display text-5xl font-bold leading-[1.05]">Reserve your table</h2>
          <p className="mt-4 text-muted text-lg">Pick a date and a time. Greyed-out slots are fully booked. We hold tables for 15 minutes.</p>
          <div className="mt-8 rounded-3xl border border-line bg-card p-6">
            <div className="eyebrow">Tasting menu</div>
            <div className="mt-2 font-display text-3xl font-bold">Seven courses · {inr(3800)}</div>
            <p className="mt-2 text-sm text-muted">Vegetarian version available. Wine pairing on request. Mention it in your booking.</p>
          </div>
          {bookings.length > 0 && (
            <div className="mt-6 rounded-3xl border border-line bg-card p-6">
              <div className="font-semibold mb-3">Your bookings</div>
              <ul className="space-y-2 text-sm">
                {bookings.map(b => (
                  <li key={b.code} className="flex items-center justify-between gap-3">
                    <span><b>{nice(b.date)}</b>, {time12(b.time)} · {b.guests} {b.guests === 1 ? 'guest' : 'guests'} <span className="text-muted">({b.code})</span></span>
                    <button onClick={() => setBookings(bookings.filter(x => x.code !== b.code))} className="text-xs underline underline-offset-2 text-muted hover:text-fg">Cancel</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form onSubmit={submit} noValidate className="min-w-0 rounded-3xl border border-line bg-card p-6 sm:p-8 space-y-6">
          <div>
            <div className="font-semibold mb-3">Date</div>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1" role="radiogroup" aria-label="Date">
              {days.map(d => {
                const v = iso(d);
                const on = v === date;
                return (
                  <button type="button" key={v} role="radio" aria-checked={on} onClick={() => { setDate(v); setTime(''); }}
                    className={`shrink-0 w-16 py-2.5 rounded-2xl border text-center ${on ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>
                    <div className="text-[11px] uppercase tracking-wider opacity-80">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                    <div className="text-xl font-bold">{d.getDate()}</div>
                    <div className="text-[11px] opacity-80">{d.toLocaleDateString('en-IN', { month: 'short' })}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-muted mt-1">Closed on Mondays.</p>
          </div>
          {[['Lunch', LUNCH], ['Dinner', DINNER]].map(([label, slots]) => (
            <div key={label as string}>
              <div className="font-semibold mb-3">{label as string}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {(slots as string[]).map(t => {
                  const full = isFull(date, t) || past(t);
                  const on = time === t;
                  return (
                    <button type="button" key={t} disabled={full} onClick={() => setTime(t)} aria-pressed={on}
                      className={`h-11 rounded-xl border text-sm font-semibold ${on ? 'bg-accent text-on-accent border-transparent' : full ? 'border-line text-muted/50 line-through cursor-not-allowed opacity-40' : 'border-line hover:border-accent'}`}>
                      {time12(t)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="font-semibold mb-2 flex items-center gap-2"><Users className="w-4 h-4" /> Guests</div>
              <div className="inline-flex items-center gap-3 rounded-full border border-line h-11 px-2">
                <button type="button" onClick={() => setGuests(g => Math.max(1, g - 1))} aria-label="Fewer guests" className="w-8 h-8 rounded-full hover:bg-soft grid place-items-center"><Minus className="w-4 h-4" /></button>
                <span className="w-6 text-center font-bold tabular-nums" aria-live="polite">{guests}</span>
                <button type="button" onClick={() => setGuests(g => Math.min(12, g + 1))} aria-label="More guests" className="w-8 h-8 rounded-full hover:bg-soft grid place-items-center"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
            <label className="block font-semibold">Occasion
              <select value={f.occasion} onChange={e => setF({ ...f, occasion: e.target.value })} className="field mt-2 h-11 font-normal">
                {['None', 'Birthday', 'Anniversary', 'Business dinner', 'Date night'].map(o => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Your name" className="field" autoComplete="name" />
            <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number" className="field" autoComplete="tel" />
          </div>
          <textarea aria-label="Special requests" value={f.note} onChange={e => setF({ ...f, note: e.target.value })} placeholder="Allergies, tasting menu, seating preference…" rows={2} className="field h-auto py-3" />
          {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
          <button className="btn-accent w-full h-12"><CalendarCheck className="w-4 h-4" /> {time ? `Book for ${nice(date)}, ${time12(time)}` : 'Book table'}</button>
          <p className="text-xs text-muted text-center">Prototype: bookings are saved only in this browser.</p>
        </form>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div className="fixed inset-0 z-[70] bg-black/60 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDone(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Booking confirmed" initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }}
              onClick={e => e.stopPropagation()} className="w-full max-w-sm rounded-3xl bg-card border border-line p-7 text-center">
              <span className="mx-auto w-14 h-14 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-7 h-7" /></span>
              <h3 className="mt-4 font-display text-3xl font-bold">Table booked</h3>
              <p className="mt-2 text-muted">{done.name}, we look forward to seeing you on <b className="text-fg">{nice(done.date)} at {time12(done.time)}</b> for {done.guests}.</p>
              <div className="mt-4 rounded-2xl bg-soft py-3 font-mono tracking-widest">{done.code}</div>
              {done.occasion !== 'None' && <p className="mt-3 text-sm text-muted">We have noted it is a {done.occasion.toLowerCase()}.</p>}
              <button onClick={() => setDone(null)} className="btn-accent mt-6 w-full">Done</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ================================================================ bakery: custom cake builder */

const FLAVOURS = [
  { name: 'Chocolate truffle', perKg: 750, sponge: '#4A2C21', cream: '#6B3E2E' },
  { name: 'Red velvet', perKg: 850, sponge: '#9F1D35', cream: '#FFF6F0' },
  { name: 'Black forest', perKg: 700, sponge: '#3A2219', cream: '#FFFFFF' },
  { name: 'Butterscotch', perKg: 700, sponge: '#E9C08A', cream: '#F6E2BF' },
  { name: 'Pineapple', perKg: 650, sponge: '#F6E7B4', cream: '#FFFBEA' },
  { name: 'Rasmalai fusion', perKg: 950, sponge: '#F3E3C3', cream: '#FCEFD9' },
];
const SIZES = [0.5, 1, 1.5, 2, 3];
const SHAPES = [{ id: 'Round', add: 0 }, { id: 'Square', add: 0 }, { id: 'Heart', add: 100 }];
const ADDONS = [{ id: 'Candles & knife', add: 30 }, { id: 'Photo print on top', add: 250 }, { id: 'Fresh flowers', add: 200 }];

export function CakeBuilder() {
  const [flavour, setFlavour] = useState(FLAVOURS[0]);
  const [size, setSize] = useState(1);
  const [shape, setShape] = useState('Round');
  const [eggless, setEggless] = useState(true);
  const [message, setMessage] = useState('Happy Birthday!');
  const [addons, setAddons] = useState<string[]>(['Candles & knife']);
  const tomorrow = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 1); return iso(d); }, []);
  const [date, setDate] = useState(tomorrow);
  const [f, setF] = useState({ name: '', phone: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState('');

  const base = flavour.perKg * size;
  const egglessAdd = eggless ? 50 * size : 0;
  const shapeAdd = SHAPES.find(s => s.id === shape)!.add;
  const addonAdd = ADDONS.filter(a => addons.includes(a.id)).reduce((s, a) => s + a.add, 0);
  const total = base + egglessAdd + shapeAdd + addonAdd;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!date || date < tomorrow) return setError('Custom cakes need at least one day. Please pick tomorrow or later.');
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!PHONE.test(cleanPhone(f.phone))) return setError('Please enter a 10-digit mobile number.');
    setError('');
    setDone(code('DC'));
  };

  return (
    <section id="special" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <div className="max-w-2xl">
          <span className="eyebrow">Custom cakes</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Design your cake</h2>
          <p className="mt-3 text-muted text-lg">Choose the flavour, size and message. The preview and price update as you go.</p>
        </div>
        <div className="mt-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div className="lg:sticky lg:top-24 rounded-3xl bg-card border border-line p-6 text-center">
            <CakePreview flavour={flavour} shape={shape} message={message} size={size} flowers={addons.includes('Fresh flowers')} photo={addons.includes('Photo print on top')} />
            <div className="mt-4 font-display text-2xl font-bold">{flavour.name} · {size} kg</div>
            <div className="text-sm text-muted">{shape}{eggless ? ' · eggless' : ''}</div>
            <div className="mt-4 font-display text-4xl font-bold text-accent tabular-nums" aria-live="polite">{inr(total)}</div>
            <div className="mt-1 text-xs text-muted">{inr(base)} cake{egglessAdd ? ` + ${inr(egglessAdd)} eggless` : ''}{shapeAdd ? ` + ${inr(shapeAdd)} shape` : ''}{addonAdd ? ` + ${inr(addonAdd)} add-ons` : ''}</div>
          </div>

          {done ? (
            <div className="rounded-3xl bg-card border border-line p-8" role="status">
              <span className="w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-6 h-6" /></span>
              <h3 className="mt-4 font-display text-3xl font-bold">Cake order received</h3>
              <p className="mt-2 text-muted">Order <b className="text-fg">{done}</b>: {size} kg {flavour.name.toLowerCase()} for {nice(date)}. We will call {f.name.trim()} to confirm and share a payment link.</p>
              <p className="mt-3 text-xs text-muted">Prototype: nothing is sent and no payment is taken.</p>
              <button onClick={() => setDone('')} className="btn-line mt-6">Design another cake</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-3xl bg-card border border-line p-6 sm:p-8 space-y-6">
              <fieldset>
                <legend className="font-semibold mb-3">Flavour</legend>
                <div className="grid sm:grid-cols-2 gap-2">
                  {FLAVOURS.map(x => (
                    <button type="button" key={x.name} onClick={() => setFlavour(x)} aria-pressed={flavour.name === x.name}
                      className={`h-12 px-3 rounded-xl border text-sm text-left flex items-center gap-3 ${flavour.name === x.name ? 'border-accent ring-1 ring-accent' : 'border-line hover:bg-soft'}`}>
                      <span className="w-6 h-6 rounded-full border border-line shrink-0" style={{ background: `linear-gradient(135deg, ${x.sponge} 50%, ${x.cream} 50%)` }} />
                      <span className="flex-1">{x.name}</span><span className="text-muted text-xs">{inr(x.perKg)}/kg</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="font-semibold mb-3">Size</legend>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(s => <button type="button" key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`h-11 px-4 rounded-full border text-sm font-semibold ${size === s ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{s} kg</button>)}
                </div>
                <p className="mt-2 text-xs text-muted">1 kg serves about 8–10 people.</p>
              </fieldset>
              <div className="grid sm:grid-cols-2 gap-6">
                <fieldset>
                  <legend className="font-semibold mb-3">Shape</legend>
                  <div className="flex flex-wrap gap-2">
                    {SHAPES.map(s => <button type="button" key={s.id} onClick={() => setShape(s.id)} aria-pressed={shape === s.id} className={`h-11 px-4 rounded-full border text-sm font-semibold ${shape === s.id ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{s.id}{s.add ? ` +₹${s.add}` : ''}</button>)}
                  </div>
                </fieldset>
                <label className="flex items-center gap-3 self-end h-11 cursor-pointer">
                  <input type="checkbox" checked={eggless} onChange={e => setEggless(e.target.checked)} className="w-5 h-5 accent-[var(--accent)]" />
                  <span className="text-sm"><b>Eggless</b> <span className="text-muted">(+₹50/kg)</span></span>
                </label>
              </div>
              <label className="block">
                <span className="font-semibold">Message on the cake</span>
                <input value={message} maxLength={30} onChange={e => setMessage(e.target.value)} className="field mt-2" placeholder="Happy Birthday Aanya!" />
                <span className="block text-right text-xs text-muted mt-1">{message.length}/30</span>
              </label>
              <fieldset>
                <legend className="font-semibold mb-3">Add-ons</legend>
                <div className="flex flex-wrap gap-2">
                  {ADDONS.map(a => {
                    const on = addons.includes(a.id);
                    return <button type="button" key={a.id} aria-pressed={on} onClick={() => setAddons(on ? addons.filter(x => x !== a.id) : [...addons, a.id])} className={`h-10 px-4 rounded-full border text-sm ${on ? 'border-accent text-accent font-semibold' : 'border-line text-muted hover:bg-soft'}`}>{on && <Check className="w-3.5 h-3.5 inline mr-1" />}{a.id} +₹{a.add}</button>;
                  })}
                </div>
              </fieldset>
              <div className="grid sm:grid-cols-3 gap-3">
                <label className="block text-sm font-medium">Pickup / delivery date<input type="date" min={tomorrow} value={date} onChange={e => setDate(e.target.value)} className="field mt-1.5" /></label>
                <label className="block text-sm font-medium">Name<input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} className="field mt-1.5" autoComplete="name" /></label>
                <label className="block text-sm font-medium">Mobile<input inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} className="field mt-1.5" autoComplete="tel" /></label>
              </div>
              {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
              <button className="btn-accent w-full h-12">Order this cake · {inr(total)}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function CakePreview({ flavour, shape, message, size, flowers, photo }: { flavour: typeof FLAVOURS[number]; shape: string; message: string; size: number; flowers: boolean; photo: boolean }) {
  const tiers = size >= 3 ? 2 : 1;
  const w = 150 + Math.min(size, 2) * 30;
  return (
    <svg viewBox="0 0 300 230" className="w-full max-w-[340px] mx-auto" role="img" aria-label={`Preview: ${shape.toLowerCase()} ${flavour.name.toLowerCase()} cake saying ${message || 'nothing'}`}>
      <ellipse cx="150" cy="205" rx="130" ry="14" fill="#000" opacity=".08" />
      <rect x="40" y="190" width="220" height="10" rx="5" fill="#E8D9D4" />
      {tiers === 2 && <rect x={150 - w / 2 + 25} y="52" width={w - 50} height="50" rx={shape === 'Square' ? 6 : 18} fill={flavour.sponge} />}
      <rect x={150 - w / 2} y="100" width={w} height="90" rx={shape === 'Square' ? 8 : 26} fill={flavour.sponge} />
      <rect x={150 - w / 2} y="96" width={w} height="16" rx="8" fill={flavour.cream} />
      {shape === 'Heart' && <path d="M150 140 C 150 140, 128 126, 128 114 C 128 106, 138 102, 150 112 C 162 102, 172 106, 172 114 C 172 126, 150 140, 150 140 Z" fill="#F472B6" opacity=".9" transform={photo ? 'translate(0 -18) scale(1)' : 'translate(0 -8)'} />}
      {photo && <rect x="122" y="128" width="56" height="40" rx="4" fill="#fff" stroke={flavour.cream} strokeWidth="3" />}
      {photo && <path d="M126 162 l14 -14 l10 9 l8 -6 l16 11 z" fill="#C2416A" opacity=".5" />}
      <text x="150" y={photo ? 184 : 156} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize={message.length > 18 ? 11 : 14} fontWeight="600" fill={flavour.sponge === '#F6E7B4' || flavour.sponge === '#E9C08A' || flavour.sponge === '#F3E3C3' ? '#7A3B2E' : '#FFFFFF'}>{message}</text>
      {flowers && [[-0.38, 0], [0.38, 0], [-0.2, -6], [0.2, -6]].map(([dx, dy], i) => (
        <g key={i} transform={`translate(${150 + dx * w} ${100 + dy})`}>
          {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy="-6" rx="4" ry="7" fill={i % 2 ? '#F9A8D4' : '#FDE68A'} transform={`rotate(${a})`} />)}
          <circle r="3" fill="#C2416A" />
        </g>
      ))}
      {[-24, 0, 24].map(dx => (
        <g key={dx}>
          <rect x={150 + dx - 2.5} y={tiers === 2 ? 34 : 74} width="5" height="24" rx="2" fill={dx ? '#93C5FD' : '#F9A8D4'} />
          <ellipse cx={150 + dx} cy={tiers === 2 ? 30 : 70} rx="3.5" ry="6" fill="#FBBF24" />
        </g>
      ))}
    </svg>
  );
}

/* ================================================================ tiffin centre: QR menu */

export function QrSection({ r }: { r: Restaurant }) {
  const [svg, setSvg] = useState('');
  const url = `${window.location.origin}${window.location.pathname}#/${r.slug}/menu`;
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#1F2A16', light: '#FFFFFF' } }).then(setSvg).catch(() => setSvg(''));
  }, [url]);
  return (
    <section id="special" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="eyebrow">Table QR menu</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Scan, see, order.</h2>
          <p className="mt-4 text-lg text-muted">Every table has a QR code. Customers scan it with their phone camera and see the full menu with prices and photos. No app, no paper menus to reprint when prices change.</p>
          <ul className="mt-6 space-y-2.5">
            {['Update prices and dishes any time', 'Today\'s special and timings at the top', 'Works on every phone, in any language you add'].map(x => <li key={x} className="flex gap-2.5"><Check className="w-5 h-5 text-accent shrink-0" />{x}</li>)}
          </ul>
          <a href={`#/${r.slug}/menu`} className="btn-accent mt-8 h-12 px-6"><QrCode className="w-4 h-4" /> Open the phone menu</a>
        </div>
        <div className="mx-auto w-full max-w-sm rounded-[32px] bg-card border border-line p-8 text-center shadow-xl">
          <div className="font-display text-2xl font-bold">{r.name}</div>
          <div className="text-sm text-muted">Scan for the menu · Table 7</div>
          <div className="mt-5 mx-auto w-56 h-56 rounded-2xl border border-line p-3 bg-white" aria-label="QR code that opens the phone menu" role="img"
            dangerouslySetInnerHTML={{ __html: svg }} />
          <p className="mt-4 text-xs text-muted">Point your phone camera at the code. This QR opens this prototype's menu page.</p>
        </div>
      </div>
    </section>
  );
}

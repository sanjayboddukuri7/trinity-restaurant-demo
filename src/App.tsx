import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { RESTAURANTS as LIST } from './restaurants';
import { getRestaurant } from './restaurants';
import { useRoute } from './shared';
import { Home } from './Home';
import { PhoneMenu, RestaurantPage } from './Site';

function Pages() {
  const [slug, view] = useRoute();
  const r = slug ? getRestaurant(slug) : undefined;
  if (!r) return <Home />;
  if (view === 'menu') return <PhoneMenu key={`${slug}-menu`} r={r} />;
  return <RestaurantPage key={slug} r={r} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="restaurant" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind, image: `https://images.unsplash.com/photo-${m.hero.photo.id}?auto=format&fit=crop&w=600&q=75` })) : []} />
    </>
  );
}

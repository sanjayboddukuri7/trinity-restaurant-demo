import { getRestaurant } from './restaurants';
import { useRoute } from './shared';
import { Home } from './Home';
import { PhoneMenu, RestaurantPage } from './Site';

export default function App() {
  const [slug, view] = useRoute();
  const r = slug ? getRestaurant(slug) : undefined;
  if (!r) return <Home />;
  if (view === 'menu') return <PhoneMenu key={`${slug}-menu`} r={r} />;
  return <RestaurantPage key={slug} r={r} />;
}

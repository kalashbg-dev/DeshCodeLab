import Home from '@/components/home';
import BenchArt from '@/components/iso/bench-art';
import { SERVICE_ART } from '@/components/iso/service-art';

// Server component so the figure geometry stays out of the client bundle.
export default function Page() {
  // Prerendered statically, so this is the build date.
  const revised = new Date().toISOString().slice(0, 10);
  return <Home bench={<BenchArt />} figures={SERVICE_ART} revised={revised} />;
}

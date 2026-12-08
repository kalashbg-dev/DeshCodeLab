import Home from '@/components/home';
import BenchArt from '@/components/iso/bench-art';

// Server component so the figure geometry stays out of the client bundle.
export default function Page() {
  return <Home bench={<BenchArt />} />;
}

import { Hero } from './components/home/Hero';
import { Features } from './components/home/Features';
import { Stats } from './components/home/Stats';
import { FinalCta } from './components/home/FinalCta';
import { StackFooter } from './components/home/StackFooter';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Hero />
      <Features />
      <Stats />
      <FinalCta />
      <StackFooter />
    </div>
  );
}

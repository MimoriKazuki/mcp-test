import Hero from '@/components/Hero';
import StrideTogether from '@/components/StrideTogether';
import FiftyFifty from '@/components/FiftyFifty';
import Mission from '@/components/Mission';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      <Hero />
      <main className="w-full">
        <StrideTogether />
        <FiftyFifty />
        <Mission />
      </main>
      <Footer />
    </div>
  );
}

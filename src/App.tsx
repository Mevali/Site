import Hero from './components/Hero';
import Problem from './components/Problem';
import SocialProof from './components/SocialProof';
import Curriculum from './components/Curriculum';
import Bonuses from './components/Bonuses';
import PricingSection from './components/PricingSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Hero />
      <SocialProof />
      <Problem />
      <Curriculum />
      <Bonuses />
      <PricingSection />
      <FAQ />
      <Footer />
    </main>
  );
}

export default App;

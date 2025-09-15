import Hero from '../components/Hero';
import Features from '../components/Features';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <CTA />
    </div>
  );
};

export default Home;
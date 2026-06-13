import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
import MobileSection from '../components/MobileSection';
import Pricing from '../components/Pricing';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="bg-[#0a0f1e] text-white antialiased overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Features />
        <DashboardPreview />
        <MobileSection />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;

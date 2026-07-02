import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ProblemSection from './components/ProblemSection.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import CommentChecker from './components/CommentChecker.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-santun-ink">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <CommentChecker />
      </main>
      <Footer />
    </div>
  );
}

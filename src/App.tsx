import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutFest from './components/AboutFest';
import Events from './components/Events';
import AboutCollege from './components/AboutCollege';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <AboutFest />
      <Events />
      <AboutCollege />
      <Footer />
    </div>
  );
}

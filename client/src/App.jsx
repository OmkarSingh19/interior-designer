import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <div className="relative min-h-screen bg-gradient-luxury text-ink">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-texture-linen opacity-30 mix-blend-soft-light"
        style={{ backgroundSize: '420px 420px' }}
      />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-gradient-to-br from-white via-transparent to-[#e8e2d8]/80" />
      <Header />
      <main className="pt-24">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

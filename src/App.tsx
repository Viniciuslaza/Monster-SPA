import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Lineup } from './components/Lineup';
import { Loader } from './components/Loader';
import { Manifesto } from './components/Manifesto';
import { Marquee } from './components/Marquee';
import { Nav } from './components/Nav';
import { LanguageProvider } from './i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="relative bg-ink text-bone min-h-screen">
        <Loader />
        <Cursor />
        <Nav />
        <main>
          <Hero />
          <Manifesto />
          <Lineup />
          <Marquee />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

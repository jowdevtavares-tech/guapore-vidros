import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Process from './components/Process';
import Faq from './components/Faq';
import Footer from './components/Footer';
import { ScrollProgress } from './components/ui';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <Projects />
        <Process />
        <Faq />
      </main>

      <Footer />
    </>
  );
}

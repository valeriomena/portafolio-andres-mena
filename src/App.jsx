import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Problems } from './sections/Problems';
import { Services } from './sections/Services';
import { Process } from './sections/Process';
import { CaseStudies } from './sections/CaseStudies';
import { Resources } from './sections/Resources';
import { Tools } from './sections/Tools';
import { SocialProof } from './sections/SocialProof';
import { ContactCTA } from './sections/ContactCTA';
import { Footer } from './sections/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-canvas text-text-main">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Process />
        <CaseStudies />
        <Resources />
        <Tools />
        <SocialProof />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;

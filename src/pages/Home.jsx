import Hero from '../sections/Hero.jsx';
import Team from '../sections/Team.jsx';
import WheelFinder from '../sections/WheelFinder.jsx';
import Gallery from '../sections/Gallery.jsx';
import Distributors from '../sections/Distributors.jsx';
import ContactForm from '../sections/ContactForm.jsx';
import { AboutIntro, Blades, JobPicker, Marquee, Reviews } from '../sections/home.jsx';
import { Factory, QuoteBanner, WhySps } from '../sections/company.jsx';
import World from '../sections/World.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Blades />
      <AboutIntro />
      <Team />
      <JobPicker />
      <WheelFinder />
      <WhySps />
      <Factory />
      <World />
      <Gallery />
      <Distributors />
      <Reviews />
      <QuoteBanner />
      <ContactForm />
    </>
  );
}

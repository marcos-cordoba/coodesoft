import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import FreeSoftware from '../components/FreeSoftware/FreeSoftware';
import ServicesBanner from '../components/ServicesBanner/ServicesBanner';
import Network from '../components/Network/Network';
import { PAGES } from '../data/siteContent';

export default function HomePage() {
  return (
    <>
      <title>{PAGES.home.title}</title>
      <Hero />
      <About />
      <FreeSoftware />
      <ServicesBanner />
      <Network />
    </>
  );
}
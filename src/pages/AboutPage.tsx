import PageHero from '../components/PageHero/PageHero';
import AboutIntro from '../components/AboutIntro/AboutIntro';
import MissionVision from '../components/MissionVision/MissionVision';
import Team from '../components/Team/Team';
import ServicesBanner from '../components/ServicesBanner/ServicesBanner';
import LogoSection from '../components/LogoSection/LogoSection';
import { ABOUT_PAGE, COMPANY, PAGES } from '../data/siteContent';

export default function AboutPage() {
  return (
    <>
      <title>{`${PAGES.about.title} · ${COMPANY.name}`}</title>
      <PageHero title={ABOUT_PAGE.heroTitle} image={ABOUT_PAGE.heroImage} centered />
      <AboutIntro />
      <MissionVision />
      <Team />
      <ServicesBanner />
      <LogoSection {...ABOUT_PAGE.clients} />
    </>
  );
}
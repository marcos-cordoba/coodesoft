import PageHero from '../components/PageHero/PageHero';
import ServiceOffer from '../components/ServiceOffer/ServiceOffer';
import LogoSection from '../components/LogoSection/LogoSection';
import { COMPANY, PAGES, SERVICES_PAGE } from '../data/siteContent';

export default function ServicesPage() {
  return (
    <>
      <title>{`${PAGES.services.title} · ${COMPANY.name}`}</title>
      <PageHero title={SERVICES_PAGE.heroTitle} centered />
      <ServiceOffer />
      <LogoSection {...SERVICES_PAGE.technologies} />
    </>
  );
}
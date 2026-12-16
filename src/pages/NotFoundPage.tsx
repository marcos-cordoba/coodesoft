import PageHero from '../components/PageHero/PageHero';
import PageSection from '../components/PageSection/PageSection';
import ButtonLink from '../components/ButtonLink/ButtonLink';
import { COMPANY, PAGES } from '../data/siteContent';

export default function NotFoundPage() {
  const { title, text } = PAGES.notFound;

  return (
    <>
      <title>{`${title} · ${COMPANY.name}`}</title>
      <PageHero title={title} text={text} />
      <PageSection>
        <ButtonLink href="/" variant="dark">Volver al inicio</ButtonLink>
      </PageSection>
    </>
  );
}
import PageHero from '../components/PageHero/PageHero';
import ProductShowcase from '../components/ProductShowcase/ProductShowcase';
import LogoSection from '../components/LogoSection/LogoSection';
import { COMPANY, PAGES, PRODUCTS_PAGE } from '../data/siteContent';

export default function ProductsPage() {
  return (
    <>
      <title>{`${PAGES.products.title} · ${COMPANY.name}`}</title>
      <PageHero title={PRODUCTS_PAGE.heroTitle} centered />
      <ProductShowcase />
      <LogoSection {...PRODUCTS_PAGE.technologies} />
    </>
  );
}
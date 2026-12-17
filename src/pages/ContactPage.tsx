import PageHero from '../components/PageHero/PageHero';
import ContactDetails from '../components/ContactDetails/ContactDetails';
import BookingCalendar from '../components/BookingCalendar/BookingCalendar';
import { CONTACT_PAGE, COMPANY, PAGES } from '../data/siteContent';

export default function ContactPage() {
  return (
    <>
      <title>{`${PAGES.contact.title} · ${COMPANY.name}`}</title>
      <PageHero title={CONTACT_PAGE.heroTitle} centered />
      <ContactDetails />
      <BookingCalendar />
    </>
  );
}
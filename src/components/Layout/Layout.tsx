import { Outlet, ScrollRestoration } from 'react-router';
import { AssistantProvider } from '../../AssistantWidget/AssistantProvider';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import AssistantFloating from '../../AssistantWidget/AssistantFloating';

/** Estructura común de todas las páginas. Cada ruta se dibuja dentro de <Outlet />. */
export default function Layout() {
  return (
    <AssistantProvider>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <AssistantFloating />
      <ScrollRestoration />
    </AssistantProvider>
  );
}
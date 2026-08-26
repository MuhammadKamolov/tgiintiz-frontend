import { Outlet } from 'react-router';
import Footer from '~/component/common/footer/footer';
import Header from '~/component/common/header/header';
import LanguageProvider from '~/context/language-context';

const Layout = () => {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </LanguageProvider>
  );
};

export default Layout;

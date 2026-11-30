import { Outlet } from 'react-router';
import Footer from '~/component/common/footer/footer';
import Header from '~/component/common/header/header';
import AuthProvider from '~/context/auth-context';
import LanguageProvider from '~/context/language-context';

const Layout = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </LanguageProvider>
    </AuthProvider>
  );
};

export default Layout;

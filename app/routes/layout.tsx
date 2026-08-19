import { Outlet } from 'react-router';
import Footer from '~/component/common/footer/footer';
import Header from '~/component/common/header/header';

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;

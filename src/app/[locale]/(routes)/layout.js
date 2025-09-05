'use client';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { toggleFullScreen } from '@/hooks/useFullscreen';
import { Fragment, useEffect } from 'react';

const RootLayout = ({ children }) => {
  useEffect(() => {
    window.toggleFullScreen = toggleFullScreen;
  }, []);
  return (
    <Fragment>
      <main>
        <Header />
        {children}
      </main>
      <Footer />
    </Fragment>
  );
};

export default RootLayout;

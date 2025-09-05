'use client';
import { iconLogo } from '@/assets/images';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useState } from 'react';
import './header.css';
import Search from './Search';
const LocalSwitcher = dynamic(() => import('../LocalSwitcher'), {
  ssr: false,
});

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleSearchModal = () => {
    setIsSearchOpen(!isSearchOpen);
  };
  const locale = useLocale();
  return (
    <>
      {/* <nav>
        <Link href="/" title="ludoplayers" aria-label="ludoplayers" className="logo">
          <Image src={iconLogo} alt="logo" width={60} height={60} />
        </Link>

        <div className="home-icon">
          <Link
            href="/"
            title="Go to homepage"
            aria-label="Go to homepage"
            className="search-icon"
          >
            <svg
              width="25px"
              height="25px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 9.77806V16.2C19 17.8801 19 18.7202 18.673 19.3619C18.3854 19.9264 17.9265 20.3854 17.362 20.673C16.7202 21 15.8802 21 14.2 21H9.8C8.11984 21 7.27976 21 6.63803 20.673C6.07354 20.3854 5.6146 19.9264 5.32698 19.3619C5 18.7202 5 17.8801 5 16.2V9.7774M21 12L15.5668 5.96393C14.3311 4.59116 13.7133 3.90478 12.9856 3.65138C12.3466 3.42882 11.651 3.42887 11.0119 3.65153C10.2843 3.90503 9.66661 4.59151 8.43114 5.96446L3 12M14 12C14 13.1045 13.1046 14 12 14C10.8954 14 10 13.1045 10 12C10 10.8954 10.8954 9.99996 12 9.99996C13.1046 9.99996 14 10.8954 14 12Z"
                stroke="#1c0101"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <button
            type="button"
            title="Search"
            aria-label="Search"
            className="search-icon"
            onClick={toggleSearchModal}
          >
            <svg
              width="20px"
              height="20px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.9536 14.9458L21 21M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                stroke="#1c0101"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </nav> */}
      <header className="header">
        <div className="nav-brand">
          <Link
            href="/"
            title="ludoplayers"
            aria-label="ludoplayers"
            className="logo"
          >
            <Image src={iconLogo} alt="logo" width={60} height={60} />
          </Link>
        </div>

        <nav className="nav-menu">
          {/* <button onClick={toggleSearchModal} className="nav-item search-icon">
            🌐
          </button> */}
          <LocalSwitcher defaultValue={locale} label="Language" />
          <Link href="/" className="nav-item home-icon">
            🏠
          </Link>
          <button onClick={toggleSearchModal} className="nav-item search-icon">
            🔍
          </button>
        </nav>
      </header>
      <Search
        isSearchOpen={isSearchOpen}
        toggleSearchModal={toggleSearchModal}
      />
    </>
  );
};

export default Header;

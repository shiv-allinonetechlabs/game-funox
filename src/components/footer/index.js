import { iconLogo } from '@/assets/images';
import { footerData } from '@/constants';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import './footer.css';

const Footer = () => {
  const t = useTranslations('footer');

  return (
    <footer>
      <div className="footer-container">
        <div style={{ display: 'contents' }}>
          <div className="gYKLsrGper0lDtd1Jh5L">
            <div className="NsUjvfZGYVJuaFFoj8UT">
              <Link href="/">
                <Image
                  src={iconLogo}
                  alt="icon"
                  width={100}
                  height={100}
                  className="footer-logo"
                />
              </Link>
            </div>
            <div className="social-links">
              <Link
                href="https://www.instagram.com/@ludoplayers"
                target="_blank"
                aria-label="Ludo Players"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 18 18"
                  width="20"
                  height="20"
                  fill="currentColor"
                >
                  <path
                    className="st0"
                    fill="#fff"
                    d="M13 1.6H5C3.1 1.6 1.6 3.1 1.6 5v8.1c0 1.9 1.5 3.4 3.4 3.4h8.1c1.9 0 3.4-1.5 3.4-3.4V5c0-1.9-1.5-3.4-3.4-3.4Zm-4 12c-2.6 0-4.6-2.1-4.6-4.6S6.5 4.4 9 4.4s4.6 2.1 4.7 4.6c0 2.6-2.1 4.6-4.6 4.6ZM14.7 5c-.2.2-.5.3-.8.3s-.6-.1-.8-.3-.3-.5-.3-.8.1-.6.3-.8.5-.3.8-.3.6.1.8.3.3.5.3.8-.1.6-.3.8"
                  />
                  <path
                    className="st0"
                    fill="#fff"
                    d="M9 6C7.3 6 6 7.4 6 9c0 1.7 1.4 3 3 3s3-1.4 3-3-1.4-3-3-3"
                  />
                </svg>
              </Link>{' '}
              <Link
                href="https://www.youtube.com/@ludoPlayers"
                target="_blank"
                aria-label="youtube YouTube"
              >
                <svg width="18" height="13" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M9.098 12.573a8.88 8.88 0 0 1-.196 0c-8.266-.005-8.87-.377-8.9-5.95C0 6.594 0 6.563 0 6.53a132.164 132.164 0 0 1 .001-.58C.032.376.636.004 8.901 0a8.88 8.88 0 0 1 .197 0c8.266.005 8.87.377 8.9 5.95.002.03.002.061.002.093a132.173 132.173 0 0 1-.001.58c-.031 5.573-.635 5.945-8.9 5.95zM7.255 3.43v5.64l5.442-2.986L7.255 3.43z"
                    fill="#FFF"
                    fillRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        <div className="mXTmsEBqPqY4oZrhcK6R">
          <div className="aAo_lNI7j8nsrF98Hmza">
            {footerData.map((section, i) => (
              <div key={i} className="SlgM_E9RU37FivtI9q1v">
                <div className="H_XbBqldWkI2_427QKOg">{t(section.title)}</div>
                {section.links.map((link, j) => (
                  <Link
                    key={j}
                    href={link.href}
                    className="qMWRUBS9td2nFBRm5ow7"
                  >
                    {t(link.key)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

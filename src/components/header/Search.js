import { iconLogo } from '@/assets/images';
import { gamesData, searchCategoryLinks } from '@/constants';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const Search = ({ isSearchOpen, toggleSearchModal }) => {
  const t = useTranslations();
  return (
    <div>
      <div className={`search-modal ${isSearchOpen ? 'open' : ''}`}>
        <button className="close-button" onClick={toggleSearchModal}>
          <svg
            width="25px"
            height="25px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
              fill="currentColor"
            />
          </svg>
        </button>
        <div className="QAA6OqaiwJsU4mQwEnU2"></div>
        <div className="N_0UqJKlXjVZcfq8sKkD">
          <button type="button" className="buttonReset cASKzCoNR2uSR8G9mVE4">
            <Image src={iconLogo} alt="logo" width={50} height={50} />
          </button>
          <div className="XiDAjO2HJNzQSOagD5uN">
            <input
              placeholder={t('others.whatAreYouPlayingToday')}
              type="search"
              className="rReA1JktpILd2Q36MPl6"
            />
            <div className="RdH9l8juSxYMAK6AWp7X">
              <svg
                width="20px"
                height="20px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.9536 14.9458L21 21M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                  stroke="#5d6b84"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="zuKNfnid1j68xnLS9ZiH">
          <div className="QCGUTwEkRDqr001zXx8o">
            <div className="hdYemjksx6dbqjwNpgT6">
              {searchCategoryLinks.map((cat, index) => (
                <Link
                  key={index}
                  href={cat.href}
                  className="as3TuSdRbPVagD7MqI8M"
                >
                  {t(cat.key)}
                </Link>
              ))}
            </div>
            <h2 className="XYmu6nLeOAyqhQFgAQZf">
              {t('others.popularThisWeek')}
            </h2>
            <div className="yanfEXzbvdGsPis_ItLV">
              {gamesData.slice(0, 6).map((game, index) => (
                <Link
                  href={game.href}
                  className="I_N3HLb877sRrr2UZJfZ"
                  key={index}
                >
                  <Image
                    src={game.image}
                    alt={game.alt || 'game'}
                    width={204}
                    height={204}
                    className="cmwhPovN5VyaNFLxpR8k"
                  />
                  <span className="MHaP7Us7V6KqGxb8muHM global-cq-title">
                    {game.title}
                  </span>
                </Link>
              ))}
            </div>
            <h2 className="XYmu6nLeOAyqhQFgAQZf">
              {t('others.recentlyPlayed')}
            </h2>
            <div className="yanfEXzbvdGsPis_ItLV">
              {gamesData.slice(0, 6).map((game, index) => (
                <Link
                  href={game.href}
                  className="I_N3HLb877sRrr2UZJfZ"
                  key={index}
                >
                  <Image
                    src={game.image}
                    alt={game.alt || 'game'}
                    width={204}
                    height={204}
                    className="cmwhPovN5VyaNFLxpR8k"
                  />
                  <span className="MHaP7Us7V6KqGxb8muHM global-cq-title">
                    {game.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      {isSearchOpen && (
        <div className="search-overlay" onClick={toggleSearchModal} />
      )}
    </div>
  );
};

export default Search;

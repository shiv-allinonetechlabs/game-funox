import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import GamesLikes from './games-likes';
import MobilePlayBtn from './mobile-play-btn';
const GameDetails = ({
  id,
  gameCategories,
  gameFavoriteData,
  gamesCategoriesButtons,
}) => {
  const t = useTranslations();
  console.log('gameDetails', id);
  return (
    <section className="cM0dvuoLEJDmDILA2Jo8">
      <div className="game-container">
        <div className="game-details-wrapper">
          <div className="game-details-left">
            <div className="games-grid">
              {gameFavoriteData.slice(0, 5).map(game => (
                <Link
                  key={game.id}
                  className={`game-card ${game.size} ${game.specialClass || ''}`}
                  href={game.path}
                >
                  <div
                    className="game-image"
                    style={{ backgroundImage: `url(${game.image})` }}
                  >
                    <div className="game-info">
                      <span className="game-title">{game.title}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="L1ITkDzCRTkiRlpeLSPD game-details-main">
            <iframe
              id="game-element"
              allowFullScreen={true}
              src="https://game.yudiz.com/dunk-ball/?width=1470&amp;output=embed"
              title="Game"
              className="Clsn52HE2ZzhoBMbiAF6 game-iframe"
            ></iframe>
            <div className="J91n1ymJasoch_FZq89b">
              <div className="pLd41dO5iW2RcZ55UfRS">
                <div className="BISYNVRlqGl3LXHhG8OQ">
                  <Image
                    alt="My Perfect Hotel"
                    src="https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/f39e22538799cae88cf1a630492c2e7b/my-perfect-hotel.png"
                    width={40}
                    height={40}
                    className="R7VHMHKzLDc3D3OfQ4pA"
                  />
                  <div className="CHVUtwTeELaQvB5XjIXn">
                    <div className="hSBT7NJmqCF0UOqGFDLA">My Perfect Hotel</div>
                    <span className="_Vo7p3ZHOD37kAhG3YNE">by SayGames</span>
                  </div>
                </div>
                <GamesLikes />
              </div>
            </div>
            <MobilePlayBtn />
          </div>
          <div className="game-details-right">
            <div className="games-grid">
              {gameFavoriteData.slice(0, 10).map(game => (
                <Link
                  key={game.id}
                  className={`game-card ${game.size} ${game.specialClass || ''}`}
                  href={game.path}
                >
                  <div
                    className="game-image"
                    style={{ backgroundImage: `url(${game.image})` }}
                  >
                    <div className="game-info">
                      <span className="game-title">{game.title}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="games-grid">
            {gameFavoriteData.map(game => (
              <Link
                key={game.id}
                className={`game-card ${game.size} ${game.specialClass || ''}`}
                href={game.path}
              >
                <div
                  className="game-image"
                  style={{ backgroundImage: `url(${game.image})` }}
                >
                  <div className="game-info">
                    <span className="game-title">{game.title}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="games-grid-white">
          <div className="games-grid">
            {gameCategories?.map((cat, i) => (
              <Link
                key={i}
                href={cat.path}
                className="DIxbY_Wd8M99mMzbD9Jz Ll7V72dm63WTr1buD4lg"
              >
                <Image
                  src={cat.img}
                  alt={cat.title || 'game'}
                  width={94}
                  height={94}
                  className="VrWOfVJtTjn2FNJx0TFc"
                  // quality={100}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="QGnVckPD11ZTkQr8o8ci">{t(cat.key)}</span>
              </Link>
            ))}
          </div>
        </div>
        <article>
          <div className="breadcrumb">
            <ul>
              <li>
                <Link href="/">Poki</Link>
              </li>
              <li>
                <Link href="/fighting">Fighting Games</Link>
              </li>
              <li>
                <Link href="/g/stickman-dragon-fight">
                  Stickman Dragon Fight
                </Link>
              </li>
            </ul>
          </div>
          <h1 className="Wa2Xpu5vfbxVCjRv2Gv_">Stickman Dragon Fight</h1>
          <Image
            alt="Stickman Dragon Fight"
            src="https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/c7d21e8c3962488f12ef86e2521b6697/stickman-dragon-fight.png"
            width={204}
            height={204}
            className="article-img"
          />
          <div>
            <p>
              Stickman Dragon Fight is an action fight game where players get to
              play all kinds of power heroes combating evil forces! It is never
              easy to fight against evil! During the fight, you need to move
              swiftly, dodge and block enemy attacks, power your ki, and use 3
              advanced attack skills tailored for every hero! The game contains
              3 modes:
            </p>
            <ul>
              <li>
                Story mode: Embark on an epic journey to discover the world
                while chasing your enemies! The more you fight, the closer you
                are to the truth of the world.
              </li>
              <li>
                Versus mode: You can team up with other 2 heroes to fight
                against another team. Time to test your abilities and skills!
              </li>
              <li>
                Tournament mode: You and your team will face other 15 teams to
                fight for the ultimate victory.
              </li>
            </ul>
            Choose your heroes and start your battle today!
            <p></p>
            <h3>How to play Stickman Dragon Fight?</h3>
            <ul>
              <li>Move: A/D</li>
              <li>Attack: Space bar</li>
              <li>Block: B</li>
              <li>Dash: F</li>
              <li>Charge: Z</li>
              <li>Special Ki: Q/W/R</li>
              <li>Transform: S</li>
            </ul>
            <h3>Who created Stickman Dragon Fight?</h3>
            <p>
              Stickman Dragon Fight is created by PEGASUS. Play their other
              games on Poki:{' '}
              <Link href="https://poki.com/en/g/cat-gunner-super-zombie-shoot">
                Cat Gunner: Super Zombie Shoot
              </Link>
              , <Link href="https://poki.com/en/g/sharkio">Shark.io</Link>,{' '}
              <Link href="https://poki.com/en/g/stickman-go">Stickman Go</Link>{' '}
              and{' '}
              <Link href="https://poki.com/en/g/stickman-escape">
                Stickman Escape
              </Link>
              !
            </p>
            <h3>How can I play Stickman Dragon Fight for free?</h3>
            <p>You can play Stickman Dragon Fight for free on Poki.</p>
            <h3>
              Can I play Stickman Dragon Fight on mobile devices and desktop?
            </h3>
            <p>
              Stickman Dragon Fight can be played on your computer and mobile
              devices like phones and tablets.
            </p>
          </div>
          <ul className="categories-btns">
            {gamesCategoriesButtons.map((category, index) => (
              <li key={index} className="Q_rXjwYv6XogwVSAnNcI">
                <Link href={category.path} className="LgL008mUK57BTn8KGGP4">
                  {t(category.key)}
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};

export default GameDetails;

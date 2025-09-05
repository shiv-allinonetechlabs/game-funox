import { iconLogo } from '@/assets/images';
import GamePortal from '@/components/GamePortal';
import { gameCategories } from '@/constants';
import { Link } from '@/i18n/routing';
import { getPageMetadata } from '@/utils/getPageMetadata';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import About from './_components/About';

export async function generateMetadata() {
  return await getPageMetadata('home');
}

export default function Home() {
  const t = useTranslations();
  const gamesCategories = [
    {
      href: '/two-player',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/86a2e7c75d67b042e569c75dc24a8c82/two-player.png',
      alt: '2 Player Games',
      key: 'categories.twoPlayer',
    },
    {
      href: '/girls',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/92ee01bd30e4ad4fa7b991637374ef48/girls.png',
      alt: 'Games for Girls',
      key: 'categories.girls',
    },
    {
      href: '/puzzle',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/1037143ff2ab7f3d72eeb4500a6ce55e/puzzle.png',
      alt: 'Puzzle Games',
      key: 'categories.puzzle',
    },
    {
      href: '/shooting',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/fed61537010ea792ae7e5f104c2a8323/shooting.png',
      alt: 'Shooting Games',
      key: 'categories.shooting',
    },
    {
      href: '/car',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/a3a246c690c18be13906e62be22362a8/car.png',
      alt: 'Car Games',
      key: 'categories.car',
    },
    {
      href: '/cooking',
      img: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/96d34ff03d3d4ac2fcfdb046dfdca31e/cooking.png',
      alt: 'Cooking Games',
      key: 'categories.cooking',
    },
  ];

  return (
    <div className="main-page">
      <GamePortal />
      <div className="games-second-wrapper">
        <div className="games-grid">
          {gamesCategories.map((cat, index) => (
            <Link
              key={index}
              href={cat.href}
              className="DIxbY_Wd8M99mMzbD9Jz WNKx5SMWQkliDlBi9d5r"
            >
              <Image
                src={cat.img}
                width={204}
                height={204}
                alt={cat.alt}
                loading="lazy"
                className="VrWOfVJtTjn2FNJx0TFc"
              />
              <span className="QGnVckPD11ZTkQr8o8ci">{t(cat.key)}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="games-grid-white">
        <div className="games-grid">
          <Link
            href="https://kids.poki.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Poki Kids"
            className="lqXp53hZDYl_viQrSpkC"
          >
            <Image src={iconLogo} alt="logo" width={150} height={150} />
          </Link>

          {gameCategories.map((cat, i) => (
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
      <About />
    </div>
  );
}

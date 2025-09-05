import { Link } from '@/i18n/routing';

const About = () => {
  return (
    <article>
      <h2>Free Online Games</h2>
      <div className="U5UHxulLIj1mqRNKVoIl S9u9oGGPKoCPdp0ckDId">
        <p>
          Poki has the best free online games selection and offers the most fun
          experience to play alone or with friends. We offer instant play to all
          our games without downloads, login, popups or other distractions. Our
          games are playable on desktop, tablet and mobile so you can enjoy them
          at home or on the road. Every month over 90 million gamers from all
          over the world play their favorite games on Poki.
        </p>{' '}
        <h3>Our game selection</h3>{' '}
        <p>
          Game developers release fun{' '}
          <Link href="https://poki.com/en/new">New Games</Link> on our platform
          on a daily basis. Our most{' '}
          <Link href="https://poki.com/en/popular">Popular Games</Link> include
          hits like{' '}
          <Link href="https://poki.com/en/g/subway-surfers">
            Subway Surfers
          </Link>
          , <Link href="https://poki.com/en/g/temple-run-2">Temple Run 2</Link>,{' '}
          <Link href="https://poki.com/en/g/stickman-hook">Stickman Hook</Link>{' '}
          and{' '}
          <Link href="https://poki.com/en/g/rodeo-stampede-savannah">
            Rodeo Stampede
          </Link>
          . These games are only playable on Poki. We also have online classics
          like <Link href="https://poki.com/en/g/moto-x3m">Moto X3M</Link>,{' '}
          <Link href="https://poki.com/en/g/venge-io">Venge.io</Link>,{' '}
          <Link href="https://poki.com/en/g/dinosaur-game">Dino Game</Link>,{' '}
          <Link href="https://poki.com/en/g/smash-karts">Smash Karts</Link>,{' '}
          <Link href="https://poki.com/en/g/2048">2048</Link>,{' '}
          <Link href="https://poki.com/en/g/penalty-shooters-2">
            Penalty Shooters 2
          </Link>{' '}
          and{' '}
          <Link href="https://poki.com/en/g/bad-ice-cream">Bad Ice-Cream</Link>{' '}
          to play for free. In total we offer more than 1000 game titles.
        </p>{' '}
        <h3>Start playing</h3>{' '}
        <p>
          Unsure what game to play? Start your game discovery on our homepage or
          pick a game from any of these popular categories:
        </p>{' '}
        <ul>
          <li>
            <Link href="https://poki.com/en/puzzle">Puzzle Games</Link>
          </li>
          <li>
            <Link href="https://poki.com/en/io">.io Games</Link>
          </li>
          <li>
            <Link href="https://poki.com/en/two-player">2 Player Games</Link>
          </li>
          <li>
            <Link href="https://poki.com/en/car">Car Games</Link>
          </li>
          <li>
            <Link href="https://poki.com/en/shooting">Shooting Games</Link>
          </li>
          <li>
            <Link href="https://poki.com/en/puzzle">Puzzle Games</Link>
          </li>
        </ul>{' '}
        <h3>What is Poki?</h3>{' '}
        <p>
          Poki is based in Amsterdam and has a team of 50 people working on our
          gaming platform. Our goal is to create the ultimate online playground.
          Free and open to all. Read more about the platform we are building on
          our <Link href="https://about.poki.com/">company</Link> page. If you
          are a game developer looking to achieve success for your game on web,
          discover what we offer and get in touch via{' '}
          <Link href="https://developers.poki.com/">Poki for Developers</Link>.
        </p>
      </div>
    </article>
  );
};

export default About;

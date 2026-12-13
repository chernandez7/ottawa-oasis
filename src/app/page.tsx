import { ChevronDownIcon, ExternalIcon } from '@/components/icons';
import { Turtle } from '@/components/turtle';
import { authorName, links } from '@/lib/site';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={styles.header}>
        <a className={styles.brand} href="#">
          <Turtle className={styles.brandTurtle} />
          <span>
            ottawa oasis{' '}
            <span className={styles.brandSub}>GRAND HAVEN, MICHIGAN</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a className={styles.aboutLink} href="#the-pond">
            Meet the pond
          </a>
          <a className={styles.navLink} href={links.facebook}>
            Pond happenings <ExternalIcon className={styles.icon} />
          </a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} /> A GRAND HAVEN TURTLE POND
            </p>
            <h1 id="hero-title">
              A little pond.
              <br />A lot of <em>personality.</em>
            </h1>
            <p className={styles.heroDescription}>
              Welcome to Ottawa Oasis. A friendly little corner of the Ancient
              and Honorable Order of Turtles, where the company is good and the
              humor comes out of its shell.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href="#the-pond">
                Come out of your shell{' '}
                <ChevronDownIcon className={styles.icon} />
              </a>
              <a className={styles.textLink} href={links.order}>
                What&apos;s a Turtle? <ExternalIcon className={styles.icon} />
              </a>
            </div>
            <p className={styles.heroNote}>
              Serious about fellowship. Not so serious about ourselves.
            </p>
          </div>

          <div className={styles.illustration}>
            <div className={styles.illustrationLabel}>
              LIFE IS BETTER AT POND PACE
            </div>
            <svg
              className={styles.landscape}
              viewBox="0 0 540 480"
              role="img"
              aria-labelledby="pond-art-title"
            >
              <title id="pond-art-title">
                A cheerful turtle by the water, with a sun and a little red
                coastal lighthouse
              </title>
              <defs>
                <clipPath id="oasis-scene">
                  <rect x="10" y="10" width="520" height="460" rx="240" />
                </clipPath>
              </defs>
              <g clipPath="url(#oasis-scene)">
                <path fill="#e6ebdd" d="M0 0h540v480H0z" />
                <circle cx="387" cy="112" r="50" fill="#eab76b" />
                <g
                  fill="none"
                  stroke="#7a8d7c"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M105 115q12-12 24 0q12-12 24 0M190 86q9-9 18 0q9-9 18 0" />
                </g>
                <path fill="#afc9bf" d="M0 248q115-45 265-5t275-4v241H0z" />
                <path fill="#8fb5aa" d="M0 306q150-40 290 0t250-9v183H0z" />
                <g
                  stroke="#e6ebdd"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                >
                  <path d="M35 275h58m234 13h60m54 44h48M30 337h35m46-20h54" />
                </g>
                <path fill="#e8cc9a" d="M0 400q100-65 225-45t315 72v53H0z" />
                <path
                  fill="#c4d1ab"
                  d="M0 391q100-45 179-13l-20 25q-89-10-159 33z"
                />
                <path fill="#677c69" d="M411 247h129v12H396z" />
                <path fill="#ae5140" d="m440 249 6-63h27l8 63z" />
                <path fill="#f7f0df" d="M446 192h27v14h-27z" />
                <path fill="#ae5140" d="M441 182h36v9h-36zm-2-1 20-15 20 15z" />
                <path fill="#334e40" d="M455 219h9v16h-9z" />
                <g transform="translate(79 201) rotate(-8 175 130)">
                  <TurtleShapes />
                </g>
                <g
                  fill="none"
                  stroke="#677c69"
                  strokeWidth="4"
                  strokeLinecap="round"
                >
                  <path d="M46 401v-41m0 20-12-16m12 26 13-16M487 439v-36m0 18-11-12m11 22 12-15" />
                </g>
                <g fill="#bc9564">
                  <ellipse cx="349" cy="429" rx="7" ry="3" />
                  <ellipse cx="377" cy="442" rx="4" ry="2" />
                  <ellipse cx="113" cy="437" rx="5" ry="2" />
                </g>
              </g>
            </svg>
            <div className={styles.pondBadge}>
              <span>GOOD COMPANY</span>
              <span className={styles.badgeStar} aria-hidden="true">
                ✳
              </span>
              <span>GREAT SHELLS</span>
            </div>
            <p className={styles.artCaption}>
              A little West Michigan. A little well-earned whimsy.
            </p>
          </div>
        </section>

        <div
          className={styles.ribbon}
          aria-label="Clean minds, warm welcomes, happy turtles"
        >
          <span>Clean minds</span>
          <span aria-hidden="true">✳</span>
          <span>Warm welcomes</span>
          <span aria-hidden="true">✳</span>
          <span>Happy turtles</span>
          <span aria-hidden="true">✳</span>
          <span className={styles.ribbonExtra}>No shell left behind</span>
        </div>

        <section
          id="the-pond"
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div>
            <p className={styles.eyebrow}>A POND, NOT A POND POND.</p>
            <h2 id="about-title">
              Fellowship with
              <br />a playful streak.
            </h2>
          </div>
          <div className={styles.aboutCopy}>
            <p>
              We&apos;re Ottawa Oasis, a local pond of the Ancient and Honorable
              Order of Turtles. Think good friends, a sense of humor, and a
              tradition of sticking your neck out.
            </p>
            <p>
              Our home waters are Grand Haven, Michigan, with an unofficial home
              base at the{' '}
              <a className={styles.inlineLink} href={links.masonicCenter}>
                Grand Haven Masonic Center
              </a>
              . No actual pond required. Just a little Turtle spirit.
            </p>
          </div>
        </section>

        <section className={styles.cards} aria-label="The Turtle way">
          <article>
            <span className={styles.cardNumber}>01 / THE TRADITION</span>
            <h3>Old order. Young at heart.</h3>
            <p>
              Born among World War II airmen, the Order carries on a simple
              idea: a little laughter and fellowship go a long way.
            </p>
          </article>
          <article>
            <span className={styles.cardNumber}>02 / THE SPIRIT</span>
            <h3>Clean minds. Clever riddles.</h3>
            <p>
              A playful tradition of riddles with innocent answers. Keep your
              mind out of the mud. We are a pond, after all.
            </p>
          </article>
          <article>
            <span className={styles.cardNumber}>03 / THE COMPANY</span>
            <h3>Better together. Shell yeah.</h3>
            <p>
              A local gathering of fun-loving folks. A place to share a laugh,
              make a friend, and enjoy life at pond pace.
            </p>
          </article>
        </section>

        <section className={styles.motto} aria-labelledby="motto-title">
          <Turtle className={styles.mottoTurtle} />
          <p className={styles.eyebrow}>A LITTLE TURTLE WISDOM</p>
          <h2 id="motto-title">
            Good things happen when you
            <br />
            <em>stick your neck out.</em>
          </h2>
          <p>Curious about the Order? Take a little wander beyond our pond.</p>
          <a className={styles.lightButton} href={links.order}>
            Explore the Turtle tradition{' '}
            <ExternalIcon className={styles.icon} />
          </a>
        </section>

        <section
          className={styles.happenings}
          aria-labelledby="happenings-title"
        >
          <div>
            <p className={styles.eyebrow}>THE OCCASIONAL RIPPLE</p>
            <h2 id="happenings-title">
              See what&apos;s happening in the pond.
            </h2>
            <p>Our latest little adventures live on Facebook.</p>
          </div>
          <a className={styles.button} href={links.facebook}>
            Follow the ripples <ExternalIcon className={styles.icon} />
          </a>
        </section>
      </main>

      <footer>
        <div className={styles.footer}>
          <a className={styles.brand} href="#" aria-label="Ottawa Oasis home">
            <Turtle className={styles.brandTurtle} />
            <span>ottawa oasis</span>
          </a>
          <p>
            Grand Haven, Michigan <span aria-hidden="true">·</span> Happily in
            our element.
          </p>
          <a href={links.order}>
            Ancient and Honorable Order of Turtles{' '}
            <ExternalIcon className={styles.icon} />
          </a>
        </div>
        <p className={styles.credit}>
          Site by{' '}
          <a href={links.author} target="_blank" rel="noopener noreferrer">
            {authorName}
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </p>
      </footer>
    </div>
  );
}

function TurtleShapes() {
  return (
    <g stroke="#284b3b" strokeWidth="4" strokeLinejoin="round">
      <path
        fill="#779661"
        d="m60 150-28 14 31 4m42-7-15 35q-2 12 20 10l23-35m99-5 12 29q4 12 24 5l-6-36"
      />
      <path
        fill="#93ad75"
        d="M237 130q20-43 51-44 31-1 34 28 2 26-31 32l-31 15"
      />
      <path fill="#537b52" d="M59 161C57 58 225 36 261 157Z" />
      <path fill="#a4b980" d="M57 157q97 23 206 0l-1 15q-103 24-205-1z" />
      <g fill="none" stroke="#b4c48a" strokeWidth="3">
        <path d="m129 86 54-6 29 40-29 35-57-5-22-35zm0 0-13-17m67 11 8-16m21 56 32-9m-61 44 3 15m-60-20-12 21m-10-56-35-9" />
      </g>
      <circle cx="301" cy="107" r="3.5" fill="#284b3b" stroke="none" />
      <path
        d="M307 128q-10 5-17-1"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>
  );
}

import Image from 'next/image';
import { ChevronDownIcon, ExternalIcon } from '@/components/icons';
import { Turtle } from '@/components/turtle';
import { authorName, links } from '@/lib/site';
import styles from './page.module.css';

const currentYear = new Date().getFullYear();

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
            Ottawa Oasis{' '}
            <span className={styles.brandSub}>GRAND HAVEN, MICHIGAN</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a className={styles.aboutLink} href="#the-pond">
            Who we are
          </a>
          <a className={styles.navLink} href={links.facebook}>
            Pond updates <ExternalIcon className={styles.icon} />
          </a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <figure className={styles.heroPhoto}>
            <Image
              src="/inaugural-meeting.jpg"
              alt="Attendees gather around a wooden table."
              width={1095}
              height={768}
              loading="eager"
              fetchPriority="high"
              unoptimized
            />
            <figcaption>
              Good company at Ottawa Oasis&apos;s inaugural meeting.{' '}
              <a href={links.inauguralMeeting}>
                Read the recap on Facebook{' '}
                <ExternalIcon className={styles.icon} />
              </a>
            </figcaption>
          </figure>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.rule} /> A TURTLE POND IN GRAND HAVEN
            </p>
            <h1 id="hero-title">
              Good friends.
              <br />
              <span className={styles.accent}>Good fellowship.</span>
            </h1>
            <p className={styles.heroDescription}>
              Ottawa Oasis is a pond of the Ancient and Honorable Order of
              Turtles: grown-ups who gather for friendship, a cold drink, and
              riddles that sound a lot worse than they are. Long necks, stouts,
              and coffee all welcome.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href="#the-pond">
                Meet the pond <ChevronDownIcon className={styles.icon} />
              </a>
              <a className={styles.textLink} href={links.order}>
                About the Order <ExternalIcon className={styles.icon} />
              </a>
            </div>
            <p className={styles.heroNote}>
              Adults only. Clean minds required.
            </p>
          </div>
        </section>

        <div
          className={styles.ribbon}
          aria-label="Friendship, fellowship, cold drinks, clean minds"
        >
          <span>Friendship</span>
          <span className={styles.diamond} aria-hidden="true" />
          <span>Fellowship</span>
          <span className={styles.diamond} aria-hidden="true" />
          <span>Cold drinks</span>
          <span className={styles.diamond} aria-hidden="true" />
          <span className={styles.ribbonExtra}>Clean minds</span>
        </div>

        <section
          id="the-pond"
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div>
            <p className={styles.eyebrow}>WHO WE ARE</p>
            <h2 id="about-title">
              Fellowship first.
              <br />A round close behind.
            </h2>
          </div>
          <div className={styles.aboutCopy}>
            <p>
              We&apos;re Ottawa Oasis, a local pond of the Ancient and Honorable
              Order of Turtles. We gather as friends, raise a glass, swap
              stories, and look out for one another.
            </p>
            <p>
              Our home waters are Grand Haven, Michigan, with an unofficial home
              base at the{' '}
              <a className={styles.inlineLink} href={links.masonicCenter}>
                Grand Haven Masonic Center
              </a>
              . No actual pond required.
            </p>
            <p>
              <a className={styles.inlineLink} href={links.pondListing}>
                Official pond listing <ExternalIcon className={styles.icon} />
              </a>{' '}
              (Turtle Club sign-in required).
            </p>
          </div>
        </section>

        <section className={styles.cards} aria-label="The Turtle way">
          <article>
            <span className={styles.cardNumber}>I · THE TRADITION</span>
            <h3>From the air base to the lodge.</h3>
            <p>
              Most credit the Order to U.S. Army Air Corps officers in England
              during World War II. It spread through veterans&apos; halls and,
              in time, Masonic groups. The fellowship stuck.
            </p>
          </article>
          <article>
            <span className={styles.cardNumber}>II · THE STANDARD</span>
            <h3>Dirty-sounding. Clean-minded.</h3>
            <p>
              Turtle riddles are built to make you blush, but every answer is
              perfectly innocent. If your mind went somewhere else, that&apos;s
              on you.
            </p>
          </article>
          <article>
            <span className={styles.cardNumber}>III · THE COMPANY</span>
            <h3>Friends you can count on.</h3>
            <p>
              Good people who show up, lend a hand, and are always good for a
              round and a story. Fellowship is the whole point.
            </p>
          </article>
        </section>

        <section className={styles.motto} aria-labelledby="motto-title">
          <Turtle className={styles.mottoTurtle} />
          <p className={styles.eyebrow}>THE TURTLE PHILOSOPHY</p>
          <figure className={styles.quote}>
            <blockquote>
              <p>
                You never get anyplace in life worthwhile unless you{' '}
                <span className={styles.accent}>stick your neck out.</span>
              </p>
            </blockquote>
            <figcaption>Capt. Hugh P. McGowan, founder of the Order</figcaption>
          </figure>
          <h2 id="motto-title">So, are you a Turtle?</h2>
          <p>If you have to think about it, start here.</p>
          <a className={styles.lightButton} href={links.order}>
            Learn about the Order <ExternalIcon className={styles.icon} />
          </a>
        </section>

        <section
          className={styles.happenings}
          aria-labelledby="happenings-title"
        >
          <div>
            <p className={styles.eyebrow}>NEWS FROM THE POND</p>
            <h2 id="happenings-title">Keep up with the pond.</h2>
            <p>Follow the pond on Facebook for photos and updates.</p>
            <a className={styles.button} href={links.facebook}>
              Visit us on Facebook <ExternalIcon className={styles.icon} />
            </a>
          </div>
          <figure className={styles.meetingRecap}>
            <Image
              src="/inaugural-meeting-flyer.jpg"
              alt="Thank-you flyer illustrated with a turtle and an axolotl."
              width={768}
              height={1152}
              unoptimized
            />
            <figcaption>
              At our inaugural meeting, we raised $150 for the{' '}
              <a href={links.wildlifeCenter}>
                West Michigan Wildlife Center{' '}
                <ExternalIcon className={styles.icon} />
              </a>
              .
            </figcaption>
          </figure>
        </section>
      </main>

      <footer>
        <div className={styles.footer}>
          <a className={styles.brand} href="#" aria-label="Ottawa Oasis home">
            <Turtle className={styles.brandTurtle} />
            <span>Ottawa Oasis</span>
          </a>
          <p>
            A Grand Haven, Michigan pond of the{' '}
            <a href={links.order}>Ancient and Honorable Order of Turtles</a>
          </p>
          <p className={styles.credit}>
            © {currentYear}{' '}
            <a href={links.author} target="_blank" rel="noopener noreferrer">
              {authorName}
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>{' '}
            from{' '}
            <a href={links.lodge} target="_blank" rel="noopener noreferrer">
              Grand Haven #139
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
            <span aria-hidden="true" className={styles.dotSep}>
              ·
            </span>
            <a
              href={links.lodgeFacebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.srOnly}>Grand Haven #139 on </span>
              Facebook
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

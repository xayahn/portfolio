import Image from 'next/image';
import { Download, GitBranch, Mail, MapPin } from 'lucide-react';

const resume = '/Cyrus-Josh-Layug-Resume.pdf';
const github = 'https://github.com/xayahn';
const email = 'layugcyrusjoshh@gmail.com';

function Demo({ file, title, width, height }: {file: string; title: string; width: number; height: number}) {
  return (
    <figure className="demo">
      <video controls playsInline preload="none" poster={'/' + file + '.webp'}
        width={width} height={height} aria-label={title + ' screen recording'}>
        <source src={'/' + file + '.mp4'} type="video/mp4" />
        <a href={'/' + file + '.mp4'}>Open the {title} recording</a>
      </video>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="mast">
        <nav className="wrap nav" aria-label="Main navigation">
          <a className="wordmark" href="#content" aria-label="Cyrus Josh Layug, home">CJL<span>.</span></a>
          <div className="navlinks">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
      <main id="content" className="wrap">
        <section className="intro" aria-labelledby="name">
          <div>
            <p className="kicker">Full-stack developer</p>
            <h1 id="name">Cyrus Josh<br /><i>Layug.</i></h1>
            <p className="intro-copy">I’m a fourth-year IT student at the University of the Assumption. I build web and mobile apps, from a campus lost-and-found to a storefront with its own order API.</p>
            <div className="actions">
              <a className="button" href={resume} download><Download size={17} aria-hidden="true"/>Download résumé</a>
              <a className="text-link" href={github}><GitBranch size={17} aria-hidden="true"/>GitHub</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-mat"><Image src="/cyrus.webp" width={720} height={720} unoptimized priority alt="Portrait of Cyrus Josh Layug" /></div>
            <figcaption><MapPin size={14} aria-hidden="true"/>Guagua, Pampanga, Philippines</figcaption>
          </figure>
        </section>

        <section id="projects" aria-labelledby="work-title" className="work">
          <h2 id="work-title" className="section-title">Selected work</h2>
          <article className="feature">
            <div>
              <p className="kicker">Campus mobile app</p>
              <h3>FindIt</h3>
              <p>A missing ID used to mean searching through scattered posts. Our team built one place to report an item, add a photo, and search by category.</p>
              <p>I was the full-stack developer on our three-person team. The React Native app connects to a Django REST API that keeps each report’s location, status, and reference code together.</p>
              <p className="stack">React Native · Django REST Framework · PostgreSQL</p>
              <p className="demo-note">Search sample reports or add one of your own. No account required.</p>
              <div className="sources"><a className="launch" href="/apps/findit/index.html">Try FindIt</a><a href={github + '/LostAndFound---Frontend'}>App source</a><a href={github + '/LostAndFound---Backend'}>API source</a></div>
            </div>
            <div className="media-column">
              <Demo title="FindIt" file="lostandfound" width={1908} height={742}/>
              <p className="caption">FindIt walkthrough <span>20 sec</span></p>
            </div>
          </article>
          <div className="pair">
            <article>
              <div className="media-column"><Demo title="ShopStore" file="shopstore" width={1912} height={972}/><p className="caption">Storefront walkthrough <span>13 sec</span></p></div>
              <p className="kicker">E-commerce</p><h3>ShopStore</h3>
              <p>A storefront with a cart, simulated checkout, and order history. The Express API builds order lines from cart items and calculates discounts and totals before saving the order.</p>
              <p className="stack">React · Node.js / Express · PostgreSQL · Prisma</p>
              <div className="sources"><a className="launch" href="https://ecommerce-two-omega-63.vercel.app/">Open ShopStore</a><a href={github + '/ecommerce'}>Storefront and API source</a></div>
            </article>
            <article>
              <div className="media-column"><Demo title="EduForge" file="eduforge" width={1914} height={966}/><p className="caption">Course workspace walkthrough <span>25 sec</span></p></div>
              <p className="kicker">Learning management</p><h3>EduForge</h3>
              <p>A course workspace for organizing learning materials and tracking assignments. I worked on the interface and PostgreSQL data model, and configured the app for deployment on Render.</p>
              <p className="stack">React Native · Expo · Django · PostgreSQL</p>
              <p className="demo-note">Explore sample courses and assignments as a student.</p>
              <div className="sources"><a className="launch" href="/apps/eduforge/index.html">Try EduForge</a><a href={github + '/EduForgeLocal'}>Project source</a></div>
            </article>
          </div>
          <article className="compact">
            <div><p className="kicker">Cryptography coursework</p><h3>ElGamal messaging</h3></div>
            <p>A student portal that encrypts a message with an administrator’s public key. I built it to explore how public-key encryption works in a web application.</p>
            <div className="sources"><a className="launch" href="https://elgamal3.vercel.app/">Open feedback portal</a><a href={github + '/elgamal3'}>Project source</a></div>
          </article>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">About</h2>
          <div>
            <p>I study Information Technology at the University of the Assumption in San Fernando, Pampanga. I like working on both sides of a feature, from the form someone fills out to the record it creates.</p>
            <p className="about-detail">For my capstone, I worked with two classmates on ParishLink. We brought appointment scheduling, document requests, and walk-in queues into one system for parish staff in Pampanga.</p>
            <p className="about-detail">I’m open to internships and entry-level roles in web and mobile development.</p>
          </div>
        </section>
      </main>
      <footer id="contact" className="footer">
        <div className="wrap footer-body">
          <div><h2 className="section-title">Get in touch</h2><a className="email" href={'mailto:' + email}><Mail size={20} aria-hidden="true"/>{email}</a></div>
          <div className="footer-links"><a href={github}>GitHub</a><a href="https://www.linkedin.com/in/cyrus-josh-layug-964394296">LinkedIn</a><a href={resume} download>Résumé (PDF)</a></div>
        </div>
      </footer>
    </>
  );
}

import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Cloud, Database, Download, GitBranch, Mail, MapPin, ShieldCheck } from 'lucide-react';

const resume = '/Cyrus-Josh-Layug-Resume.pdf';
const github = 'https://github.com/xayahn';
const linkedin = 'https://www.linkedin.com/in/cyrus-josh-layug-964394296';
const email = 'layugcyrusjoshh@gmail.com';
const parishApp = 'https://parishlink-app.parishlink-admin.workers.dev';
const parishAdmin = 'https://parishlink-admin.parishlink-admin.workers.dev';

function Demo({ file, title, width, height, poster }: { file: string; title: string; width: number; height: number; poster?: string }) {
  return (
    <video className="demo" controls playsInline preload="none" poster={poster ?? '/' + file + '.webp'}
      width={width} height={height} aria-label={title + ' screen recording'}>
      <source src={'/' + file + '.mp4'} type="video/mp4" />
      <a href={'/' + file + '.mp4'}>Open the {title} recording</a>
    </video>
  );
}

function Browser({ url, children, caption }: { url: string; children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className="browser">
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
      {children}
      {caption && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}

function Stack({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

type Link = { label: string; href: string };
function Showcase(props: {
  id: string; theme: string; flip?: boolean; eyebrow: string; title: string; lede: string;
  body: ReactNode; checks: string[]; proof?: ReactNode; stack: string[];
  primary: Link; links: Link[]; note?: string; media: ReactNode;
}) {
  return (
    <article id={props.id} className={'showcase ' + props.theme + (props.flip ? ' flip' : '')} aria-labelledby={props.id + '-title'}>
      <div className="showcase-copy">
        <p className="eyebrow">{props.eyebrow}</p>
        <h3 id={props.id + '-title'}>{props.title}</h3>
        <p className="lede">{props.lede}</p>
        <p>{props.body}</p>
        <ul className="checks">{props.checks.map((c) => <li key={c}>{c}</li>)}</ul>
        {props.proof && <p className="proof">{props.proof}</p>}
        <Stack items={props.stack} />
        <div className="sources">
          <a className="launch" href={props.primary.href}>{props.primary.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
          {props.links.map((l) => <a key={l.href} href={l.href} aria-label={l.label + ', ' + props.title}>{l.label}</a>)}
        </div>
        {props.note && <p className="fine">{props.note}</p>}
      </div>
      <div className="showcase-media">{props.media}</div>
    </article>
  );
}

const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'C++', 'HTML & CSS'] },
  { group: 'Web & mobile', items: ['React', 'Next.js', 'React Native', 'Expo', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js / Express', 'Django REST Framework', 'Drizzle ORM', 'Prisma'] },
  { group: 'Data & deployment', items: ['PostgreSQL', 'MySQL', 'Cloudflare Workers & D1', 'Vercel', 'Render', 'Git'] },
];

const certs = [
  { name: 'Cloud Computing', icon: <Cloud size={26} aria-hidden="true" />, tone: 'c-cloud', about: 'Cloud service and deployment models, virtualization, storage, and cloud security basics.' },
  { name: 'Database', icon: <Database size={26} aria-hidden="true" />, tone: 'c-db', about: 'Relational design, normalization, SQL queries, and creating and managing database objects.' },
  { name: 'Cybersecurity', icon: <ShieldCheck size={26} aria-hidden="true" />, tone: 'c-sec', about: 'Security principles, network and endpoint protection, threat management, and incident response.' },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="mast">
        <nav className="wrap nav" aria-label="Main navigation">
          <a className="wordmark" href="#top">
            <span className="mono" aria-hidden="true">CJ</span>
            <span className="wordmark-name">Cyrus Josh Layug</span>
          </a>
          <div className="navlinks">
            <a href="#projects">Work</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certifications</a>
            <a className="nav-cta" href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main id="content">
        <section id="top" className="hero wrap" aria-labelledby="name">
          <div className="hero-copy">
            <p className="status"><span className="dot" aria-hidden="true" />Open to internships and entry-level roles</p>
            <h1 id="name">Cyrus Josh Layug</h1>
            <p className="role">Full-stack web &amp; mobile developer</p>
            <p className="intro-copy">I’m a fourth-year Information Technology student at the University of the Assumption. I build complete products, from the screen someone taps to the API and database behind it. Most recently I built <a href="#parishlink">ParishLink</a>, my capstone system for parishes in Pampanga, from end to end.</p>
            <div className="actions">
              <a className="button" href={resume} download><Download size={18} aria-hidden="true" />Download résumé</a>
              <a className="button ghost" href="#projects">See my work<ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <ul className="facts">
              <li><strong>5</strong><span>projects you can try</span></li>
              <li><strong>3</strong><span>ITS certifications</span></li>
              <li><MapPin size={15} aria-hidden="true" /><span>Guagua, Pampanga, PH</span></li>
            </ul>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <Image src="/cyrus-formal.webp" width={800} height={1000} unoptimized priority alt="Formal portrait of Cyrus Josh Layug in a suit and tie" />
            </div>
            <figcaption>
              <strong>Cyrus Josh Layug</strong>
              <span>BS Information Technology · University of the Assumption</span>
            </figcaption>
          </figure>
        </section>

        <section id="projects" aria-labelledby="work-title" className="work wrap">
          <div className="section-head">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="section-title">Projects you can open and try</h2>
          </div>

          <div className="showcases">
            <Showcase id="parishlink" theme="t-parish"
              eyebrow="Capstone · Sole developer" title="ParishLink" lede="Sacramental services, thoughtfully connected."
              body="Parishioners used to call or visit the parish office just to learn what a baptism or wedding needs. ParishLink puts it in one place: a mobile app to request an appointment, upload documents and join a walk-in queue, and a web portal where parish staff and clergy review and approve them."
              checks={[
                'Appointments with priest, date and time-slot availability across four parishes',
                'Document uploads with per-file review status',
                'Live walk-in queue, announcements and in-app notifications',
                'Role-based access enforced on the server for staff, clergy and administrators',
              ]}
              proof="I developed the entire system myself: the mobile app, the staff portal, the API and the database. It was evaluated with 36 parishioners and 2 parish staff using ISO/IEC 25010 acceptance testing, and I co-authored the research manuscript with my two teammates."
              stack={['React Native · Expo', 'Next.js', 'TypeScript', 'Drizzle ORM', 'Cloudflare Workers + D1']}
              primary={{ label: 'Try the parishioner app', href: parishApp }}
              links={[{ label: 'Staff portal', href: parishAdmin }, { label: 'Source code', href: github + '/capstone' }]}
              note="Online demo with fictional data only."
              media={<div className="pl-media">
                <Image className="pl-banner" src="/parishlink.webp" width={1200} height={630} unoptimized alt="ParishLink logo: a gold cross medallion above the tagline Sacramental services, thoughtfully connected" />
                <div className="phone">
                  <Image src="/parishlink-app.webp" width={390} height={844} unoptimized alt="ParishLink mobile app home screen after signing in: a greeting, an Explore services button, and quick actions for Baptism, Wedding, Pilgrimage tours, Walk-in queue, Parish Assistant, and Parishes and hours" />
                </div>
              </div>}
            />

            <Showcase id="findit" theme="t-findit" flip
              eyebrow="Campus mobile app · Full-stack developer" title="FindIt" lede="Lost something on campus? Start here."
              body="A missing ID used to mean scrolling through scattered posts. Our three-person team built one place to report an item, add a photo, and search by category."
              checks={[
                'Report a lost or found item with a photo and location',
                'Search and filter reports by category',
                'Each report keeps its status and a reference code in a Django REST API',
              ]}
              stack={['React Native', 'Django REST Framework', 'PostgreSQL']}
              primary={{ label: 'Try FindIt', href: '/apps/findit/index.html' }}
              links={[{ label: 'App source', href: github + '/LostAndFound---Frontend' }, { label: 'API source', href: github + '/LostAndFound---Backend' }]}
              note="Search sample reports or add your own. No account needed."
              media={<>
                <div className="lf-tabs" aria-hidden="true"><span className="on">Lost</span><span>Found</span></div>
                <Browser url="FindIt · Report an item" caption={<>FindIt walkthrough <span>0:20</span></>}>
                  <Demo title="FindIt" file="lostandfound" width={1908} height={742} />
                </Browser>
              </>}
            />

            <Showcase id="shopstore" theme="t-shop"
              eyebrow="E-commerce" title="ShopStore" lede="Transform your living space."
              body="A furniture and décor storefront with a cart, simulated checkout, and order history. The Express API builds order lines from the cart and calculates discounts and totals before saving the order."
              checks={[
                'Product browsing by category and a shopping cart',
                'Checkout calculates discounts and totals on the server',
                'Saved orders with line items and an order history',
              ]}
              stack={['React', 'Node.js / Express', 'PostgreSQL', 'Prisma']}
              primary={{ label: 'Open ShopStore', href: 'https://ecommerce-two-omega-63.vercel.app/' }}
              links={[{ label: 'Source', href: github + '/ecommerce' }]}
              media={<Browser url="ecommerce-two-omega-63.vercel.app" caption={<>Storefront walkthrough <span>0:13</span></>}>
                <Demo title="ShopStore" file="shopstore" width={1912} height={972} />
              </Browser>}
            />

            <Showcase id="eduforge" theme="t-edu" flip
              eyebrow="Learning management" title="EduForge" lede="One workspace for courses, lessons and assignments."
              body="A course workspace where instructors publish lessons and students keep track of their work. I built the interface, designed the PostgreSQL data model, and deployed the Django backend on Render."
              checks={[
                'Courses with lessons, video links and file attachments',
                'Assignments and announcements inside each course',
                'Django REST backend and PostgreSQL database hosted on Render',
              ]}
              stack={['React Native', 'Expo', 'Django', 'PostgreSQL', 'Render']}
              primary={{ label: 'Try EduForge', href: '/apps/eduforge/index.html' }}
              links={[{ label: 'Source', href: github + '/EduForgeLocal' }]}
              note="Explore sample courses and assignments as a student."
              media={<Browser url="EduForge · LMS Platform" caption={<>Course workspace walkthrough <span>0:25</span></>}>
                <Demo title="EduForge" file="eduforge" width={1914} height={966} poster="/eduforge-poster.webp" />
              </Browser>}
            />

            <Showcase id="elgamal" theme="t-crypto"
              eyebrow="Cryptography coursework" title="ElGamal messaging" lede="Only the administrator can read it."
              body="A student feedback portal that encrypts each message with an administrator’s public key. I built it to understand how public-key encryption fits inside a real web application."
              checks={[
                'Students submit feedback that is encrypted with the administrator’s public key',
                'Only the matching private key can decrypt a message',
                'Deployed on Vercel as a working portal',
              ]}
              stack={['Public-key cryptography', 'ElGamal', 'Vercel']}
              primary={{ label: 'Open portal', href: 'https://elgamal3.vercel.app/' }}
              links={[{ label: 'Source', href: github + '/elgamal3' }]}
              media={<figure className="terminal" aria-label="Diagram of how ElGamal encryption works">
                <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>how it works</span></div>
                <pre>
<span className="k"># administrator’s keys</span>{'\n'}
private  <b>x</b>{'\n'}
public   <b>y</b> = g<sup>x</sup> mod p{'\n\n'}
<span className="k"># student encrypts message m</span>{'\n'}
pick random <b>k</b>{'\n'}
c₁ = g<sup>k</sup> mod p{'\n'}
c₂ = m · y<sup>k</sup> mod p{'\n\n'}
<span className="k"># only the admin can decrypt</span>{'\n'}
m  = c₂ · (c₁<sup>x</sup>)<sup>−1</sup> mod p <span className="ok">✓</span>
                </pre>
              </figure>}
            />
          </div>
        </section>

        <section id="skills" className="skills wrap" aria-labelledby="skills-title">
          <div className="section-head">
            <p className="eyebrow">Toolkit</p>
            <h2 id="skills-title" className="section-title">What I work with</h2>
          </div>
          <div className="skill-grid">
            {skills.map((s) => (
              <div key={s.group} className="skill">
                <h3>{s.group}</h3>
                <Stack items={s.items} />
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="certs wrap" aria-labelledby="certs-title">
          <div className="section-head">
            <p className="eyebrow">Credentials</p>
            <h2 id="certs-title" className="section-title">Certifications</h2>
          </div>
          <ul className="cert-grid">
            {certs.map((c) => (
              <li key={c.name} className={'cert ' + c.tone}>
                <div className="cert-icon">{c.icon}</div>
                <p className="cert-issuer">Information Technology Specialist</p>
                <h3>ITS {c.name}</h3>
                <p className="cert-about">{c.about}</p>
                <p className="cert-badge"><BadgeCheck size={16} aria-hidden="true" />Certified · Certiport / Pearson VUE</p>
              </li>
            ))}
          </ul>
          <ul className="cert-more">
            <li><BadgeCheck size={16} aria-hidden="true" />Google Analytics Certification <span>2026</span></li>
            <li><BadgeCheck size={16} aria-hidden="true" />CCNA II coursework, Cisco Networking Academy</li>
          </ul>
        </section>

      </main>

      <footer id="contact" className="footer">
        <div className="wrap footer-body">
          <div>
            <p className="eyebrow light">Contact</p>
            <h2 className="section-title">Let’s build something useful.</h2>
            <p className="footer-copy">I’m looking for internships and entry-level roles in web and mobile development. Email is the fastest way to reach me.</p>
            <a className="email" href={'mailto:' + email}><Mail size={20} aria-hidden="true" />{email}</a>
          </div>
          <div className="footer-links">
            <a href={github}><GitBranch size={17} aria-hidden="true" />GitHub</a>
            <a href={linkedin}><ArrowUpRight size={17} aria-hidden="true" />LinkedIn</a>
            <a href={resume} download><Download size={17} aria-hidden="true" />Résumé (PDF)</a>
          </div>
        </div>
        <p className="wrap copyright">© 2026 Cyrus Josh Layug</p>
      </footer>
    </>
  );
}

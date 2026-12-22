import Image from "next/image";
import Header from "@/components/Header";
import {
  facebookUrl,
  instagramUrl,
  parliamentUrl,
  xUrl,
} from "@/lib/socialLinks";
import styles from "./page.module.css";

const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero} id="home">
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <div className={styles.eyebrow}>Serving the People of Kiambu</div>
              <h1>
                Compassion in Action.<br />
                <span>A Strong Voice</span> for Kiambu.
              </h1>
              <p className={styles.heroLead}>
                Hon. Anne Wanjiku Mugo Muratha — elected County Woman Representative
                for Kiambu with 405,492 votes in 2022 — brings a lifetime of family
                counselling, community empowerment, and public service to the National Assembly.
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.button} ${styles.buttonGold}`} href="#priorities">Her Agenda</a>
                <a className={`${styles.button} ${styles.buttonOutline}`} href="#about">Her Story</a>
              </div>
              <div className={styles.heroStats}>
                <div className={styles.stat}><strong>405,492</strong><span>Votes in 2022</span></div>
                <div className={styles.stat}><strong>2022</strong><span>Woman Rep Since</span></div>
                <div className={styles.stat}><strong>30+</strong><span>Years of Service</span></div>
              </div>
            </div>
            <aside className={styles.heroCard}>
              <div className={styles.cardLabel}>A Message from Mama County</div>
              <h2>&ldquo;Every family deserves a voice, and every community deserves a champion.&rdquo;</h2>
              <p>From counselling families to Parliament — her mission is to stand with ordinary Kenyans and serve every community in Kiambu.</p>
              <div className={styles.signature}>— Hon. Anne Wanjiku Mugo Muratha</div>
              <div className={styles.cardLinks}>
                <a className={`${styles.button} ${styles.buttonGold}`} href={facebookUrl} {...externalLinkProps}>Facebook</a>
                <a className={`${styles.button} ${styles.buttonOutline}`} href={instagramUrl} {...externalLinkProps}>Instagram</a>
                <a className={`${styles.button} ${styles.buttonOutline}`} href={parliamentUrl} {...externalLinkProps}>Parliament</a>
              </div>
            </aside>
          </div>
        </section>

        <section className={`${styles.about} section`} id="about">
          <div className={`container ${styles.aboutGrid}`}>
            <div className={styles.photo}>
              <Image src="/images/anne-muratha.jpg" alt="Hon. Anne Wanjiku Mugo Muratha" fill sizes="(max-width: 900px) 100vw, 45vw" />
              <div className={styles.badge}>Hon. Anne Wanjiku Mugo Muratha, MP</div>
            </div>
            <div>
              <div className="eyebrow">About Mama County</div>
              <h2 className="sectionTitle">From Kabati to Parliament. A Life Built on Service.</h2>
              <p className="sectionLead">
                Born on 14 January 1971 in Kabati, Nakuru County, Anne Wanjiku Mugo Muratha
                rose from working as a receptionist at NCCK&apos;s Ufungamano House to become
                a nationally known family counsellor, motivational speaker, and elected
                Woman Representative for Kiambu County.
              </p>
              <ul className={styles.checkList}>
                <li>County Woman Representative for Kiambu (UDA) since 16 August 2022</li>
                <li>Radio and TV family counsellor at Royal Media Services / Inooro FM (2015–2022)</li>
                <li>Higher Diploma in Counselling and further professional education</li>
                <li>Service on parliamentary committees including Defence and National Cohesion</li>
                <li>Champion for boy-child advocacy, family stability, women&apos;s empowerment and grassroots enterprise</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="record">
          <div className="container">
            <div className="eyebrow">Track Record</div>
            <h2 className="sectionTitle">Service That Reaches Every Home</h2>
            <p className="sectionLead">A record in counselling, advocacy, and community uplift across Kiambu County.</p>
            <div className={styles.cardGrid}>
              <article className={styles.card}><div className={styles.icon}>FC</div><h3>Family &amp; Marriage Counselling</h3><p>Guiding families, marriages, and parenting through radio and television at Royal Media Services.</p></article>
              <article className={styles.card}><div className={styles.icon}>EM</div><h3>Grassroots Empowerment</h3><p>Supporting village groups and grassroots enterprise with practical resources and mobilisation.</p></article>
              <article className={styles.card}><div className={styles.icon}>PA</div><h3>Parliamentary Leadership</h3><p>Serving on national committees and advocating for the needs of Kiambu County in Parliament.</p></article>
            </div>
          </div>
        </section>

        <section className={`${styles.priorities} section`} id="priorities">
          <div className="container">
            <div className="eyebrow">The Agenda</div>
            <h2 className="sectionTitle">Priorities for Kiambu</h2>
            <p className="sectionLead">A people-first agenda rooted in family values, opportunity, and inclusive development for 2027 and beyond.</p>
            <div className={styles.priorityGrid}>
              <article><div>01</div><h3>Families &amp; the Boy Child</h3><p>Strengthening family stability, parenting support, and mentorship for boys and young men.</p></article>
              <article><div>02</div><h3>Women &amp; Youth Enterprise</h3><p>Expanding capital access, skills, and market links for women&apos;s groups and young entrepreneurs.</p></article>
              <article><div>03</div><h3>Community &amp; Social Cohesion</h3><p>Promoting unity, equal opportunity, and grassroots development across every ward in Kiambu.</p></article>
            </div>
          </div>
        </section>

        <section className={styles.contact} id="contact">
          <div className="container">
            <div className={styles.contactBox}>
              <div>
                <div className="eyebrow">Join the Movement</div>
                <h2>Together, We Uplift Kiambu.</h2>
                <p>Follow Mama County, share the vision, and connect through the official channels below.</p>
              </div>
              <div className={styles.contactActions}>
                <a className={`${styles.button} ${styles.buttonGold}`} href={facebookUrl} {...externalLinkProps}>Facebook</a>
                <a className={`${styles.button} ${styles.buttonOutline}`} href={instagramUrl} {...externalLinkProps}>Instagram</a>
                <a className={`${styles.button} ${styles.buttonOutline}`} href={xUrl} {...externalLinkProps}>X</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <div>
            <div className={styles.footerName}>Anne Wanjiku Muratha</div>
            <p>County Woman Representative for Kiambu. A dedicated public servant for the people of Kiambu County.</p>
          </div>
          <div><h4>Quick Links</h4><ul><li><a href="#about">About</a></li><li><a href="#record">Track Record</a></li><li><a href="#priorities">Priorities</a></li><li><a href="#contact">Connect</a></li></ul></div>
          <div><h4>Get Involved</h4><ul><li><a href="#contact">Volunteer</a></li><li><a href="#contact">Support</a></li><li><a href="#contact">Events</a></li><li><a href="mailto:wanjikumugom@gmail.com">Contact</a></li></ul></div>
          <div><h4>Official Links</h4><ul>
            <li><a href={facebookUrl} {...externalLinkProps}>Facebook</a></li>
            <li><a href={instagramUrl} {...externalLinkProps}>Instagram</a></li>
            <li><a href={xUrl} {...externalLinkProps}>X / Twitter</a></li>
            <li><a href={parliamentUrl} {...externalLinkProps}>Parliament Profile</a></li>
            <li><a href="mailto:wanjikumugom@gmail.com">wanjikumugom@gmail.com</a></li>
          </ul></div>
        </div>
        <div className={`container ${styles.footerBottom}`}>
          <span>© 2026 Hon. Anne Wanjiku Mugo Muratha. All rights reserved.</span>
          <span>Mama County · Kiambu</span>
        </div>
      </footer>
    </>
  );
}

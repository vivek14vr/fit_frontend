import Image from "next/image";
import styles from "./maintenance.module.css";

export default function MaintenancePage() {
  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <Image
              className={styles.mark}
              src="/deepa-chakra-small.svg"
              width={46}
              height={46}
              alt=""
              priority
            />
            <div>
              <p className={styles.brandName}>Deepti Sherawat</p>
              <p className={styles.brandDescriptor}>Nutritionist · Ayurveda · Modern science</p>
            </div>
          </div>
          <p className={styles.headerNote}>A considered pause</p>
        </header>

        <section className={styles.content} aria-labelledby="maintenance-title">
          <p className={styles.eyebrow}><span aria-hidden="true" /> Site maintenance</p>
          <h1 id="maintenance-title" className={styles.title}>Under maintenance.</h1>
          <p className={styles.message}>
            We are taking a little time to refine this space. The practice is still here;
            the website will be back shortly.
          </p>
          <div className={styles.status} role="status" aria-live="polite">
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Currently under maintenance</span>
          </div>
        </section>

        <footer className={styles.footer}>
          <span>Thank you for your patience.</span>
          <span className={styles.footerRule} aria-hidden="true" />
          <span>© {new Date().getFullYear()} Deepti Sherawat</span>
        </footer>
      </div>
    </main>
  );
}

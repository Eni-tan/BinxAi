import styles from './Registration.module.css';
export default function Registration() {
    return <div><section className={styles.steps}>
      <h2 className={styles.title}>How It Works</h2>
      <p className={styles.subtitle}>From signup to smart productivity — it’s seamless</p>
      <div className={styles.stepsContainer}>
        <div className={styles.stepBox}>
          <div className={styles.stepNumber}>1</div>
          <h3 className={styles.stepTitle}>Create Your Free Account</h3>
          <p className={styles.stepDesc}>Sign up in seconds and start exploring AI tools tailored to your business needs.</p>
        </div>
        <div className={styles.stepBox}>
          <div className={styles.stepNumber}>2</div>
          <h3 className={styles.stepTitle}>Connect Your Platforms</h3>
          <p className={styles.stepDesc}>Integrate WhatsApp, Slack, or custom APIs to sync your workflows instantly.</p>
        </div>
        <div className={styles.stepBox}>
          <div className={styles.stepNumber}>3</div>
          <h3 className={styles.stepTitle}>Deploy Smart Actions</h3>
          <p className={styles.stepDesc}>Trigger automation, generate documents, and streamline tasks with AI-powered commands.</p>
        </div>
      </div>
    </section>

    </div>
}
import styles from './Features.module.css';

export default function Features() {
    return <section className={styles.features}>
      <h2 className={styles.title}>Discover Our Products</h2>
      <p className={styles.subtitle}>Explore our suite of AI-powered tools designed 
        to transform your digital experience</p>
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.icon}>📄</div>
          <h3 className={styles.cardTitle}>Auto Document Generation</h3>
          <p className={styles.cardDesc}>Create professional documents in seconds with smart templates and AI assistance.</p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>💬</div>
          <h3 className={styles.cardTitle}>AI Messaging Assistant</h3>
          <p className={styles.cardDesc}>Automate customer support, team messaging, and workflows directly in WhatsApp.</p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>📊</div>
          <h3 className={styles.cardTitle}>Insight Dashboard</h3>
          <p className={styles.cardDesc}>Real-time metrics and analysis to track performance and engagement.</p>
        </div>
      </div>
    </section>
        

}
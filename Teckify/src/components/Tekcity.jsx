import styles from './Tekcity.module.css';
import { FaBolt, FaUserShield, FaHeadset } from 'react-icons/fa';

 export default function Tekcity() {
    return (
    <section className={styles.whyChoose}>
      <h2 className={styles.title}>Why Choose Tekcify?</h2>
      <p className={styles.subtitle}>Here’s what sets us apart from the rest</p>
      <div className={styles.reasonsContainer}>
        <div className={styles.reasonBox}>
          <FaBolt className={styles.icon} />
          <h3 className={styles.reasonTitle}>Fast and Reliable</h3>
          <p className={styles.reasonDesc}>Our systems are optimized for speed, delivering results within seconds.</p>
        </div>
        <div className={styles.reasonBox}>
          <FaUserShield className={styles.icon} />
          <h3 className={styles.reasonTitle}>Secure and Private</h3>
          <p className={styles.reasonDesc}>We prioritize data protection with enterprise-grade encryption and controls.</p>
        </div>
        <div className={styles.reasonBox}>
          <FaHeadset className={styles.icon} />
          <h3 className={styles.reasonTitle}>24/7 Dedicated Support</h3>
          <p className={styles.reasonDesc}>Our team is always available to guide you through your journey with Tekcify.</p>
        </div>
      </div>
    </section>
  );
}
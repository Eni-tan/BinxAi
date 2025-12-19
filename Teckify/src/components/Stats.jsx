import styles from "./Stats.module.css"
import { FaArrowRight } from 'react-icons/fa';
export default function Stats() {
    return <section className={styles.container}>
      <div className={styles.containerLeft}>
        <h1>Global Impact & <br/>Growth</h1>
        <p>
          Teckify's AI solutions are transforming digital<br/>
          experience worldwide. Our products are <br/>
          trusted by students, professionals, and<br/>
          businesses across the globe.
        </p>
        <div className={styles.buttonContainer}>
          <a href="http://"> Join WhatsApp Community <FaArrowRight className={styles.Icon}/></a>
        </div>
      </div>
      <div className={styles.containerRight}>
          <div className={styles.content1}>
            <div className={styles.box}>
            <h1>12K+</h1>
            <h3>Active Users</h3>
            <p>Across all platforms</p>
          </div>

          <div className={styles.box}>
            <h1>98%</h1>
            <h3>Satisfaction Rate</h3>
            <p>User  happiness score</p>
          </div>
          </div>

          <div className={styles.content2}>
            <div className={styles.box}>
            <h1>15</h1>
            <h3>Community <br/> Members</h3>
            <p>Engaged Community</p>
            </div>

            <div className={styles.box}>
            <h1>120+</h1>
            <h3>Countries Reached</h3>
            <p>Global presence</p>
           </div>
         </div>
         </div>

    </section>
};




import styles from "./Hero.module.css"
import { SlArrowRight } from 'react-icons/sl'
export default function Hero() {
    return(
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.announcement}><span>New  </span> Binx AI is now live on WhatsApp</div>
        <h1 className={styles.title}>
          Elevate Your Digital<br/> Experience with <span className={styles.highlight}>AI</span>
        </h1>
        <p className={styles.description}>
          Experience the power of AI-driven solutions that streamline your<br/>
           workflow, enhance communication, and revolutionize document<br/>
            management. Join the future of intelligent technology.
        </p>
        <div className={styles.buttons}>
          <button className={styles.primary}>Explore Tekcify<span className={styles.Arrow}><SlArrowRight/></span></button>
          <button className={styles.secondary}>Learn More</button>
        </div>
      </div>
    </section>
  );


}
import styles from './Partner.module.css';
import aws from '../assets/aws.png'
import Azura from '../assets/Azura.png'
import google1 from '../assets/google1.png'
import microsoft from '../assets/microsoft.png'

export default function Partner () {
  
    return  <section className={styles.partners}>
      <h2 className={styles.title}>Empowering Innovation Together </h2>
      <p className={styles.text}>Collaborating with industry leaders to shape the future of AI.</p>
      <div className={styles.container}>
          <img src={aws} className={styles.icon} />
          <img src={Azura} className={styles.icon} />
          <img src={google1} className={styles.icon} />
          <img src={microsoft} className={styles.icon} />
    </div>
    </section>
}
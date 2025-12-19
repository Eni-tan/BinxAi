import styles from './Testimonial.module.css'
import henry from '../assets/henry.png'
import sarah from '../assets/sarah.png'

  export default function Testimonials(){ return <section className={styles.testimonials}>
      <h2 className={styles.title}>Trusted by Users Worldwide</h2>
      <p className={styles.subtitle}>join our growing communities of professionals, students and innovators.</p>
      <div className={styles.cards}>
        <div className={styles.card}>
          <img src={sarah} className={styles.avatar} />
          <p className={styles.quote}>"Binx AI on WhatsApp is a game-changer! From 
            transcribing voice notes to generating images and analyzing PDFs
             - it's like having a personal AI assistant in my pocket. The image
              recognition feature is incredibly accurate! 🤖✨"</p>
          <span className={styles.name}>Jane Smith, TechCorp</span>
        </div>
        <div className={styles.card}>
        <img src={henry} alt="User 2" className={styles.avatar} />
          <p className={styles.quote}>"PDFX.chat has revolutionized how I handle documents.
             The ability to chat with PDFs, generate flashcards, and add digital signatures 
             all in one place is incredible.
             Perfect for both students and professionals! 📚"</p>
          <span className={styles.name}>John Doe, SoftSolutions</span>
        </div>
        <div className={styles.card}>
          <img src={sarah} className={styles.avatar} />
          <p className={styles.quote}>As a student, Campux has transformed
             my academic life! Found amazing study partners, joined campus 
             communities, and the AI academic assistance is super helpful.
             Love how it combines social networking with learning! 🎓</p>
          <span className={styles.name}>Aisha Bello, DigiAfrica</span>
        </div>
        <div className={styles.card}>
          <img src={henry} className={styles.avatar} />
          <p className={styles.quote}>"As a student, Campux has transformed
             my academic life! Found amazing study partners, joined campus 
             communities, and the AI academic assistance is super helpful. 
            Love how it combines social networking with learning! 🎓</p>
          <span className={styles.name}>Jane Smith, TechCorp</span>
        </div>
        <div className={styles.card}>
          <img src={sarah} className={styles.avatar} />
          <p className={styles.quote}>PDFX.chat's quiz generation feature is a lifesaver! As 
            an educator, I can quickly create assessments from any document.
             The summarization and flashcard features help my students grasp concepts faster. 📝</p>
          <span className={styles.name}>John Doe, SoftSolutions</span>
        </div>
        <div className={styles.card}>
          <img src={henry} className={styles.avatar} />
          <p className={styles.quote}>The student marketplace on Campux
             is brilliant! Found study materials, connected with peers, 
             and the AI-powered academic assistance helps me tackle challenging subjects
            . This platform truly understands student needs! 🌟</p>
          <span className={styles.name}>Aisha Bello, DigiAfrica</span>
        </div>
      </div>
    </section>
}
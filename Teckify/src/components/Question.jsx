import React, { useState } from 'react';
import styles from './Question.module.css';
const questions = [
  {
    question: 'What is Tekcify?',
    answer: 'Tekcify is a platform that automates team workflows using smart AI tools and real-time collaboration.'
  },
  {
    question: 'Is Tekcify free to use?',
    answer: 'We offer both a free tier and premium plans with advanced features.'
  },
  {
    question: 'Can I invite my entire team?',
    answer: 'Yes! Tekcify supports unlimited team members depending on your plan.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use enterprise-level encryption and comply with industry security standards.'
  }
];

export default function Question() {
    const [activeIndex, setActiveIndex] = useState(null);

   const toggleFAQ = index => {
    setActiveIndex(activeIndex === index ? null : index);
  };

    return (
    <section className={styles.faq}>
      <h2 className={styles.title}>Frequently Asked Questions</h2>
      <div className={styles.accordion}>
        {questions.map((item, index) => (
          <div
            key={index}
            className={`${styles.item} ${activeIndex === index ? styles.active : ''}`}
          >
            <button className={styles.question} onClick={() => toggleFAQ(index)}>
              {item.question}
            </button>
            {activeIndex === index && <div className={styles.answer}>{item.answer}</div>}
          </div>
        ))}
      </div>
      <div className={styles.questionsBox}>
  <h3 className={styles.questionsTitle}>Still have questions?</h3>
  <a href="/contact" className={styles.questionsBtn}>Get in Touch</a>
</div>

    </section>
  );
}
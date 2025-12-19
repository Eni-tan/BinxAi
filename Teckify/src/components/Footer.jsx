import React from 'react';
import styles from './Footer.module.css'; 
import { FaXTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa6';
import logo from '../assets/logo.png';

export default function Footer() {
    return (<div className={styles.Footer0}>
        <div className={styles.Footer1}>
            <div>
                <img src={logo} />
                <p>Empowering your digital experience with<br/>
                 AI-driven solutions.
                 Making technology<br/>
                more accessible, smarter, and user-friendly.</p>
            </div>
            <div className={styles.list}>
                <div>
                  <ul>
                    <h4>Products</h4>
                    <li>Binx</li>
                    <li>PDFX</li>
                    <li>Campux</li>
                  </ul>
                </div>
                <div>
                  <ul>
                    <h4>Resources</h4>
                    <li>Blog</li>
                    <li>Community</li>
                  </ul>
                </div>
                <div>
                  <ul>
                    <h4>Company</h4>
                    <li>About Us</li>
                    <li>Career</li>
                    <li>Contact</li>
                  </ul>
                </div>
                <div>
                     <div className={styles.subscribeContainer}>
                     <h3 className={styles.stayUpdatedTitle}>Stay Updated</h3>
                     <p className={styles.subscribeText}>Get the latest updates about our AI
                         products and exclusive early access to new features.</p>
                      <div className={styles.subscribeForm}>
                      <input type="email" placeholder="Enter your email" className={styles.emailInput} />
                     <button className={styles.subscribeButton}>Subscribe to Newsletter</button>
                </div>
        </div>


            </div>


            </div>

        </div>
        <div className={styles.Footer2}>
            <div className={styles.socialIcon}>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaXTwitter />
            </a>
            </div>
            <div className={styles.socialIcon}>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" >
            <FaLinkedinIn />
            </a>
            </div>
            <div className={styles.socialIcon}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" >
            <FaInstagram />
            </a>
            </div>
            <div className={styles.socialIcon} >
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube />
            </a>
            </div>
            <div className={styles.socialIcon}>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" >
            <FaTiktok />
            </a>
            </div>

        </div>
        <div className={styles.Footer3}>
            <div>
                <a href="http://">Privacy Policy</a>
                <a href="http://">Terms of Service</a>
            </div>
            <div>
                <p className={styles.copyright}>&copy; 2025 Tekcify. All rights reserved.</p>

            </div>


        </div>

    </div>)
}

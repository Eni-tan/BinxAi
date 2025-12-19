 import React from 'react';
import styles from './Navbar.module.css';
import logo from '../assets/logo.png';

export default function Navbar() {
  return (
    <div className={styles.Container}>
      <div  className={styles.Brand}>
       <img src={logo}/>
      </div>
      <div className={styles.Navlist}>
         <ul>
            <li><a href="http://"> Products</a></li>
            <li><a href="http://"> About</a></li>
            <li><a href="http://"> Privacy</a></li>
       </ul>

      </div>
      <button className={styles.Navbtn}>Get Started</button>

    </div>
  );
};


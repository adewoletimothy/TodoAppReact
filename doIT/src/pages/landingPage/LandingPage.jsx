import React from 'react';
import  styles from './landingPage.module.css';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/register');
  };

  return (
      <div className={styles.landingPage}>
        <h1>A little bit better, Today!</h1>
        <p>Only what gets written gets done. 
            The moment you write a goal, you tell your mind where to go.
            Vision lives in the mind; execution begins on paper
        </p>
        <button className={styles.button} onClick={ handleGetStarted }>Get Started</button>


        <div className={styles.footer}>
        <p>&copy; 2025 doIT</p>
        <div className={styles.socialLinks}>
            <a href='https://www.facebook.com' target='_blank' rel='noreferrer'>Facebook</a>
            <a href='https://www.twitter.com' target='_blank' rel='noreferrer'>Twitter</a>
            <a href='https://www.instagram.com' target='_blank' rel='noreferrer'>Instagram</a>
        </div>
        </div>

    </div>
  )
}

export default LandingPage
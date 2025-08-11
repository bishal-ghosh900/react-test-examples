import React from 'react'
import styles from './ErrorPage.module.css';
import { Link } from 'react-router';

export default function ErrorPage() {
  return (
    <div className={styles.errorPage}>
        <h1 className={styles.child}>404</h1>
        <p className={styles.child}>Oops! Page Not Found</p>
        <Link className={`${styles.navToHome} ${styles.child}`} to="/home">Home</Link>
    </div>
  )
}

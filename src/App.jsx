import React from 'react';
import { Link } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes.jsx';
import styles from './App.module.css';

/**
 * App
 * Top level shell: renders the site header/brand and the routed page content.
 * Keeping this component free of business logic follows the Single
 * Responsibility Principle — its only job is layout composition.
 */
function App() {
  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandMark}>CR</span>
            <span className={styles.brandText}>
              Contact Registry
              <span className={styles.brandSub}>Records management</span>
            </span>
          </Link>
        </div>
      </header>

      <main>
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;

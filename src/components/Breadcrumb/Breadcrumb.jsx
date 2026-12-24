import { Link } from 'react-router-dom';
import styles from './Breadcrumb.module.css';

export function Breadcrumb({ items = [], tone = 'light' }) {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`${styles.breadcrumb} ${tone === 'overlay' ? styles.overlay : styles.light}`}
      data-gsap="reveal"
    >
      <ol className={styles.list}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path || item.name} className={styles.item}>
              {isLast ? (
                <span aria-current="page" className={styles.current}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={styles.link}>
                  {item.name}
                </Link>
              )}
              {!isLast && (
                <span aria-hidden="true" className={styles.separator}>
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import styles from './HomeHeader.module.css';

const navItems = [
    { label: 'За ГЛАС МОГА', to: '/home#about' },
    { label: 'Как работи?', to: '/home#how-it-works' },
    { label: 'Възможности', to: '/home#how-it-works' },
    { label: 'Активности', to: '/home#activities' },
    { label: 'Подай сигнал', to: '/add-signal' },
    { label: 'Истории', to: '/home#stories' },
    { label: 'За кого е?', to: '/home#audience' },
    { label: 'Контакти', to: '/home#contacts' },
];

function HomeHeader() {
    const navigate = useNavigate();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.leftSection}>
                    <Link to="/home" className={styles.logo} aria-label="ГЛАС МОГА - начало">
                        <span className={styles.logoBadge}>ГЛАС</span>
                        <span className={styles.logoText}>МОГА</span>
                    </Link>

                    <nav className={styles.nav} aria-label="Основна навигация">
                        <ul className={styles.navList}>
                            {navItems.map((item) => (
                                <li key={item.label}>
                                    <Link to={item.to} className={styles.navLink}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.profileButton}
                        aria-label="Към моята история"
                        onClick={() => navigate('/my-history')}
                    >
                        <span className={styles.profileBadge} aria-hidden="true">М</span>
                    </button>

                    <Link to="/add-signal" className={styles.ctaButton}>
                        <span>Подай сигнал</span>
                        <span className={styles.ctaIcon} aria-hidden="true">
                            <img src="/arrow.svg" alt="" />
                        </span>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default HomeHeader;
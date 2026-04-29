import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const navLinks = [
    { label: 'За ГЛАС МОГА', to: '/home#about' },
    { label: 'Как работи?', to: '/home#how-it-works' },
    { label: 'Възможности', to: '/home#how-it-works' },
    { label: 'Активности', to: '/home#activities' },
    { label: 'Подай сигнал', to: '/add-signal' },
    { label: 'История', to: '/home#stories' },
    { label: 'За кого е?', to: '/home#audience' },
    { label: 'Включи се', to: '/home#join' },
];

const socialLinks = [
    { label: 'Facebook', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'LinkedIn', href: '#' },
];

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.leftCol}>
                    <Link to="/home" className={styles.logo} aria-label="ГЛАС МОГА - начало">
                        <span className={styles.logoBadge}>ГЛАС</span>
                        <span className={styles.logoText}>МОГА</span>
                    </Link>
                    <p className={styles.slogan}>Гласът ти има значение.</p>
                </div>
                
                <div className={styles.midCol}>
                    <ul className={styles.navRow}>
                        {navLinks.map((item) => (
                            <li key={item.label}>
                                <Link to={item.to} className={styles.navLink}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <ul className={styles.socialRow}>
                        {socialLinks.map((item) => (
                            <li key={item.label}>
                                <a href={item.href} className={styles.socialLink}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className={styles.rightCol}>
                    <p className={styles.copyright}>
                        © 2026 ГЛАС МОГА ТУК И СЕГА. Всички<br />права запазени.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

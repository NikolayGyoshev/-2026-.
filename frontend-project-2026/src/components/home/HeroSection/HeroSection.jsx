import { Link } from 'react-router-dom';
import styles from './HeroSection.module.css';




function HeroSection() {
    return (
        <section className={`container ${styles.heroWrapper}`}>
            <div className={styles.heroTopRow}>
                <div className={styles.mainCol}>
                    <div className={styles.introCard}>
                        <p className={styles.badge}>Платформа за гражданско участие</p>
                        <h1 className={styles.title}>
                            Твоят глас<br />има значение.
                        </h1>
                        <p className={styles.description}>
                            Платформа за млади хора, които искат да разбират, да изразяват мнение и да действат.
                        </p>
                    </div>
                    
                    <div className={styles.statsRow}>
                        <div className={styles.statCard}>
                            <span className={styles.statNumber}>100+</span>
                            <span className={styles.statLabel}>участници</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statNumber}>30+</span>
                            <span className={styles.statLabel}>инициативи</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statNumber}>20</span>
                            <span className={styles.statLabel}>решени сигнала</span>
                        </div>
                    </div>
                </div>

                <div className={styles.imageCol}>
                    <img src="/hero-image.svg" alt="Участници в платформата" className={styles.heroImage} />
                </div>
            </div>

            <div className={styles.bottomBar}>
               <span className={styles.bottomText}>Готов ли си да направиш разлика?</span>
               <div className={styles.bottomActions}>
                   <Link to="/add-signal" className={styles.bottomBtn}>
                       <span className={styles.bottomBtnLabel}>Подай сигнал</span>
                       <div className={styles.bottomBtnArrow}>
                           <img src="/arrow.svg" alt="" />
                       </div>
                   </Link>
                   <a href="#how-it-works" className={styles.bottomBtnSecondary}>
                       <span className={styles.bottomBtnSecondaryLabel}>Виж как работи</span>
                   </a>
               </div>
            </div>
        </section>
    );
}

export default HeroSection;

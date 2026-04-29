import styles from './AboutSection.module.css';

function AboutSection() {
    return (
        <section id="about" className={`container ${styles.section}`}>
            <div className={styles.aboutBlock}>
                <div className={styles.container}>
                    <div className={styles.leftCol}>
                        <div className={styles.headerGroup}>
                            <p className={`section-tagline ${styles.taglineColor}`}>За платформата</p>
                            <h2 className={`section-title ${styles.titleColor}`}>Какво е <span className={styles.brandText}>Глас Мога</span>?</h2>
                        </div>
                        <p className={styles.description}>
                            <span className={styles.brandText}>Глас Мога</span> е дигитална платформа, която дава възможност на младите хора да участват активно в обществения живот. Тук можеш да изразяваш мнение, да подкрепяш каузи и да предприемаш реални действия.
                        </p>
                    </div>

                    <div className={styles.rightCol}>
                        <div className={styles.rightItem}>
                            <div className={styles.rightItemCircle}>
                                <img src="/about-icon-1.png" alt="Иконка" className={styles.rightItemIcon} />
                            </div>
                            <p className={styles.rightItemText}>Обсъждаш важни теми</p>
                        </div>
                        <div className={styles.rightItem}>
                            <div className={styles.rightItemCircle}>
                                <img src="/about-icon-2.png" alt="Иконка" className={styles.rightItemIcon} />
                            </div>
                            <p className={styles.rightItemText}>Участваш в инициативи</p>
                        </div>
                        <div className={styles.rightItem}>
                            <div className={styles.rightItemCircle}>
                                <img src="/about-icon-3.png" alt="Иконка" className={styles.rightItemIcon} />
                            </div>
                            <p className={styles.rightItemText}>Действаш по реални проблеми</p>
                        </div>
                    </div>
                </div>

                <div className={styles.centerVisual}>
                    <img src="/about-section-middle.png" alt="Илюстрация" className={styles.centerVisualImage} />
                </div>
            </div>
        </section>
    );
}

export default AboutSection;

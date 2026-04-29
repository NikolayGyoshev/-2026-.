import styles from './StoriesSection.module.css';



function StoriesSection() {
    return (
        <section id="stories" className={`container ${styles.section}`}>
            <div className={styles.header}>
                <p className={styles.tagline}>Реални резултати</p>
                <h2 className={styles.title}>Истории и резултати</h2>
            </div>
            
            <div className={styles.contentWrap}>
                <div className={styles.storiesRow}>
                    <div className={styles.storyCard}>
                        <div className={styles.storyIcon}>🌳</div>
                        <div className={styles.storyContent}>
                            <h4 className={styles.storyTitle}>Почистване с 50+ доброволци</h4>
                            <p className={styles.storyDesc}>Организирахме акция по почистване на парк и събрахме над 50 доброволци от квартала. Резултатът — чиста и зелена среда за всички.</p>
                        </div>
                    </div>
                    <div className={styles.storyCard}>
                        <div className={styles.storyIcon}>🛝</div>
                        <div className={styles.storyContent}>
                            <h4 className={styles.storyTitle}>Ремонт на детска площадка</h4>
                            <p className={styles.storyDesc}>Подаден сигнал доведе до официален отговор от общината и ремонт на детска площадка в рамките на 3 седмици.</p>
                        </div>
                    </div>
                </div>
                
                <div className={styles.statsRow}>
                    <div className={`${styles.statCard} ${styles.statCardSmall}`}>
                        <p className={styles.statNumber}>100+</p>
                        <p className={styles.statLabel}>Участници в платформата</p>
                    </div>
                    <div className={`${styles.statCard} ${styles.statCardLarge}`}>
                        <div className={styles.statImageWrapper}>
                            <img src="/initiatives.svg" alt="Реализирани инициативи" className={styles.statImage} />
                        </div>
                        <p className={styles.statNumber}>30+</p>
                        <p className={styles.statLabel}>Реализирани инициативи</p>
                    </div>
                    <div className={`${styles.statCard} ${styles.statCardSmall}`}>
                        <div className={styles.statImageWrapper}>
                            <img src="/solved-signals.svg" alt="Решени сигнала" className={styles.statImage} />
                        </div>
                        <p className={styles.statNumber}>20</p>
                        <p className={styles.statLabel}>Решени сигнала</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default StoriesSection;

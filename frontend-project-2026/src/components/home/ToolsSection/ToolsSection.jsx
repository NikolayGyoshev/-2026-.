import styles from './ToolsSection.module.css';

function ToolsSection() {
    return (
        <section id="how-it-works" className={`container ${styles.section}`}>
            <div className={styles.headerGroup}>
                <p className={`section-tagline ${styles.taglineColor}`}>Инструменти</p>
                <h2 className={`section-title ${styles.titleColor}`}>Какво можеш да правиш тук?</h2>
            </div>
            
            <div className={styles.gridContainer}>
                <div className={styles.leftCol}>
                    <img src="/tools-left-icon.png" alt="Иконка" className={styles.leftColIcon} />
                    <p className={styles.leftColTitle}>Подай сигнал</p>
                    <p className={styles.leftColDesc}>Забеляза проблем около теб? Сигнализирай и помогни да бъде решен. Твоят сигнал може да направи реална разлика в общността.</p>
                    <div className={styles.leftColFigure}>
                        <img src="/tools-figure.jpg" alt="Сигнал" className={styles.leftColFigureImage} />
                    </div>
                </div>

                <div className={styles.rightGrid}>
                    <div className={styles.card}>
                        <div className={styles.iconWrapper}>
                            <img src="/comment.svg" alt="Дискусии" className={styles.icon} />
                        </div>
                        <h3 className={styles.cardTitle}>Дискусии</h3>
                        <p className={styles.cardDesc}>
                            Изразявай мнение и обменяй идеи с млади хора от цялата страна.
                        </p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.iconWrapper}>
                            <img src="/33.png" alt="Предложение" className={styles.icon} />
                        </div>
                        <h3 className={styles.cardTitle}>Предложение</h3>
                        <p className={styles.cardDesc}>
                            Участвай в анкети по важни теми и виж какво мислят другите.
                        </p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.iconWrapper}>
                            <img src="/Rocket.png" alt="Инициативи" className={styles.icon} />
                        </div>
                        <h3 className={styles.cardTitle}>Инициативи</h3>
                        <p className={styles.cardDesc}>
                            Включвай се в кампании, събития и каузи, организирани от общността.
                        </p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.iconWrapper}>
                            <img src="/fi-rr-user-add.png" alt="Доброволчество" className={styles.icon} />
                        </div>
                        <h3 className={styles.cardTitle}>Доброволчество</h3>
                        <p className={styles.cardDesc}>
                            Помагай в реални каузи и стани част от мрежата на промяната.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ToolsSection;

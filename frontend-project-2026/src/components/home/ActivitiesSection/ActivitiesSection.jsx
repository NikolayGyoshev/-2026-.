import { Link } from 'react-router-dom';
import styles from './ActivitiesSection.module.css';

const activities = [
    {
        id: 2,
        type: 'Дискусия',
        comments: 40,
        title: 'Повече зелени площи в града',
        shortDescription: 'Обсъждане на идеи за по-зелена и устойчива градска среда.',
        image: '/744d2ebad9e58f57371dbe050876fab0a060c594.jpg',
        featured: true,
    },
    {
        id: 3,
        type: 'Дискусия',
        comments: 40,
        title: 'Кампания за безопасни улици',
        shortDescription: 'Инициатива за подобряване на безопасността в града.',
        image: '/d2f97866a49df048fed622a022a938726c86ea69.jpg',
        featured: false,
    },
    {
        id: 1,
        type: 'Дискусия',
        comments: 40,
        title: 'Почистване на парк в квартала',
        shortDescription: 'Млади доброволци се събраха за почистване на зелените площи.',
        image: '/d5f901647a248360ca2326b0beb04c448f6b1bc6.jpg',
        featured: false,
    },
    {
        id: 4,
        type: 'Дискусия',
        comments: 40,
        title: 'Засаждане на дървета в парка',
        shortDescription: 'Засаждаме нови дървета за по-зелен и чист квартал.',
        image: '/6b12b4538368288ecc0244e552a462b39e0a405f.jpg',
        featured: false,
    },
];

function ActivitiesSection() {
    return (
        <section id="activities" className={`container ${styles.section}`}>
            <div className={styles.header}>
                <p className={`section-tagline ${styles.tagline}`}>Общността в действие</p>
                <h2 className={styles.title}>Активности</h2>
            </div>

            <div className={styles.grid}>
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        className={`${styles.card} ${activity.featured ? styles.cardFeatured : ''}`}
                    >
                        <div className={styles.cardTop}>
                            <div className={styles.badges}>
                                <span className={`${styles.typeBadge} ${activity.featured ? styles.typeBadgeFeatured : ''}`}>
                                    <img src="/comment.svg" alt="" className={styles.typeIcon} />
                                    {activity.type}
                                </span>
                                <span className={`${styles.commentsBadge} ${activity.featured ? styles.commentsBadgeFeatured : ''}`}>
                                    {activity.comments} мнения
                                </span>
                            </div>
                            <h3 className={`${styles.cardTitle} ${activity.featured ? styles.cardTitleFeatured : ''}`}>
                                {activity.title}
                            </h3>
                            <p className={`${styles.cardDesc} ${activity.featured ? styles.cardDescFeatured : ''}`}>
                                {activity.shortDescription}
                            </p>
                        </div>

                        <div className={styles.cardImageWrapper}>
                            <img src={activity.image} alt={activity.title} className={styles.cardImage} />
                            <Link
                                to={`/activities/${activity.id}`}
                                className={`${styles.cardBtn} ${activity.featured ? styles.cardBtnFeatured : ''}`}
                            >
                                <span>Виж повече</span>
                                <span className={`${styles.cardBtnArrow} ${activity.featured ? styles.cardBtnArrowFeatured : ''}`}>
                                    <img src="/arrow.svg" alt="" />
                                </span>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ActivitiesSection;

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ActivityHeader from '../../components/layout/ActivityHeader/ActivityHeader';
import Breadcrumbs from '../../ui/Breadcrumbs/Breadcrumbs';
import NewsletterSection from '../../components/home/NewsletterSection/NewsletterSection';
import Footer from '../../components/layout/Footer/Footer';
import {
    addActivityComment,
    donateToActivity,
    getActivities,
    getActivityById,
    participateInActivity,
    removeUpvoteActivityComment,
    upvoteActivityComment,
} from '../../api/activitiesApi';
import styles from './ActivityDetailsPage.module.css';

const activityCardImages = {
    1: '/d5f901647a248360ca2326b0beb04c448f6b1bc6.jpg',
    2: '/744d2ebad9e58f57371dbe050876fab0a060c594.jpg',
    3: '/d2f97866a49df048fed622a022a938726c86ea69.jpg',
    4: '/6b12b4538368288ecc0244e552a462b39e0a405f.jpg',
};

function ActivityDetailsPage() {
    const { id } = useParams();
    const activityId = Number(id);
    const [activity, setActivity] = useState(null);
    const [relatedActivities, setRelatedActivities] = useState([]);
    const [heroImage, setHeroImage] = useState('/activity-test.svg');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [commentName, setCommentName] = useState('');
    const [commentText, setCommentText] = useState('');
    const [commentBusy, setCommentBusy] = useState(false);
    const [commentError, setCommentError] = useState('');
    const [activeReplyTo, setActiveReplyTo] = useState(null);
    const [replyName, setReplyName] = useState('');
    const [replyText, setReplyText] = useState('');
    const [replyBusy, setReplyBusy] = useState(false);
    const [likeBusyById, setLikeBusyById] = useState({});
    const [likedCommentIds, setLikedCommentIds] = useState([]);
    const [selectedDonation, setSelectedDonation] = useState(10);
    const [donationEmail, setDonationEmail] = useState('');
    const [donationBusy, setDonationBusy] = useState(false);
    const [donationMessage, setDonationMessage] = useState('');
    const [showDonationSuccess, setShowDonationSuccess] = useState(false);
    const [showVolunteerModal, setShowVolunteerModal] = useState(false);
    const [volunteerName, setVolunteerName] = useState('');
    const [volunteerEmail, setVolunteerEmail] = useState('');
    const [volunteerPhone, setVolunteerPhone] = useState('');
    const [volunteerBusy, setVolunteerBusy] = useState(false);
    const [volunteerError, setVolunteerError] = useState('');

    useEffect(() => {
        let isDisposed = false;

        async function loadActivity() {
            if (Number.isNaN(activityId)) {
                setError('Невалиден идентификатор на активност.');
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');

            try {
                const [activityData, allActivities] = await Promise.all([
                    getActivityById(activityId),
                    getActivities(),
                ]);

                if (isDisposed) {
                    return;
                }

                setActivity(activityData);
                setHeroImage(
                    activityCardImages[activityData.id]
                    || activityData.cardImage
                    || activityData.heroImage
                    || '/activity-test.svg',
                );
                setRelatedActivities(
                    allActivities
                        .filter((item) => item.id !== activityData.id)
                        .slice(0, 3),
                );
            } catch {
                if (!isDisposed) {
                    setError('Възникна грешка при зареждането на активността.');
                }
            } finally {
                if (!isDisposed) {
                    setLoading(false);
                }
            }
        }

        loadActivity();

        return () => {
            isDisposed = true;
        };
    }, [activityId]);

    const formattedDate = useMemo(() => {
        if (!activity?.date) {
            return '';
        }

        return new Date(activity.date).toLocaleDateString('bg-BG', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    }, [activity]);

    const participantsCount = activity?.participantsCount || 0;
    const maxParticipants = activity?.maxParticipants || 0;
    const participationPercent = maxParticipants
        ? Math.min(100, Math.round((participantsCount / maxParticipants) * 100))
        : 0;
    const remainingSpots = Math.max(0, maxParticipants - participantsCount);

    const comments = activity?.comments || [];
    const rootComments = comments.filter((comment) => !comment.replyToCommentId);

    function repliesFor(commentId) {
        return comments.filter((comment) => comment.replyToCommentId === commentId);
    }

    function formatRelativeTime(isoDate) {
        if (!isoDate) {
            return 'преди малко';
        }

        const diffMs = Date.now() - new Date(isoDate).getTime();
        const diffMinutes = Math.max(1, Math.floor(diffMs / 60000));

        if (diffMinutes < 60) {
            return `преди ${diffMinutes} мин`;
        }

        const diffHours = Math.floor(diffMinutes / 60);
        if (diffHours < 24) {
            return `преди ${diffHours} часа`;
        }

        const diffDays = Math.floor(diffHours / 24);
        return `преди ${diffDays} дни`;
    }

    function getLocalLikesKey() {
        return `activity-liked-comments-${activityId}`;
    }

    useEffect(() => {
        if (Number.isNaN(activityId)) {
            return;
        }

        try {
            const stored = window.localStorage.getItem(getLocalLikesKey());
            setLikedCommentIds(stored ? JSON.parse(stored) : []);
        } catch {
            setLikedCommentIds([]);
        }
    }, [activityId]);

    function persistLikedIds(nextIds) {
        setLikedCommentIds(nextIds);
        try {
            window.localStorage.setItem(getLocalLikesKey(), JSON.stringify(nextIds));
        } catch {
            // ignore localStorage write issues
        }
    }

    async function refreshActivity() {
        const activityData = await getActivityById(activityId);
        setActivity(activityData);
    }

    async function handleCommentSubmit(event) {
        event.preventDefault();
        setCommentError('');

        if (!commentName.trim() || !commentText.trim()) {
            setCommentError('Попълни име и коментар.');
            return;
        }

        setCommentBusy(true);
        try {
            await addActivityComment(activityId, {
                name: commentName.trim(),
                opinion: commentText.trim(),
            });

            setCommentText('');
            await refreshActivity();
        } catch {
            setCommentError('Коментарът не беше публикуван. Опитай отново.');
        } finally {
            setCommentBusy(false);
        }
    }

    async function handleReplySubmit(event, parentCommentId) {
        event.preventDefault();
        setCommentError('');

        if (!replyName.trim() || !replyText.trim()) {
            setCommentError('Попълни име и текст на отговора.');
            return;
        }

        setReplyBusy(true);
        try {
            await addActivityComment(activityId, {
                name: replyName.trim(),
                opinion: replyText.trim(),
                replyToCommentId: parentCommentId,
            });

            setReplyText('');
            setActiveReplyTo(null);
            await refreshActivity();
        } catch {
            setCommentError('Отговорът не беше публикуван. Опитай отново.');
        } finally {
            setReplyBusy(false);
        }
    }

    async function handleLike(commentId) {
        if (likeBusyById[commentId]) {
            return;
        }

        const isLiked = likedCommentIds.includes(commentId);
        setLikeBusyById((prev) => ({ ...prev, [commentId]: true }));

        try {
            if (isLiked) {
                await removeUpvoteActivityComment(activityId, commentId);
                persistLikedIds(likedCommentIds.filter((idValue) => idValue !== commentId));
            } else {
                await upvoteActivityComment(activityId, commentId);
                persistLikedIds([...likedCommentIds, commentId]);
            }

            await refreshActivity();
        } catch {
            setCommentError('Неуспешно харесване. Опитай отново.');
        } finally {
            setLikeBusyById((prev) => ({ ...prev, [commentId]: false }));
        }
    }

    async function handleDonate() {
        setDonationMessage('');

        if (!donationEmail.trim()) {
            setDonationMessage('Въведи имейл, за да отразим дарението в твоята история.');
            return;
        }

        setDonationBusy(true);

        try {
            await donateToActivity(activityId, {
                amount: selectedDonation,
                email: donationEmail.trim().toLowerCase(),
            });
            setShowDonationSuccess(true);
            await refreshActivity();
        } catch {
            setDonationMessage('Дарението не беше завършено. Опитай отново.');
        } finally {
            setDonationBusy(false);
        }
    }

    async function handleVolunteerSubmit(event) {
        event.preventDefault();
        setVolunteerError('');

        if (!volunteerName.trim() || !volunteerEmail.trim() || !volunteerPhone.trim()) {
            setVolunteerError('Попълни всички полета.');
            return;
        }

        setVolunteerBusy(true);
        try {
            await participateInActivity(activityId, {
                fullName: volunteerName.trim(),
                email: volunteerEmail.trim(),
                phone: volunteerPhone.trim(),
            });

            setShowVolunteerModal(false);
            setVolunteerName('');
            setVolunteerEmail('');
            setVolunteerPhone('');
            await refreshActivity();
        } catch {
            setVolunteerError('Регистрацията не беше изпратена. Провери данните и опитай отново.');
        } finally {
            setVolunteerBusy(false);
        }
    }

    if (loading) {
        return (
            <div className={styles.pageWrapper}>
                <ActivityHeader />
                <main className={styles.mainContent}>
                    <p className={styles.loadingState}>Зареждане на активността...</p>
                </main>
            </div>
        );
    }

    if (error || !activity) {
        return (
            <div className={styles.pageWrapper}>
                <ActivityHeader />
                <main className={styles.mainContent}>
                    <p className={styles.errorState}>{error || 'Активността не е намерена.'}</p>
                </main>
            </div>
        );
    }

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.heroBackground}></div>
            
            <ActivityHeader />
            
            <main className={styles.mainContent}>
                <Breadcrumbs activityTitle={activity.title} />

                <div className={styles.headerLayout}>
                    <div className={styles.headerLeft}>
                        <h1 className={styles.title}>{activity.title}</h1>
                        <p className={styles.description}>
                            {activity.shortDescription}
                        </p>
                    </div>

                    <div className={styles.headerRight}>
                        <div className={styles.badgesRow}>
                            <span className={`${styles.badge} ${styles.badgeStatus}`}>● {activity.status}</span>
                            <span className={`${styles.badge} ${styles.badgeType}`}>✓ {activity.type}</span>
                            <span className={`${styles.badge} ${styles.badgeSubcategory}`}>▿ {activity.subcategory}</span>
                            <span className={`${styles.badge} ${styles.badgeParticipants}`}>
                                {participantsCount} участника
                            </span>
                        </div>
                        <span className={styles.commentsBadgeTop}>◌ {activity.commentsCount} коментара</span>
                    </div>
                </div>

                <div className={styles.ctaBar}>
                    <button type="button" className={styles.btnPrimary} onClick={() => setShowVolunteerModal(true)}>
                        Включи се
                        <span className={styles.btnIconWrapper}>
                            <img src="/arrow.svg" alt="" className={styles.btnIcon} />
                        </span>
                    </button>
                    <button type="button" className={styles.btnOutline} onClick={() => document.getElementById('donation-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
                        Направи дарение
                    </button>
                    <button type="button" className={styles.btnLink} onClick={() => document.getElementById('discussion-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                        Виж дискусията
                    </button>
                </div>

                <div className={styles.heroImageContainer}>
                    <div className={styles.heroImagePlaceholder}>
                        <img
                            src={heroImage}
                            alt={activity.title}
                            className={styles.heroImage}
                            onError={() => setHeroImage('/activity-test.svg')}
                        />
                    </div>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.mainColumn}>
                        <div className={styles.contentCard}>
                            <div className={styles.placeholderBlock}>
                                <h2 className={styles.contentTitle}>За активността</h2>
                                {activity.longDescription?.map((paragraph, index) => (
                                    <p key={`desc-${index}`} className={styles.contentParagraph}>
                                        {paragraph}
                                    </p>
                                ))}

                                {activity.highlights?.length > 0 && (
                                    <ul className={styles.highlightList}>
                                        {activity.highlights.map((highlight) => (
                                            <li key={highlight} className={styles.highlightItem}>{highlight}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <hr className={styles.divider} />
                            
                            <div id="discussion-section" className={styles.placeholderBlock}>
                                <div className={styles.discussionHeader}>
                                    <h3 className={styles.discussionTitle}>Дискусия</h3>
                                    <span className={styles.commentsCount}>{activity.commentsCount} коментара</span>
                                </div>

                                <form className={styles.commentForm} onSubmit={handleCommentSubmit}>
                                    <div className={styles.commentFormRow}>
                                        <input
                                            type="text"
                                            className={styles.commentInput}
                                            placeholder="Твоето име"
                                            value={commentName}
                                            onChange={(event) => setCommentName(event.target.value)}
                                        />
                                        <button
                                            type="submit"
                                            className={styles.commentSubmitBtn}
                                            disabled={commentBusy}
                                        >
                                            {commentBusy ? 'Публикуване...' : 'Публикувай'}
                                        </button>
                                    </div>
                                    <textarea
                                        className={styles.commentTextarea}
                                        placeholder="Напиши коментар..."
                                        value={commentText}
                                        onChange={(event) => setCommentText(event.target.value)}
                                    />
                                    {commentError ? <p className={styles.commentError}>{commentError}</p> : null}
                                </form>

                                {rootComments.length ? (
                                    <div className={styles.commentsList}>
                                        {rootComments.map((comment) => {
                                            const replies = repliesFor(comment.id);
                                            const commentIsLiked = likedCommentIds.includes(comment.id);
                                            const showReplyForm = activeReplyTo === comment.id;

                                            return (
                                                <article key={comment.id} className={styles.commentItem}>
                                                    <div className={styles.commentHead}>
                                                        <strong>{comment.author}</strong>
                                                        {comment.role === 'Организатор' ? (
                                                            <span className={styles.organizerBadge}>Организатор</span>
                                                        ) : (
                                                            <span>{comment.role}</span>
                                                        )}
                                                        <span className={styles.commentTime}>{formatRelativeTime(comment.createdAt)}</span>
                                                    </div>
                                                    <p>{comment.text}</p>

                                                    <div className={styles.commentActions}>
                                                        <button
                                                            type="button"
                                                            className={`${styles.commentActionBtn} ${commentIsLiked ? styles.commentActionLiked : ''}`}
                                                            onClick={() => handleLike(comment.id)}
                                                            disabled={!!likeBusyById[comment.id]}
                                                        >
                                                            👍 {comment.upvotes || 0}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className={styles.commentActionBtn}
                                                            onClick={() => {
                                                                setActiveReplyTo(showReplyForm ? null : comment.id);
                                                                setReplyName('');
                                                                setReplyText('');
                                                            }}
                                                        >
                                                            Отговори
                                                        </button>
                                                    </div>

                                                    {showReplyForm ? (
                                                        <form
                                                            className={styles.replyForm}
                                                            onSubmit={(event) => handleReplySubmit(event, comment.id)}
                                                        >
                                                            <input
                                                                type="text"
                                                                className={styles.commentInput}
                                                                placeholder="Твоето име"
                                                                value={replyName}
                                                                onChange={(event) => setReplyName(event.target.value)}
                                                            />
                                                            <textarea
                                                                className={styles.commentTextarea}
                                                                placeholder="Напиши отговор..."
                                                                value={replyText}
                                                                onChange={(event) => setReplyText(event.target.value)}
                                                            />
                                                            <div className={styles.replyActions}>
                                                                <button
                                                                    type="button"
                                                                    className={styles.replyCancelBtn}
                                                                    onClick={() => setActiveReplyTo(null)}
                                                                >
                                                                    Откажи
                                                                </button>
                                                                <button
                                                                    type="submit"
                                                                    className={styles.commentSubmitBtn}
                                                                    disabled={replyBusy}
                                                                >
                                                                    {replyBusy ? 'Изпращане...' : 'Изпрати'}
                                                                </button>
                                                            </div>
                                                        </form>
                                                    ) : null}

                                                    {replies.length ? (
                                                        <div className={styles.repliesList}>
                                                            {replies.map((reply) => {
                                                                const replyIsLiked = likedCommentIds.includes(reply.id);
                                                                return (
                                                                    <article key={reply.id} className={styles.replyItem}>
                                                                        <div className={styles.commentHead}>
                                                                            <strong>{reply.author}</strong>
                                                                            {reply.role === 'Организатор' ? (
                                                                                <span className={styles.organizerBadge}>Организатор</span>
                                                                            ) : (
                                                                                <span>{reply.role}</span>
                                                                            )}
                                                                            <span className={styles.commentTime}>{formatRelativeTime(reply.createdAt)}</span>
                                                                        </div>
                                                                        <p>{reply.text}</p>
                                                                        <div className={styles.commentActions}>
                                                                            <button
                                                                                type="button"
                                                                                className={`${styles.commentActionBtn} ${replyIsLiked ? styles.commentActionLiked : ''}`}
                                                                                onClick={() => handleLike(reply.id)}
                                                                                disabled={!!likeBusyById[reply.id]}
                                                                            >
                                                                                👍 {reply.upvotes || 0}
                                                                            </button>
                                                                        </div>
                                                                    </article>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : null}
                                                </article>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className={styles.placeholderText}>Все още няма коментари за тази активност.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <aside className={styles.sidebarColumn}>
                        <section className={styles.detailsCard}>
                            <h3 className={styles.detailsTitle}>Детайли за активността</h3>

                            <div className={styles.detailRow}>
                                <div className={styles.detailIcon}>◷</div>
                                <div className={styles.detailBody}>
                                    <p className={styles.detailLabel}>Дата</p>
                                    <p className={styles.detailValue}>{formattedDate}</p>
                                </div>
                            </div>

                            <div className={styles.detailRow}>
                                <div className={styles.detailIcon}>◌</div>
                                <div className={styles.detailBody}>
                                    <p className={styles.detailLabel}>Час</p>
                                    <p className={styles.detailValue}>{activity.startTime} - {activity.endTime} ч.</p>
                                </div>
                            </div>

                            <div className={styles.detailRow}>
                                <div className={styles.detailIcon}>⌖</div>
                                <div className={styles.detailBody}>
                                    <p className={styles.detailLabel}>Място</p>
                                    <p className={styles.detailValue}>{activity.location?.fullAddress}</p>
                                </div>
                            </div>

                            <div className={styles.detailRow}>
                                <div className={styles.detailIcon}>✣</div>
                                <div className={styles.detailBody}>
                                    <p className={styles.detailLabel}>Организатор</p>
                                    <p className={styles.detailValue}>{activity.organizer?.name} + {activity.organizer?.partner}</p>
                                </div>
                            </div>

                            <div className={styles.detailRow}>
                                <div className={styles.detailIcon}>◒</div>
                                <div className={styles.detailBody}>
                                    <p className={styles.detailLabel}>Категория</p>
                                    <p className={styles.detailValue}>{activity.category} · {activity.subcategory}</p>
                                </div>
                            </div>

                            <div className={styles.participantsBlock}>
                                <div className={styles.participantsHead}>
                                    <span>Участие</span>
                                    <strong>{participationPercent}%</strong>
                                </div>
                                <p className={styles.participantsText}>{participantsCount} от {maxParticipants} места заети</p>
                                <div className={styles.progressTrack}>
                                    <span className={styles.progressFill} style={{ width: `${participationPercent}%` }}></span>
                                </div>
                            </div>
                        </section>

                        <section className={styles.volunteerCard}>
                            <p className={styles.sidebarEyebrow}>Стани доброволец</p>
                            <h3 className={styles.volunteerTitle}>Стани <span>доброволец</span> - включи се сега!</h3>
                            <p className={styles.volunteerText}>
                                Регистрирай се за участие в акцията. Нужни са само желание и 4 часа от времето ти.
                            </p>
                            <button type="button" className={styles.volunteerBtn} onClick={() => setShowVolunteerModal(true)}>
                                <span>Включи се</span>
                                <span className={styles.volunteerBtnIcon}>♡</span>
                            </button>
                            <p className={styles.volunteerMeta}>{remainingSpots} места оставащи · безплатно</p>
                        </section>

                        <section id="donation-section" className={styles.donationCard}>
                            <p className={styles.sidebarEyebrow}>Подкрепи каузата</p>
                            <h3 className={styles.donationTitle}>Направи дарение</h3>
                            <p className={styles.donationText}>
                                Всяко дарение помага за закупуване на материали, инструменти и засаждане на нови дръвчета.
                            </p>
                            <div className={styles.donationGrid}>
                                {[5, 10, 20, 50, 100, 200].map((amount) => (
                                    <button
                                        key={amount}
                                        type="button"
                                        className={`${styles.donationAmountBtn} ${selectedDonation === amount ? styles.donationAmountBtnActive : ''}`}
                                        onClick={() => setSelectedDonation(amount)}
                                    >
                                        {amount} EUR
                                    </button>
                                ))}
                            </div>
                            <input
                                type="email"
                                className={styles.donationInput}
                                placeholder="Имейл за история на даренията"
                                value={donationEmail}
                                onChange={(event) => setDonationEmail(event.target.value)}
                            />
                            <button
                                type="button"
                                className={styles.donateNowBtn}
                                onClick={handleDonate}
                                disabled={donationBusy}
                            >
                                <span>{donationBusy ? 'Изпращане...' : 'Дари сега'}</span>
                                <span className={styles.donateNowIcon}>♡</span>
                            </button>
                            {donationMessage ? <p className={styles.donationMessage}>{donationMessage}</p> : null}
                        </section>
                    </aside>
                </div>

                <section className={styles.moreActivities}>
                    <h2 className={styles.moreTitle}>Още активности</h2>
                    <div className={styles.moreActivitiesList}>
                        {relatedActivities.map((item) => (
                            <Link key={item.id} to={`/activities/${item.id}`} className={styles.moreActivityItem}>
                                <div className={styles.moreActivityTags}>
                                    <span className={styles.moreTag}>{item.type}</span>
                                    <span className={styles.moreTag}>{item.commentsCount || 0} мнения</span>
                                </div>

                                <div className={styles.moreActivityBody}>
                                    <h3>{item.title}</h3>
                                    <p>{item.shortDescription}</p>
                                </div>

                                <div className={styles.moreActivityImageWrap}>
                                    <img
                                        src={activityCardImages[item.id] || item.cardImage || item.heroImage || '/activity-test.svg'}
                                        alt={item.title}
                                        className={styles.moreActivityImage}
                                        style={{ objectPosition: ({ 1: 'center 15%', 2: 'center 20%', 3: 'center 18%', 4: 'center 22%' })[item.id] || 'center 20%' }}
                                    />
                                </div>

                                <div className={styles.moreActivityCta}>
                                    <span>Виж повече</span>
                                    <span className={styles.moreActivityCtaIcon} aria-hidden="true">→</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
            
            <NewsletterSection />
            <Footer />

            {showDonationSuccess ? (
                <div className={styles.donationSuccessOverlay}>
                    <section className={styles.donationSuccessCard}>
                        <p className={styles.donationSuccessTag}>ВАШЕТО ДАРЕНИЕ Е ОТРАЗЕНО УСПЕШНО</p>
                        <h2 className={styles.donationSuccessTitle}>Благодарим ВИ!</h2>
                        <button
                            type="button"
                            className={styles.donationSuccessButton}
                            onClick={() => setShowDonationSuccess(false)}
                        >
                            Чудесно!
                        </button>
                    </section>
                </div>
            ) : null}

            {showVolunteerModal ? (
                <div className={styles.volunteerOverlay}>
                    <section className={styles.volunteerModal}>
                        <div className={styles.volunteerModalMedia}>
                            <img src={heroImage} alt={activity.title} className={styles.volunteerModalImage} />
                            <div className={styles.volunteerModalTextBlock}>
                                <h2 className={styles.volunteerModalTitle}>Включи се и ти!</h2>
                                <p className={styles.volunteerModalText}>
                                    Стани част от ГЛАС МОГА ТУК И СЕГА и вземи активно участие в тази активност.
                                </p>
                            </div>
                        </div>

                        <form className={styles.volunteerForm} onSubmit={handleVolunteerSubmit}>
                            <label className={styles.volunteerField}>
                                <span className={styles.volunteerLabel}>Твоето име <strong>*</strong></span>
                                <input
                                    type="text"
                                    className={styles.volunteerInput}
                                    placeholder="Иван Иванов"
                                    value={volunteerName}
                                    onChange={(event) => setVolunteerName(event.target.value)}
                                />
                            </label>

                            <label className={styles.volunteerField}>
                                <span className={styles.volunteerLabel}>Имейл адрес <strong>*</strong></span>
                                <input
                                    type="email"
                                    className={styles.volunteerInput}
                                    placeholder="example@mail.com"
                                    value={volunteerEmail}
                                    onChange={(event) => setVolunteerEmail(event.target.value)}
                                />
                            </label>

                            <label className={styles.volunteerField}>
                                <span className={styles.volunteerLabel}>Телефонен номер <strong>*</strong></span>
                                <input
                                    type="tel"
                                    className={styles.volunteerInput}
                                    placeholder="Напр.: 08XX XXX XXX"
                                    value={volunteerPhone}
                                    onChange={(event) => setVolunteerPhone(event.target.value)}
                                />
                            </label>

                            {volunteerError ? <p className={styles.volunteerError}>{volunteerError}</p> : null}

                            <button type="submit" className={styles.volunteerSubmitBtn} disabled={volunteerBusy}>
                                <span>{volunteerBusy ? 'Изпращане...' : 'Включи се'}</span>
                                <span className={styles.volunteerSubmitIcon}>→</span>
                            </button>

                            <button
                                type="button"
                                className={styles.volunteerCloseBtn}
                                onClick={() => setShowVolunteerModal(false)}
                            >
                                затвори
                            </button>
                        </form>
                    </section>
                </div>
            ) : null}
        </div>
    );
}

export default ActivityDetailsPage;
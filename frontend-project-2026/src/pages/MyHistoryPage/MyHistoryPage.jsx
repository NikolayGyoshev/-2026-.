import { useEffect, useState } from 'react';
import HomeHeader from '../../components/layout/HomeHeader/HomeHeader';
import Footer from '../../components/layout/Footer/Footer';
import { getActivityHistoryByEmail } from '../../api/activitiesApi';
import styles from './MyHistoryPage.module.css';

const REMEMBER_EMAIL_KEY = 'history-email';

function MyHistoryPage() {
    const [email, setEmail] = useState('');
    const [rememberEmail, setRememberEmail] = useState(false);
    const [history, setHistory] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const savedEmail = window.localStorage.getItem(REMEMBER_EMAIL_KEY);

        if (savedEmail) {
            setEmail(savedEmail);
            setRememberEmail(true);
        }
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (!email.trim()) {
            setError('Въведи имейл, за да видиш твоята история.');
            return;
        }

        setLoading(true);

        try {
            const data = await getActivityHistoryByEmail(email.trim().toLowerCase());
            setHistory(data);

            if (rememberEmail) {
                window.localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim().toLowerCase());
            } else {
                window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
            }
        } catch {
            setHistory(null);
            setError('Не успяхме да заредим историята. Провери имейла и опитай отново.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <HomeHeader />
            <main className={`container ${styles.page}`}>
                <section className={styles.card}>
                    <h1 className={styles.title}>Моята история</h1>
                    <p className={styles.subtitle}>Виж къде си участвал и какви дарения си направил.</p>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <label className={styles.field}>
                            <span>Имейл</span>
                            <input
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="example@mail.com"
                                className={styles.input}
                            />
                        </label>

                        <label className={styles.checkboxRow}>
                            <input
                                type="checkbox"
                                checked={rememberEmail}
                                onChange={(event) => setRememberEmail(event.target.checked)}
                            />
                            <span>Запази данните за вход</span>
                        </label>

                        <button type="submit" className={styles.button} disabled={loading}>
                            {loading ? 'Зареждане...' : 'Покажи история'}
                        </button>
                    </form>

                    {error ? <p className={styles.error}>{error}</p> : null}
                </section>

                {history ? (
                    <section className={styles.results}>
                        <article className={styles.block}>
                            <h2 className={styles.blockTitle}>Участия ({history.participations.length})</h2>
                            {history.participations.length ? (
                                <ul className={styles.list}>
                                    {history.participations.map((item) => (
                                        <li key={`p-${item.id}`} className={styles.listItem}>
                                            <strong>{item.activityTitle}</strong>
                                            <span>{new Date(item.createdAt).toLocaleString('bg-BG')}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className={styles.empty}>Няма участия за този имейл.</p>
                            )}
                        </article>

                        <article className={styles.block}>
                            <h2 className={styles.blockTitle}>Дарения ({history.donations.length})</h2>
                            <p className={styles.total}>Общо: {history.totalDonated} EUR</p>
                            {history.donations.length ? (
                                <ul className={styles.list}>
                                    {history.donations.map((item) => (
                                        <li key={`d-${item.id}`} className={styles.listItem}>
                                            <strong>{item.activityTitle}</strong>
                                            <span>{item.amount} EUR · {new Date(item.createdAt).toLocaleString('bg-BG')}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className={styles.empty}>Няма дарения за този имейл.</p>
                            )}
                        </article>
                    </section>
                ) : null}
            </main>
            <Footer />
        </>
    );
}

export default MyHistoryPage;

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteSignal, getSignals } from '../../api/signalsApi';
import DeleteSignalConfirmModal from '../../ui/DeleteSignalConfirmModal/DeleteSignalConfirmModal';
import HomeHeader from '../../components/layout/HomeHeader/HomeHeader';
import Footer from '../../components/layout/Footer/Footer';
import styles from './SignalsPage.module.css';

function SignalsPage() {
    const [signals, setSignals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [signalToDelete, setSignalToDelete] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    useEffect(() => {
        getSignals()
            .then((data) => setSignals(data))
            .catch(() => setError('Възникна грешка. Опитай отново.'))
            .finally(() => setLoading(false));
    }, []);

    async function handleDeleteConfirm() {
        if (!signalToDelete) {
            return;
        }

        setDeleteLoading(true);

        try {
            await deleteSignal(signalToDelete.id);
            setSignals((current) => current.filter((signal) => signal.id !== signalToDelete.id));
            setSignalToDelete(null);
        } catch {
            setDeleteLoading(false);
        } finally {
            setDeleteLoading(false);
        }
    }

    return (
        <>
            <HomeHeader />
            <main className={styles.page}>
                <section className={`container ${styles.section}`}>
                    <div className={styles.headerRow}>
                        <h1 className={styles.title}>Всички сигнали</h1>
                        <Link to="/home#report" className={styles.backLink}>Назад към Активни сигнали</Link>
                    </div>

                    {loading && <p className={styles.infoState}>Зареждане...</p>}
                    {error && <p className={styles.errorState}>{error}</p>}

                    {!loading && !error && (
                        <div className={styles.grid}>
                            {signals.map((signal) => (
                                <article key={signal.id} className={styles.card}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.categoryBadge}>{signal.category}</span>
                                        <span className={`${styles.statusDot} ${signal.status === 'Решен' ? styles.statusSolved : styles.statusOpen}`}>
                                            ● {signal.status}
                                        </span>
                                    </div>
                                    <h2 className={`${styles.cardTitle} ${signal.status === 'Решен' ? styles.cardTitleSolved : ''}`}>
                                        {signal.title}
                                    </h2>
                                    <p className={`${styles.cardDesc} ${signal.status === 'Решен' ? styles.cardDescSolved : ''}`}>
                                        {signal.description}
                                    </p>
                                    <div className={styles.meta}>
                                        <span>📍 {signal.location}</span>
                                        <span>{new Date(signal.createdAt).toLocaleDateString('bg-BG')}</span>
                                    </div>
                                    <div className={styles.actions}>
                                        <Link to={`/signals/${signal.id}/edit`} state={{ signal }} className={styles.actionLink}>
                                            Редактирай
                                        </Link>
                                        <button
                                            type="button"
                                            className={styles.actionLink}
                                            onClick={() => setSignalToDelete(signal)}
                                        >
                                            Изтрий
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
            {signalToDelete && (
                <DeleteSignalConfirmModal
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setSignalToDelete(null)}
                    loading={deleteLoading}
                />
            )}
            <Footer />
        </>
    );
}

export default SignalsPage;

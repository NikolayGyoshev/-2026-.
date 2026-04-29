import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteSignal, getSignals } from '../../../api/signalsApi';
import DeleteSignalConfirmModal from '../../../ui/DeleteSignalConfirmModal/DeleteSignalConfirmModal';
import styles from './ActiveSignalsSection.module.css';

function ActiveSignalsSection() {
    const [signals, setSignals] = useState([]);
    const [signalToDelete, setSignalToDelete] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    useEffect(() => {
        getSignals().then(setSignals).catch(() => {});
    }, []);

    const visibleSignals = useMemo(() => signals.slice(0, 3), [signals]);

    async function handleDeleteConfirm() {
        if (!signalToDelete) {
            return;
        }

        setDeleteLoading(true);

        try {
            await deleteSignal(signalToDelete.id);
            setSignals((currentSignals) =>
                currentSignals.filter((signal) => signal.id !== signalToDelete.id),
            );
            setSignalToDelete(null);
        } catch {
            setDeleteLoading(false);
        } finally {
            setDeleteLoading(false);
        }
    }

    return (
        <>
        <section id="report" className={`container ${styles.section}`}>
            <div className={styles.inner}>
                <div className={styles.leftCol}>
                    <div className={styles.titleRow}>
                        <h2 className={styles.title}>Активни<br />сигнали</h2>
                        <span className={styles.badge}>{signals.length}</span>
                    </div>
                    <p className={styles.desc}>
                        Видял си нещо, което се нуждае от внимание? Изпрати ни информация и ние ще задвижим нещата.
                    </p>
                    <ul className={styles.featureList}>
                        <li className={styles.featureItem}>
                            <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                            <span>Посочи точното място</span>
                        </li>
                        <li className={styles.featureItem}>
                            <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                            <span>Прикачи актуална снимка</span>
                        </li>
                        <li className={styles.featureItem}>
                            <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                            <span>Следи статуса в реално време</span>
                        </li>
                    </ul>
                    <Link to="/add-signal" className={styles.ctaBtn}>
                        <span>Подай сигнал</span>
                        <span className={styles.ctaArrow}>
                            <img src="/arrow.svg" alt="" />
                        </span>
                    </Link>
                </div>

                <div className={styles.rightCol}>
                    <div className={styles.cardsList}>
                        {visibleSignals.map((signal) => (
                            <div key={signal.id} className={styles.signalCard}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.categoryBadge}>{signal.category}</span>
                                    <span className={`${styles.statusDot} ${signal.status === 'Решен' ? styles.statusSolved : styles.statusOpen}`}>
                                        ● {signal.status}
                                    </span>
                                </div>
                                <h3 className={`${styles.cardTitle} ${signal.status === 'Решен' ? styles.cardTitleSolved : ''}`}>
                                    {signal.title}
                                </h3>
                                <p className={`${styles.cardDesc} ${signal.status === 'Решен' ? styles.cardDescSolved : ''}`}>
                                    {signal.description}
                                </p>
                                <div className={styles.cardMeta}>
                                    <span>📍 {signal.location}</span>
                                    <span>● {new Date(signal.createdAt).toLocaleDateString('bg-BG')}</span>
                                </div>
                                <div className={styles.cardActions}>
                                    <Link
                                        to={`/signals/${signal.id}/edit`}
                                        state={{ signal }}
                                        className={styles.actionBtn}
                                    >
                                        Редактирай
                                    </Link>
                                    <button
                                        type="button"
                                        className={styles.actionBtn}
                                        onClick={() => setSignalToDelete(signal)}
                                    >
                                        Изтрий
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className={styles.allSignalsRow}>
                        <Link to="/signals" className={styles.allSignalsLink}>Всички сигнали</Link>
                    </div>
                </div>
            </div>
        </section>
        {signalToDelete && (
            <DeleteSignalConfirmModal
                onConfirm={handleDeleteConfirm}
                onCancel={() => setSignalToDelete(null)}
                loading={deleteLoading}
            />
        )}
        </>
    );
}

export default ActiveSignalsSection;

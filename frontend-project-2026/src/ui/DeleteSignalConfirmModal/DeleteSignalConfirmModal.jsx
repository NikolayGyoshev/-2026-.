import styles from './DeleteSignalConfirmModal.module.css';

function DeleteSignalConfirmModal({ onConfirm, onCancel, loading = false }) {
    return (
        <div className={styles.overlay} role="dialog" aria-modal="true" onClick={onCancel}>
            <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
                <p className={styles.tag}>ИЗТРИВАНЕ НА СИГНАЛ</p>
                <h2 className={styles.title}>Сигурни ли сте, че искате да изтриете този сигнал?</h2>
                <p className={styles.subtitle}>Това действие е необратимо.</p>

                <div className={styles.actions}>
                    <button type="button" className={styles.confirmBtn} onClick={onConfirm} disabled={loading}>
                        {loading ? 'Изтриване...' : 'Да, изтрий го!'}
                    </button>
                    <button type="button" className={styles.cancelBtn} onClick={onCancel} disabled={loading}>
                        Не! Затвори прозореца
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteSignalConfirmModal;

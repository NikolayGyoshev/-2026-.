import { useState, useEffect, useCallback } from 'react';
import { createSignal } from '../../../api/signalsApi';
import { getCategories } from '../../../api/categoriesApi';
import styles from './AddSignalModal.module.css';

function AddSignalModal({ onClose }) {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        title: '',
        categoryId: '',
        location: '',
        description: '',
        reporterName: '',
        reporterEmail: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        getCategories().then(setCategories).catch(() => {});
    }, []);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [handleKeyDown]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await createSignal({
                title: form.title,
                categoryId: Number(form.categoryId),
                location: form.location,
                description: form.description,
                reporterName: form.reporterName,
                reporterEmail: form.reporterEmail,
            });
            setSuccess(true);
            setTimeout(() => onClose(), 1500);
        } catch {
            setError('Възникна грешка. Моля, опитай отново.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                    <span>Подай сигнал</span>
                </div>

                <div className={styles.body}>
                    {/* Left column */}
                    <div className={styles.leftCol}>
                        <div className={styles.imageArea}></div>
                        <div className={styles.infoArea}>
                            <h2 className={styles.infoTitle}>Подай сигнал</h2>
                            <p className={styles.infoDesc}>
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
                        </div>
                    </div>

                    {/* Right column — form */}
                    <div className={styles.rightCol}>
                        {success ? (
                            <div className={styles.successMsg}>
                                <p>Сигналът беше изпратен успешно!</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate>
                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Заглавие на сигнала <span className={styles.required}>*</span>
                                    </label>
                                    <input
                                        className={styles.input}
                                        name="title"
                                        placeholder="Напр. Счупена пейка в парка"
                                        value={form.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Категория <span className={styles.required}>*</span>
                                    </label>
                                    <div className={styles.selectWrapper}>
                                        <select
                                            className={styles.select}
                                            name="categoryId"
                                            value={form.categoryId}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="" disabled>Замърсяване</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Локация <span className={styles.required}>*</span>
                                    </label>
                                    <input
                                        className={styles.input}
                                        name="location"
                                        placeholder="Улица, квартал ..."
                                        value={form.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Описание <span className={styles.required}>*</span>
                                    </label>
                                    <textarea
                                        className={styles.textarea}
                                        name="description"
                                        placeholder="Опиши проблема подробно..."
                                        value={form.description}
                                        onChange={handleChange}
                                        rows={4}
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Твоето име <span className={styles.required}>*</span>
                                    </label>
                                    <input
                                        className={styles.input}
                                        name="reporterName"
                                        placeholder="Иван Иванов"
                                        value={form.reporterName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>
                                        Имейл адрес <span className={styles.required}>*</span>
                                    </label>
                                    <input
                                        className={styles.input}
                                        type="email"
                                        name="reporterEmail"
                                        placeholder="example@mail.com"
                                        value={form.reporterEmail}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {error && <p className={styles.errorMsg}>{error}</p>}

                                <button
                                    type="submit"
                                    className={styles.submitBtn}
                                    disabled={loading}
                                >
                                    {loading ? 'Изпращане...' : 'Изпрати сигнала'}
                                    {!loading && <span className={styles.submitArrow}>→</span>}
                                </button>

                                <div className={styles.closeRow}>
                                    <button type="button" className={styles.closeLink} onClick={onClose}>
                                        затвори
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddSignalModal;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSignal } from '../../api/signalsApi';
import { getCategories } from '../../api/categoriesApi';
import styles from './AddSignalPage.module.css';

function AddSignalPage() {
    const navigate = useNavigate();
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
    const [error, setError] = useState('');

    useEffect(() => {
        getCategories().then(setCategories).catch(() => {});
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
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

            navigate('/signals');
        } catch {
            setError('Възникна грешка. Моля, опитай отново.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className={styles.page}>
            <div className={styles.layout}>
                <div className={styles.leftCol}>
                    <img
                        src="/0a67eb2faca2ef45e2633a73abe88ec957ffedd9.jpg"
                        alt="Подаване на граждански сигнал"
                        className={styles.heroImage}
                    />

                        <div className={styles.infoArea}>
                            <h1 className={styles.infoTitle}>Подай сигнал</h1>
                            <p className={styles.infoDesc}>
                                Видял си нещо, което се нуждае от внимание? Изпрати ни
                                информация и ние ще задвижим нещата.
                            </p>

                            <ul className={styles.featureList}>
                                <li className={styles.featureItem}>
                                    <span className={styles.featureIconWrap}>
                                        <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                                    </span>
                                    <span>Посочи точното място</span>
                                </li>
                                <li className={styles.featureItem}>
                                    <span className={styles.featureIconWrap}>
                                        <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                                    </span>
                                    <span>Прикачи актуална снимка</span>
                                </li>
                                <li className={styles.featureItem}>
                                    <span className={styles.featureIconWrap}>
                                        <img src="/megaphone.svg" alt="" className={styles.featureIcon} />
                                    </span>
                                    <span>Следи статуса в реално време</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                <div className={styles.rightCol}>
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
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.label}
                                                </option>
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
                                        rows={5}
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

                                <button type="submit" className={styles.submitBtn} disabled={loading}>
                                    <span>{loading ? 'Изпращане...' : 'Изпрати сигнала'}</span>
                                    {!loading && (
                                        <span className={styles.submitArrow}>
                                            <img src="/arrow.svg" alt="" />
                                        </span>
                                    )}
                                </button>

                                <div className={styles.closeRow}>
                                    <button
                                        type="button"
                                        className={styles.closeLink}
                                        onClick={() => navigate(-1)}
                                    >
                                        затвори
                                    </button>
                                </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
export default AddSignalPage;

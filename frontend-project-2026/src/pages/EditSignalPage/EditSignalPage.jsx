import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getCategories } from '../../api/categoriesApi';
import { getSignalById, updateSignal } from '../../api/signalsApi';
import styles from '../AddSignalPage/AddSignalPage.module.css';

function EditSignalPage() {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [bootLoading, setBootLoading] = useState(true);
    const [error, setError] = useState('');
    const [showSaveError, setShowSaveError] = useState(false);
    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        title: '',
        categoryId: '',
        location: '',
        description: '',
        reporterName: 'Иван Иванов',
        reporterEmail: 'ivan.ivanov@gmail.com',
    });

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            setBootLoading(true);
            setError('');

            try {
                const [categoryList, signalFromApi] = await Promise.all([
                    getCategories(),
                    getSignalById(id),
                ]);

                if (cancelled) {
                    return;
                }

                setCategories(categoryList);

                const stateSignal = location.state?.signal;
                const signalData = stateSignal || signalFromApi;
                const matchedCategory = categoryList.find(
                    (cat) => cat.label === signalData.category || cat.value === signalData.category,
                );

                setForm({
                    title: signalData.title || '',
                    categoryId: matchedCategory ? String(matchedCategory.id) : '',
                    location: signalData.location || '',
                    description: signalData.description || '',
                    reporterName: signalData.reporterName || 'Иван Иванов',
                    reporterEmail: signalData.reporterEmail || 'ivan.ivanov@gmail.com',
                });
            } catch {
                if (!cancelled) {
                    setError('Не успяхме да заредим сигнала за редакция.');
                }
            } finally {
                if (!cancelled) {
                    setBootLoading(false);
                }
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };
    }, [id, location.state]);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (!form.title || !form.categoryId || !form.location || !form.description || !form.reporterName || !form.reporterEmail) {
            setError('Моля, попълни всички полета коректно.');
            return;
        }

        setLoading(true);

        try {
            await updateSignal(id, {
                title: form.title,
                categoryId: Number(form.categoryId),
                location: form.location,
                description: form.description,
                reporterName: form.reporterName,
                reporterEmail: form.reporterEmail,
            });

            navigate('/home#report');
        } catch {
            setShowSaveError(true);
        } finally {
            setLoading(false);
        }
    }

    if (bootLoading) {
        return (
            <main className={styles.page}>
                <div className={styles.layout}>
                    <p>Зареждане...</p>
                </div>
            </main>
        );
    }

    if (showSaveError) {
        return (
            <main className={styles.editErrorPage}>
                <section className={styles.editErrorCard}>
                    <p className={styles.editErrorTag}>ВАШИЯТ СИГНАЛ НЕ Е ЗАПАЗЕН</p>
                    <h1 className={styles.editErrorTitle}>Възникна проблем!</h1>
                    <p className={styles.editErrorText}>
                        Вашият сигнал не е редактиран. Възникна проблем при редакцията му.
                    </p>
                    <button
                        type="button"
                        className={styles.editErrorCloseBtn}
                        onClick={() => setShowSaveError(false)}
                    >
                        Затвори
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <div className={styles.layout}>
                <div className={styles.leftCol}>
                    <img
                        src="/ce117d56663f6f45a6e431639a36aa61f38c2955.jpg"
                        alt="Редакция на сигнал"
                        className={styles.heroImage}
                    />

                    <div className={styles.infoArea}>
                        <h1 className={styles.infoTitle}>Редактирай сигнал</h1>
                        <p className={styles.infoDesc}>
                            Редактирайте изпратения сигнал, след което натиснете бутона ЗАПАЗИ.
                        </p>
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
                                    <option value="" disabled>Избери категория</option>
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
                                value={form.reporterEmail}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {error && <p className={styles.errorMsg}>{error}</p>}

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            <span>{loading ? 'Запазване...' : 'Запази'}</span>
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

export default EditSignalPage;

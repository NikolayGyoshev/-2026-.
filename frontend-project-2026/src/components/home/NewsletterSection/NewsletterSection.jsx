import { useState } from 'react';
import styles from './NewsletterSection.module.css';



function NewsletterSection() {

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <section id="contacts" className={`container ${styles.section}`}>
            <div id="join" aria-hidden="true"></div>
            <div className={styles.container}>
                <div className={styles.leftContent}>
                    <div className={styles.textContent}>
                        <h2 className={styles.title}>Стани част от промяната.</h2>
                        <p className={styles.description}>
                            Абонирай се за нашия бюлетин, за да получаваш новини за най-важните инициативи и резултати.
                        </p>
                    </div>

                    <div className={styles.tagsRow}>
                        <div className={styles.badge}>
                            <img src="/graduation-cap-black.svg" alt="" className={styles.badgeIcon} />
                            <p className={styles.badgeText}>За студенти</p>
                        </div>
                        <div className={styles.badge}>
                            <img src="/megaphone.svg" alt="" className={styles.badgeIcon} />
                            <p className={styles.badgeText}>С мнение</p>
                        </div>
                        <div className={styles.badge}>
                            <img src="/rocket-launch.svg" alt="" className={styles.badgeIcon} />
                            <p className={styles.badgeText}>Активни</p>
                        </div>
                    </div>
                </div>

                <div className={styles.formWrapper}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.fieldsRow}>
                            <div className={styles.inputGroup}>
                                <div className={styles.labelWrapper}>
                                    <label className={styles.label}>Твоето име</label>
                                    <span className={styles.labelAsterisk}>*</span>
                                </div>
                                <input 
                                    type="text" 
                                    className={styles.input} 
                                    placeholder="Иван Иванов" 
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <div className={styles.labelWrapper}>
                                    <label className={styles.label}>Имейл адрес</label>
                                    <span className={styles.labelAsterisk}>*</span>
                                </div>
                                <input 
                                    type="text" 
                                    className={styles.input} 
                                    placeholder="example@mail.com" 
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroupFull}>
                            <div className={styles.labelWrapper}>
                                <label className={styles.label}>Описание</label>
                                <span className={styles.labelAsterisk}>*</span>
                            </div>
                            <textarea 
                                className={styles.textarea} 
                                placeholder="Твоето съобщение" 
                            ></textarea>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            <span className={styles.submitText}>Включи се сега</span>
                            <div className={styles.btnArrowWrapper}>
                                <img src="/arrow.svg" alt="" className={styles.btnArrow} />
                            </div>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default NewsletterSection;

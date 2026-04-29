import styles from './HowItWorksSection.module.css';

function HowItWorksSection() {
    const steps = [
        {
            number: '01',
            title: 'Създай профил',
            description: 'Регистрирай се бързо и лесно, за да започнеш своето участие в общността.'
        },
        {
            number: '02',
            title: 'Избери тема',
            description: 'Намери каузата или тема, което те вълнува — от екология до образование.'
        },
        {
            number: '03',
            title: 'Включи се в дискусия',
            description: 'Изрази мнение, гласувай и се свързи с хора, мислещи както теб.'
        },
        {
            number: '04',
            title: 'Направи реално действие',
            description: 'От думи към дела — стани двигател на промяна в твоята общност.'
        }
    ];

    return (
        <section id="how-it-works" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.tagline}>ПРОЦЕСЪТ</p>
                    <h2 className={styles.title}>Как работи?</h2>
                </div>

                <div className={styles.cardsGrid}>
                    {steps.map((step) => (
                        <div key={step.number} className={styles.card}>
                            <div className={styles.numberBadge}>{step.number}</div>
                            <h3 className={styles.cardTitle}>{step.title}</h3>
                            <p className={styles.cardDescription}>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorksSection;

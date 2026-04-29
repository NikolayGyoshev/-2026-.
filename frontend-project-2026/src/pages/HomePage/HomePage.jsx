import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import HomeHeader from '../../components/layout/HomeHeader/HomeHeader';
import Footer from '../../components/layout/Footer/Footer';
import HeroSection from '../../components/home/HeroSection/HeroSection';
import AboutSection from '../../components/home/AboutSection/AboutSection';
import HowItWorksSection from '../../components/home/HowItWorksSection/HowItWorksSection';
import ImportanceQuoteSection from '../../components/home/ImportanceQuoteSection/ImportanceQuoteSection';
import StoriesSection from '../../components/home/StoriesSection/StoriesSection';
import ToolsSection from '../../components/home/ToolsSection/ToolsSection';
import TargetAudienceSection from '../../components/home/TargetAudienceSection/TargetAudienceSection';
import NewsletterSection from '../../components/home/NewsletterSection/NewsletterSection';
import ActiveSignalsSection from '../../components/home/ActiveSignalsSection/ActiveSignalsSection';
import ActivitiesSection from '../../components/home/ActivitiesSection/ActivitiesSection';
import styles from './HomePage.module.css';

function HomePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [showSignalSuccess, setShowSignalSuccess] = useState(false);

    useEffect(() => {
        if (location.state?.showSignalSuccess) {
            setShowSignalSuccess(true);
            navigate(location.pathname + location.hash, { replace: true, state: null });
        }
    }, [location.state, location.pathname, location.hash, navigate]);

    useEffect(() => {
        if (!location.hash) {
            return;
        }

        const targetId = location.hash.slice(1);

        requestAnimationFrame(() => {
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }, [location.hash]);

    return (
        <>
            <HomeHeader />
            <main>
                <div className={styles.heroWrapper}>
                    <HeroSection />
                    {showSignalSuccess && (
                        <section className={styles.successCard}>
                            <p className={styles.successTag}>ПУБЛИКУВАНЕ НА СИГНАЛ</p>
                            <h2 className={styles.successTitle}>Благодарим ВИ!</h2>
                            <p className={styles.successSubtitle}>Вашият сигнал е публикуван успешно!</p>
                            <button
                                type="button"
                                className={styles.successButton}
                                onClick={() => setShowSignalSuccess(false)}
                            >
                                Чудесно!
                            </button>
                        </section>
                    )}
                </div>
                <AboutSection />
                <HowItWorksSection />
                <ToolsSection />
                <ActiveSignalsSection />
                <ImportanceQuoteSection />
                <ActivitiesSection />
                <StoriesSection />
                <TargetAudienceSection />
                <NewsletterSection />
            </main>
            <Footer />
        </>
    );
}

export default HomePage;
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const Hero = () => {
    const { hero } = getSiteData();
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % hero.slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [hero.slides.length]);

    return (
        <section className={styles.hero}>
            {hero.slides.map((slide, index) => (
                <div
                    key={index}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                >
                    <img src={slide.image} alt="Campus view" className={styles.slideImg} />
                </div>
            ))}

            <div className={`container ${styles.content}`}>
                <h1 className={styles.hookLine}>{hero.hookLine}</h1>
                <p className={styles.subHook}>{hero.subHook}</p>
                <div className={styles.ctaWrapper}>
                    <a href="#enquiry-form" className={styles.heroBtn}>
                        Enquire Now
                    </a>
                </div>
            </div>
        </section>
    );
};

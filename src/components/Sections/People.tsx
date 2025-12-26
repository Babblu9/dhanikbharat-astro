import { useRef } from 'react';
import styles from './People.module.css';
import visionariesData from '../../data/visionaries.json';

export const People = () => {
    // visionaries.json structure is slightly different (array only), but matches what we need
    const items = visionariesData;
    const sectionTitle = "Visionaries of Dhanik Bharat";
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 320; // Card width + gap
            current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className={`section-padding ${styles.peopleSection}`}>
            <div className="container">
                <h2 className="text-center">{sectionTitle}</h2>

                <div className={styles.carouselContainer}>
                    <div className={styles.scrollArea} ref={scrollRef}>
                        {items.map((person, index) => (
                            <div key={index} className={styles.card}>
                                <div className={styles.imageWrapper}>
                                    {person.image ? (
                                        <img src={person.image} alt={person.name} className={styles.image} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0e0e0', color: '#999' }}>
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className={styles.info}>
                                    <h3 className={styles.name}>{person.name}</h3>
                                    {/* The new json doesn't have roles, but keeping logic just in case */}
                                    {/* @ts-ignore */}
                                    {person.role && <p className={styles.role}>{person.role}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

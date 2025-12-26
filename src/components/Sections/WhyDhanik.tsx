import styles from './WhyDhanik.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const WhyDhanik = () => {
    const { whyDhanikBharat } = getSiteData();

    return (
        <section className={`section-padding ${styles.whySection}`}>
            <div className="container">
                <h2 className="text-center">{whyDhanikBharat.sectionTitle}</h2>
                <div className={styles.grid}>
                    {whyDhanikBharat.items.map((item) => (
                        <div key={item.title} className={styles.card}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

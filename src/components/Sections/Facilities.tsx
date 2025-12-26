import styles from './Facilities.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const Facilities = () => {
    const { facilities } = getSiteData();

    // Mapping titles to simple Lucide-like concepts/initials since we don't have SVGs yet.
    // In a real app, I'd map these to icon components.
    // For now, I'll use clear text initials or emoji? No, emoji is risky for premium.
    // I'll leave the icon placeholder as a styled circle.

    return (
        <section id="facilities" className={`section-padding ${styles.facilities}`}>
            <div className="container">
                <h2 className="text-center">{facilities.sectionTitle}</h2>
                <div className={styles.grid}>
                    {facilities.items.map((item, index) => (
                        <div key={item.title} className={styles.card}>
                            <div className={styles.iconPlaceholder}>
                                {/* Visual placeholder for icons */}
                                {index === 0 ? '🏫' : index === 1 ? '🎓' : index === 2 ? '💻' : index === 3 ? '🔬' : index === 4 ? '🏠' : '⚽'}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

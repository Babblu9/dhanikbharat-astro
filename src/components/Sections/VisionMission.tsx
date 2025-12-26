import styles from './VisionMission.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const VisionMission = () => {
    const { visionMission } = getSiteData();

    // User provided a specific image for the founder
    const founderImage = "/founder.png";

    return (
        <section className={styles.visionSection}>
            <div className={styles.imageSide}>
                <img src={founderImage} alt="Mr. Vikram Narayana Rao - Founder" className={styles.heroImage} />
                <div className={styles.titleOverlay}>
                    <h3>Mr. Vikram Narayana Rao</h3>
                    <p>Founder and CMD</p>
                </div>
            </div>
            <div className={styles.textSide}>
                <h2>{visionMission.sectionTitle}</h2>
                <p className={styles.description}>
                    At <span className={styles.highlight}>Dhanik Bharat</span>, we envision India that is not just developing but developed, empowered, and self-reliant, driven by the power of education. We aim to build a transformative educational ecosystem that evolves with the changing world while staying rooted in Indian values.
                </p>
                <p className={styles.description}>
                    Our mission is to nurture the next generation of engineers, doctors, innovators, and leaders who will guide India toward global excellence. Through focused, high-impact education, top-tier faculty, and the integration of cutting-edge AI tools, we empower students with academic mastery, confidence, and character.
                </p>
            </div>
        </section>
    );
};

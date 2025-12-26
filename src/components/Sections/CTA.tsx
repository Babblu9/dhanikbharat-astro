import styles from './CTA.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const CTA = () => {
    const { cta } = getSiteData();

    /* Using an image from context or placeholder that matches the 'studying student' vibe */
    const studentImage = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2670&auto=format&fit=crop";

    return (
        <section id="enquiry-form" className={styles.enquirySection}>
            <div className={styles.cardWrapper}>
                <div className={styles.formSide}>
                    <h2>{cta.heading}</h2>
                    <p className={styles.subheading}>{cta.subheading}</p>

                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.inputGroup}>
                            <input type="text" placeholder="Full Name" className={styles.input} />
                        </div>
                        <div className={styles.inputGroup}>
                            <input type="email" placeholder="Enter Your Email" className={styles.input} />
                        </div>
                        <div className={styles.inputGroup}>
                            <input type="tel" placeholder="Mobile Number" className={styles.input} />
                        </div>

                        <div className={styles.row}>
                            <select className={styles.select}>
                                <option>MPC/IIT-JEE</option>
                                <option>BiPC/NEET</option>
                                <option>MEC</option>
                            </select>

                            <select className={styles.select}>
                                <option>Hyderabad</option>
                                <option>Vijayawada</option>
                                <option>Visakhapatnam</option>
                            </select>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Get Started Now
                        </button>
                    </form>
                </div>

                <div className={styles.imageSide}>
                    <img src={studentImage} alt="Student studying" className={styles.image} />
                    <div className={styles.overlay}>
                        <div className={styles.caption}>
                            <h3>Shape Your Future</h3>
                            <p>Join the elite league of toppers today.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

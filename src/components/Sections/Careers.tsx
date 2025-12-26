import styles from './Careers.module.css';

export const Careers = () => {
    return (
        <section id="careers" className={styles.careersSection}>
            <div className="container text-center">
                <h2 className={styles.heading}>Join Our Vision</h2>
                <p className={styles.subheading}>Careers at Dhanik Bharat</p>

                <p className={styles.description}>
                    We are expanding nationwide! Join our innovative team of educators and shapers of tomorrow.
                </p>

                <div className={styles.roleGrid}>
                    <div className={styles.roleCard}>
                        <div className={styles.iconWrapper}>🎓</div>
                        <h3 className={styles.roleTitle}>Academic Leadership</h3>
                        <p className={styles.roleDesc}>Guide the next generation with excellence and mentorship.</p>
                    </div>
                    <div className={styles.roleCard}>
                        <div className={styles.iconWrapper}>🤝</div>
                        <h3 className={styles.roleTitle}>Student Support</h3>
                        <p className={styles.roleDesc}>Counsel and empower students to achieve their potential.</p>
                    </div>
                    <div className={styles.roleCard}>
                        <div className={styles.iconWrapper}>💻</div>
                        <h3 className={styles.roleTitle}>Digital Learning</h3>
                        <p className={styles.roleDesc}>Innovate education with cutting-edge technology & tools.</p>
                    </div>
                    <div className={styles.roleCard}>
                        <div className={styles.iconWrapper}>📊</div>
                        <h3 className={styles.roleTitle}>Operations</h3>
                        <p className={styles.roleDesc}>Drive the efficient backbone of our institutions.</p>
                    </div>
                </div>

                <div className={styles.emailCta}>
                    <p>Ready to make an impact?</p>
                    <a href="mailto:hr@dhanikbharat.org" className={styles.emailLink}>
                        Apply Now: hr@dhanikbharat.org
                    </a>
                </div>
            </div>
        </section>
    );
};

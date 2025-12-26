import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const Navbar = () => {
    const { site, navbar } = getSiteData();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navInner}`}>
                <a href="#" className={styles.logo}>
                    <img
                        src={site.logo.src}
                        alt={site.logo.alt}
                        className={styles.logoImg}
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove(styles.hidden);
                        }}
                    />
                    <span className={`${styles.logoText} ${styles.hidden}`}>{site.name}</span>
                </a>

                <div className={styles.navLinks}>
                    {navbar.links.map((link) => (
                        <a key={link.label} href={link.href} className={styles.navLink}>
                            {link.label}
                        </a>
                    ))}
                    <a href="#enquiry-form" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem', borderRadius: '6px' }}>
                        Application Form
                    </a>
                </div>

                <button className={styles.mobileToggle} aria-label="Toggle menu">
                    ☰
                </button>
            </div>
        </nav>
    );
};

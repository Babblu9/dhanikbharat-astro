import styles from './Footer.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const Footer = () => {
    const { site, footer, navbar } = getSiteData();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.column}>
                    <h3>{site.name}</h3>
                    <p>{site.description}</p>
                </div>

                <div className={styles.column}>
                    <h3>Quick Links</h3>
                    {navbar.links.slice(0, 5).map(link => (
                        <a key={link.label} href={link.href}>{link.label}</a>
                    ))}
                </div>

                <div className={styles.column}>
                    <h3>Contact Us</h3>
                    <p>Email: <a href={`mailto:${footer.contact.email}`}>{footer.contact.email}</a></p>
                    <p>Phone: {footer.contact.phone}</p>
                    <p>Address: Madhapur, Hyderabad, Telangana</p>
                </div>
            </div>

            <div className={`container ${styles.bottomBar}`}>
                <p>{footer.copyright} | Designed with Elitex UI</p>
            </div>
        </footer>
    );
};

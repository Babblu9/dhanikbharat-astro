import styles from './Courses.module.css';
import { getSiteData } from '../../utils/dataLoader';

export const Courses = () => {
    const { courses } = getSiteData();

    return (
        <section id="courses" className={`section-padding ${styles.courses}`}>
            <div className="container">
                <h2 className="text-center">{courses.sectionTitle}</h2>

                <div className={styles.grid}>
                    {courses.items.map((course) => (
                        <div key={course.title} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img src={course.image} alt={course.title} className={styles.image} />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{course.title}</h3>
                                <ul className={styles.list}>
                                    {course.focus.map((point) => (
                                        <li key={point} className={styles.listItem}>{point}</li>
                                    ))}
                                </ul>
                                <a href="#enquiry-form" className={styles.cardBtn}>
                                    Show More
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

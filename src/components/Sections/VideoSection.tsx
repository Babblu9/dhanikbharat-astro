import styles from './VideoSection.module.css';

export const VideoSection = () => {
    return (
        <section className={styles.videoSection}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Witness Our Grand Launch</h2>
                <div className={styles.videoWrapper}>
                    <iframe
                        className={styles.videoFrame}
                        src="https://www.youtube.com/embed/NhJoNG32nLs?si=Rel0&modestbranding=1"
                        title="Dhanik Bharat Inauguration"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

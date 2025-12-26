import { useState } from 'react';
import styles from './Gallery.module.css';
import { getGalleryImages, getSiteData } from '../../utils/dataLoader';

export const Gallery = () => {
    const { gallery } = getSiteData();
    const images = getGalleryImages();

    // Combine section title from main.json with extended images
    const displayImages = images.length > 0 ? images : gallery.items.map(item => ({
        full_image: item.image,
        thumbnail: item.image,
        image_title: item.title,
        section: 'Gallery'
    }));

    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex + 1) % displayImages.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex - 1 + displayImages.length) % displayImages.length);
        }
    };

    return (
        <section id="gallery" className={`section-padding ${styles.gallerySection}`}>
            <div className="container">
                <h2 className="text-center">{gallery.sectionTitle}</h2>
                <div className={styles.grid}>
                    {displayImages.map((img, idx) => (
                        <div key={idx} className={styles.item} onClick={() => openLightbox(idx)}>
                            <img
                                src={img.thumbnail || img.full_image}
                                alt={img.image_title || 'Gallery Image'}
                                loading="lazy"
                                className={styles.thumb}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div
                className={`${styles.lightbox} ${lightboxIndex !== null ? styles.open : ''}`}
                onClick={closeLightbox}
            >
                <button className={styles.closeBtn} onClick={closeLightbox}>&times;</button>
                {lightboxIndex !== null && (
                    <>
                        <button className={`${styles.navBtn} ${styles.prev}`} onClick={prevImage}>&#8249;</button>
                        <img
                            src={displayImages[lightboxIndex].full_image}
                            alt="Full view"
                            className={styles.fullImage}
                            onClick={(e) => e.stopPropagation()}
                        />
                        <button className={`${styles.navBtn} ${styles.next}`} onClick={nextImage}>&#8250;</button>
                    </>
                )}
            </div>
        </section>
    );
};

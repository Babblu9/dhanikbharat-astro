import mainData from '../data/main.json';
import galleryData from '../data/all_images_with_context.json';

export interface SiteData {
    site: {
        name: string;
        tagline: string;
        description: string;
        logo: { src: string; alt: string };
    };
    navbar: { links: { label: string; href: string }[] };
    hero: {
        hookLine: string;
        subHook: string;
        type: string;
        slides: { image: string }[];
    };
    courses: {
        sectionTitle: string;
        items: { title: string; image: string; focus: string[] }[];
    };
    whyDhanikBharat: {
        sectionTitle: string;
        items: { title: string; description: string }[];
    };
    facilities: {
        sectionTitle: string;
        items: { title: string; description: string }[];
    };
    visionMission: {
        sectionTitle: string;
        points: string[];
    };
    people: {
        sectionTitle: string;
        items: { name: string; role?: string; image?: string }[];
    };
    gallery: {
        sectionTitle: string;
        type: string;
        items: { title?: string; image: string }[];
    };
    cta: {
        heading: string;
        subheading: string;
        button: { label: string; href: string };
    };
    footer: {
        contact: { email: string; phone: string };
        social: { whatsapp: string };
        copyright: string;
    };
}

export interface GalleryItem {
    section: string;
    image_title?: string;
    full_image: string;
    thumbnail: string;
    width?: string;
    height?: string;
    gallery_index?: number;
}

export const getSiteData = (): SiteData => {
    return mainData as SiteData;
};

// Filter out non-gallery images (like logos) using 'gallery_index' or explicit section exclusion if needed
export const getGalleryImages = (): GalleryItem[] => {
    // We prioritize images that have 'gallery_index' as they seem to be the main event photos
    // But we can also return all if needed.
    // Let's return just clean gallery items logic: exclude logos/icons if possible.
    return galleryData.filter(item => item.section.includes("Event Gallery"));
};

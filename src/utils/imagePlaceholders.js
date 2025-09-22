/**
 * Generates a base64 encoded SVG data URI for a placeholder image.
 * @param {number} width - The width of the SVG.
 * @param {number} height - The height of the SVG.
 * @param {string} text - The text to display in the SVG.
 * @param {string} bgColor - The background color of the SVG.
 * @param {string} textColor - The text color of the SVG.
 * @returns {string} The base64 encoded SVG data URI.
 */
export const generateSvgPlaceholder = (width, height, text, bgColor = '#e0e0e0', textColor = '#616161') => {
    const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
        <rect width="${width}" height="${height}" fill="${bgColor}"/>
        <text x="50%" y="50%" font-family="sans-serif" font-size="${Math.min(width, height) / 8}" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">${text}</text>
    </svg>`;
    // Check if window is defined before using btoa
    if (typeof window !== 'undefined') {
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
    // Fallback for SSR or build environments where window is not available
    // In a typical Vite React app, this code runs in the browser, so btoa is safe.
    // However, for strict build safety, this check is included.
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const galleryImages = [
    { id: 1, src: '/images/placeholder-1.svg', alt: 'Website Project 1 - E-commerce Store' },
    { id: 2, src: '/images/placeholder-2.svg', alt: 'Website Project 2 - Corporate Landing Page' },
    { id: 3, src: '/images/placeholder-3.svg', alt: 'Website Project 3 - Blog Platform' },
    { id: 4, src: '/images/placeholder-4.svg', alt: 'Website Project 4 - Portfolio Showcase' },
    { id: 5, src: '/images/placeholder-5.svg', alt: 'Website Project 5 - Educational Portal' },
    { id: 6, src: '/images/placeholder-6.svg', alt: 'Website Project 6 - Booking System' },
    { id: 7, src: '/images/placeholder-1.svg', alt: 'Website Project 7 - Community Forum' },
    { id: 8, src: '/images/placeholder-2.svg', alt: 'Website Project 8 - SaaS Dashboard' },
];
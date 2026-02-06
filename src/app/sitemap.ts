export default function sitemap() {
    return [
        {
            url: 'https://safrandumaroc.com',
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 1,
        },
        {
            url: 'https://safrandumaroc.com/#origine',
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: 'https://safrandumaroc.com/#boutique',
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        },
        {
            url: 'https://safrandumaroc.com/#b2b',
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
    ];
}

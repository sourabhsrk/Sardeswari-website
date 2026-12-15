/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.sardeswari.in/', // Replace with your actual domain
    generateRobotsTxt: true, // Generates a robots.txt file
    priority: 1,
    robotsTxtOptions: {
        policies: [
            { userAgent: '*', allow: '/' },
            { userAgent: 'Googlebot', allow: '/' },
            { userAgent: 'Google-Extended', allow: '/' },
            { userAgent: 'GPTBot', allow: '/' },
            { userAgent: 'OAI-SearchBot', allow: '/' },
            { userAgent: 'ChatGPT-User', allow: '/' },
            { userAgent: 'ClaudeBot', allow: '/' },
            { userAgent: 'Claude-SearchBot', allow: '/' },
            { userAgent: 'Claude-User', allow: '/' },
            { userAgent: 'PerplexityBot', allow: '/' },
            { userAgent: 'Perplexity-User', allow: '/' },
        ],
    },
  };
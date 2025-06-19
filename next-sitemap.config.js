/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://kalamos.tech',
  generateRobotsTxt: true,
  changefreq: 'yearly',
  priority: 0.7,
  exclude: ['/404', '/admin/*'],
};

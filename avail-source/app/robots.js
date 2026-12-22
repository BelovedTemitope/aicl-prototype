import { DOMAIN, LIVE } from '@/lib/site';
export const dynamic = 'force-static';
export default () => LIVE ? { rules: { userAgent: '*', allow: '/' }, sitemap: DOMAIN + '/sitemap.xml' } : { rules: { userAgent: '*', disallow: '/' } };

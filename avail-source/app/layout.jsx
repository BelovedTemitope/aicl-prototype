import '@fontsource-variable/red-hat-display/index.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import './light.css';
import localFont from 'next/font/local';
import { Motion } from '@/components/fx';
import { DOMAIN, LIVE, GTM, VERIFY } from '@/lib/site';
// Main letters load first with the page; rarer characters (such as the naira sign) come from the two packages above when needed.
const disp = localFont({ src: './fonts/red-hat-display-latin-wght-normal.woff2', weight: '300 900', display: 'swap', variable: '--f-disp', adjustFontFallback: false, declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }] });
const body = localFont({ src: './fonts/figtree-latin-wght-normal.woff2', weight: '300 900', display: 'swap', variable: '--f-body', adjustFontFallback: false, declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }] });
export const metadata = { metadataBase: new URL(DOMAIN), manifest: `${process.env.NEXT_PUBLIC_BASE || ''}/site.webmanifest`, ...(LIVE && { verification: { google: VERIFY } }) };
// Google Tag Manager. Only in the launch build, and only on the real domain, so previews and test copies never reach Avail's reports.
// It starts after the page has loaded, or at the first tap or scroll, so it does not slow the first view.
const TAGS = `(function(w,d,h){w.dataLayer=w.dataLayer||[];if(h!=='${new URL(DOMAIN).hostname}'&&h!=='www.${new URL(DOMAIN).hostname}')return;var on=0,go=function(){if(on)return;on=1;w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM}';d.head.appendChild(s)};['pointerdown','keydown','scroll'].forEach(function(e){w.addEventListener(e,go,{once:true,passive:true})});w.addEventListener('load',function(){setTimeout(go,1200)})})(window,document,location.hostname)`;
// Remembers the advert or link that brought a visitor, so it can be saved with their enquiry.
const FROM = "try{if(!sessionStorage.from)sessionStorage.from=location.href+' | '+(document.referrer||'direct')}catch(e){}";
export const viewport = { width: 'device-width', initialScale: 1, themeColor: "#1a0730" };
export default function Root({ children }) {
  return <html lang="en-NG" className={`${disp.variable} ${body.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "(function(d){d.classList.add('js');var t='system';try{t=localStorage.getItem('avail-theme')||t}catch(e){}if(t==='system')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.dataset.theme=t==='light'?'light':'dark'})(document.documentElement)" }} /><script dangerouslySetInnerHTML={{ __html: FROM + (LIVE ? TAGS : "") }} /></head><body>{children}<Motion /></body></html>;
}

import '@fontsource-variable/red-hat-display/index.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import './light.css';
import { Motion } from '@/components/fx';
import { DOMAIN } from '@/lib/site';
export const metadata = { metadataBase: new URL(DOMAIN) };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Root({ children }) {
  return <html lang="en-NG" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "(function(d){d.classList.add('js');var t='system';try{t=localStorage.getItem('avail-theme')||t}catch(e){}if(t==='system')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.dataset.theme=t==='light'?'light':'dark'})(document.documentElement)" }} /></head><body>{children}<Motion /></body></html>;
}

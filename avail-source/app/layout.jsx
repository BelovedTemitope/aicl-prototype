import '@fontsource-variable/red-hat-display/index.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import { Motion } from '@/components/fx';
import { DOMAIN } from '@/lib/site';
export const metadata = { metadataBase: new URL(DOMAIN) };
export const viewport = { themeColor: '#0F0A17', width: 'device-width', initialScale: 1 };
export default function Root({ children }) {
  return <html lang="en-NG" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head><body>{children}<Motion /></body></html>;
}

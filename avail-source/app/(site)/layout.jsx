import { Header, MobileBar } from '@/components/fx';
import { Footer } from '@/components/ui';
export default ({ children }) => <><Header /><main>{children}</main><Footer /><MobileBar /></>;

import { Header } from '@/components/fx';
import { Footer } from '@/components/ui';
import { Bubble, GuideTag } from '@/components/play';
export default ({ children }) => <><Header /><main>{children}</main><Footer /><GuideTag /><Bubble /></>;

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout
      {...baseOptions()}
      themeSwitch={{ enabled: false }}
      links={[
        { text: 'Documentation', url: '/docs' },
        { text: 'Features', url: '/docs/features/editor' },
        { text: 'Debugging', url: '/docs/features/debugging' },
        { text: 'Updates', url: '/docs/updates' },
      ]}
    >
      {children}
    </HomeLayout>
  );
}

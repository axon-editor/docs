import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';
import Image from 'next/image';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2.5 font-semibold tracking-tight text-[#fcfdff]">
          <Image
            src="/media/icons/axon.png"
            alt=""
            width={24}
            height={24}
            className="rounded-md ring-1 ring-white/15"
          />
          {appName}
          <span className="rounded-full border border-white/15 bg-[#101012] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#a1a4a5]">
            Docs
          </span>
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

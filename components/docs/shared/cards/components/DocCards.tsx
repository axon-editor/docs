import Link from "next/link";
import { Stagger, StaggerItem } from "../../../motion";
import { CARD_ICON_MAP, type CardItem } from "../model/cardModels";

export function DocCards({ items }: { items: CardItem[] }) {
  return (
    <Stagger className="not-prose my-8 grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = CARD_ICON_MAP[item.icon ?? "panel"];

        return (
          <StaggerItem key={item.href}>
            <Link
              href={item.href}
              data-doc-accent={item.icon ?? "panel"}
              className="docs-card group block h-full rounded-xl border p-5"
            >
              <div className="docs-card-icon mb-5 flex size-10 items-center justify-center rounded-lg border">
                <Icon className="size-5" />
              </div>
              <h3 className="m-0 text-base font-medium text-[#fcfdff]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#a1a4a5]">
                {item.description}
              </p>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

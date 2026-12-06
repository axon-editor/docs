import { notFound } from "next/navigation";
import {
  Braces,
  CheckCircle2,
  PackageCheck,
  Power,
  ServerCog,
  Wrench,
} from "lucide-react";
import { Screenshot } from "../../shared";
import { languageServers, type LanguageServerId } from "../model/languageServers";
import { InfoCard } from "./InfoCard";
import { ListBlock } from "./ListBlock";

const TYPE_SCRIPT_IMAGE = "/media/screenshots/captures/axon-capture-58.png";
const GO_IMAGE = "/media/screenshots/captures/axon-capture-57.png";
const DEFAULT_IMAGE = "/media/screenshots/captures/axon-capture-26.png";

function getImage(id: LanguageServerId): string {
  if (id === "typescript") return TYPE_SCRIPT_IMAGE;
  if (id === "go") return GO_IMAGE;
  return DEFAULT_IMAGE;
}

export function LanguageServerDoc({ id }: { id: LanguageServerId }) {
  const doc = languageServers[id];
  if (!doc) notFound();

  const image = getImage(id);

  const imageAlt = id === "typescript"
    ? "Axon TypeScript editor showing project-aware completion suggestions"
    : id === "go"
      ? "Axon Go editor showing language-server hover documentation"
      : `Axon Language Tools showing availability for ${doc.title} and other analyzers`;

  const imageCaption = id === "typescript"
    ? "TypeScript completion resolves workspace symbols and installed-package exports inside the active project."
    : id === "go"
      ? "Go hover resolves the declaration signature and package documentation through gopls."
      : `${doc.title} is managed through Language Tools alongside the rest of the workspace analyzer catalog.`;

  return (
    <div className="not-prose my-8 space-y-8">
      <div className="rounded-xl border border-white/[0.14] bg-[#0a0a0c] p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md border border-white/[0.14] bg-[#101012] text-[#fcfdff]">
            <ServerCog className="size-5" />
          </div>
          <div>
            <h2 className="m-0 text-lg font-medium text-[#fcfdff]">{doc.title}</h2>
            <p className="m-0 text-sm text-[#888e90]">{doc.server}</p>
          </div>
        </div>
        <p className="text-sm leading-6 text-[#fcfdff]/[0.86]">{doc.description}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <InfoCard icon={PackageCheck} label="Delivery" value={doc.delivery} />
          <InfoCard icon={Power} label="Activation" value={doc.activation} />
        </div>
      </div>

      <Screenshot src={image} alt={imageAlt} caption={imageCaption} />

      <ListBlock icon={CheckCircle2} title="Capabilities" items={doc.capabilities} />
      <ListBlock icon={Wrench} title="Setup" items={doc.setup} />
      <ListBlock icon={Braces} title="Troubleshooting" items={doc.troubleshooting} />
    </div>
  );
}

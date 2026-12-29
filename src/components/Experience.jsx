import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTimeline } from "../utils/useCatalog";
import Cover from "./Cover";
import HtmlRenderer from "./canvas/htmlReader";

// The catalog spells this type "Profesional". Accept either spelling.
const typeLabel = (type) => (type === "Profesional" ? "Professional" : type);

const Entry = ({ entry }) => {
  const links = entry.details?.likes?.filter((l) => l.name && l.url) || [];
  return (
    <li className="border-t border-line last:border-b">
      <details className="group">
        <summary className="grid cursor-pointer list-none grid-cols-[48px_1fr_24px] gap-x-4 py-6 md:grid-cols-[200px_56px_1fr_24px] md:gap-x-6 [&::-webkit-details-marker]:hidden">
          <span className="col-start-2 text-muted md:col-start-1 md:row-start-1 md:pt-1">{entry.date}</span>
          <span
            className="col-start-1 row-span-2 row-start-1 h-12 w-12 overflow-hidden rounded-lg md:col-start-2 md:row-span-1 md:h-14 md:w-14"
            style={{ background: entry.metadata?.iconBg }}
          >
            <Cover src={entry.metadata?.icon} className="h-full w-full !bg-transparent !object-contain p-1" />
          </span>
          <span className="col-start-2 md:col-start-3">
            <h3 className="text-xl underline-offset-4 group-hover:underline sm:text-2xl">{entry.title}</h3>
            <span className="block font-medium text-link">{entry.organization}</span>
            <span className="mt-1 block max-w-[64ch] text-muted">{entry.description}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className="col-start-3 row-start-1 transition-transform group-open:rotate-180 md:col-start-4 md:mt-1"
          />
        </summary>
        <div className="pb-8 md:pl-[304px]">
          <HtmlRenderer body={entry.details?.body} />
          {links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-4">
              {link.name}
            </a>
          ))}
        </div>
      </details>
    </li>
  );
};

export const Timeline = () => {
  const entries = useTimeline();
  const [type, setType] = useState("");
  const types = [...new Set((entries || []).map((e) => e.type).filter(Boolean))];

  return (
    <>
      <div className="mt-6 flex min-h-[44px] flex-wrap gap-2" role="group" aria-label="Filter the timeline">
        {entries &&
          ["", ...types].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={type === t ? "btn-solid" : "btn-quiet"}
            >
              {t ? typeLabel(t) : "All"}
            </button>
          ))}
      </div>
      <ul className="mt-8 min-h-[50vh]">
        {(entries || [])
          .filter((e) => !type || e.type === type)
          .map((e) => (
            <Entry key={`${e.title}-${e.date}`} entry={e} />
          ))}
      </ul>
    </>
  );
};

const Experience = () => (
  <section className="wrap py-12 md:py-20">
    <h1 className="title">Timeline</h1>
    <Timeline />
  </section>
);

export default Experience;

import { useEffect, useState } from "react";
import { Link, useLocation, useNavigationType, useSearchParams } from "react-router-dom";
import { countCategories, splitName, useProjects } from "../utils/useCatalog";
import Cover from "./Cover";

const Card = ({ project }) => {
  const { title, event } = splitName(project.name);
  return (
    <li>
      <Link to={`/projects/${project.id}`} className="group block">
        <div className="aspect-[16/10] overflow-hidden rounded-xl">
          <Cover
            src={project.image}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
        <h2 className="mt-3 text-xl underline-offset-4 group-hover:underline">{title}</h2>
        {event && <p className="text-link">{event}</p>}
        <p className="text-muted">{project.tags?.map((t) => t.name).join(", ")}</p>
      </Link>
    </li>
  );
};

const Projects = () => {
  const projects = useProjects();
  // Filters live in the URL, so a filtered list can be linked to and Back restores it.
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";
  const tag = params.get("tag") || "";

  // The URL updates slightly after a keystroke, so the search text is also kept here
  // and only re-read from the URL when the visitor navigates.
  const [name, setName] = useState(params.get("name") || "");
  const { key } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "REPLACE") setName(params.get("name") || "");
  }, [key]);

  const setFilters = (changes) => {
    const next = { category, tag, name, ...changes };
    setName(next.name);
    setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)), { replace: true });
  };

  const all = projects || [];
  const inCategory = all.filter((p) => !category || p.category === category);
  const tags = [...new Set(inCategory.flatMap((p) => p.tags?.map((t) => t.name) || []))].sort((a, b) =>
    a.localeCompare(b)
  );
  const shown = inCategory.filter(
    (p) => (!tag || p.tags?.some((t) => t.name === tag)) && p.name?.toLowerCase().includes(name.trim().toLowerCase())
  );

  return (
    <section className="wrap py-12 md:py-16">
      <h1 className="title">Projects</h1>
      <p className="mt-3 text-lg text-muted">Archive of my personal and collaborative work</p>

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-h-[44px] flex-wrap gap-2" role="group" aria-label="Category">
          {projects &&
            [["", all.length], ...countCategories(all)].map(([c, count]) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setFilters({ category: c, tag: "" })}
                className={category === c ? "btn-solid" : "btn-quiet"}
              >
                {c || "All"} <span className="font-normal opacity-75">{count}</span>
              </button>
            ))}
        </div>
        <div className="grid grid-cols-2 gap-2 lg:w-[400px]">
          <select
            id="tag"
            aria-label="Tag"
            className="field"
            value={tag}
            onChange={(e) => setFilters({ tag: e.target.value })}
          >
            <option value="">All tags</option>
            {tags.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <input
            id="name"
            type="search"
            aria-label="Search by name"
            placeholder="Search by name"
            className="field"
            value={name}
            onChange={(e) => setFilters({ name: e.target.value })}
          />
        </div>
      </div>

      {projects && shown.length === 0 ? (
        <div className="py-20">
          <p className="text-xl">No projects match these filters.</p>
          <button type="button" className="btn-solid mt-4" onClick={() => setFilters({ category: "", tag: "", name: "" })}>
            Show all projects
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid min-h-[60vh] content-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <Card key={p.id} project={p} />
          ))}
        </ul>
      )}
    </section>
  );
};

export default Projects;

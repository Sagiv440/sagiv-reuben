import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { splitName, useProjects } from "../utils/useCatalog";
import Cover from "./Cover";
import Gallery from "./Gallery";
import HtmlRenderer from "./canvas/htmlReader";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const projects = useProjects();

  if (!projects) return <div className="min-h-screen" />;

  const project = projects.find((p) => p.id === projectId);
  if (!project) {
    return (
      <section className="wrap py-20">
        <h1 className="title">Project not found</h1>
        <Link to="/projects" className="btn-solid mt-6">
          See all projects
        </Link>
      </section>
    );
  }

  const { title, event } = splitName(project.name);
  const { body, videos = [], images = [], likes = [] } = project.details || {};
  const links = likes.filter((l) => l.name && l.url);

  return (
    <article key={project.id}>
      <header className="bg-panel">
        <div className="wrap grid gap-8 py-8 md:py-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14">
          <div>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 font-medium text-link underline-offset-4 hover:underline"
            >
              <ArrowLeft size={20} aria-hidden="true" /> All projects
            </Link>
            <h1 className="title mt-4 break-words">{title}</h1>
            {event && <p className="mt-2 text-xl text-link">{event}</p>}
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
              <dt className="text-muted">Category</dt>
              <dd>
                <Link
                  to={`/projects?category=${encodeURIComponent(project.category)}`}
                  className="underline underline-offset-4"
                >
                  {project.category}
                </Link>
              </dd>
              <dt className="text-muted">Made with</dt>
              <dd>{project.tags?.map((t) => t.name).join(", ")}</dd>
            </dl>
            {links.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {links.map((link, i) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={i === 0 ? "btn-solid" : "btn bg-paper text-ink hover:bg-line"}
                    >
                      {link.name} <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Cover src={project.image} alt={title} eager className="aspect-[16/9] w-full rounded-xl" />
        </div>
      </header>

      <div className="wrap py-12 md:py-16">
        <div className={videos.length ? "grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16" : ""}>
          <HtmlRenderer body={body} />
          {videos.length > 0 && (
            <div className={`space-y-5 self-start ${videos.length === 1 ? "lg:sticky lg:top-24" : ""}`}>
              {videos.map((url, i) => (
                <iframe
                  key={url}
                  className="aspect-video w-full rounded-xl bg-panel"
                  src={url.replace("watch?v=", "embed/")}
                  title={`${title} video ${i + 1}`}
                  loading="lazy"
                  allowFullScreen
                />
              ))}
            </div>
          )}
        </div>
        {images.length > 0 && (
          <section className="mt-14">
            <h2 className="text-3xl">Gallery</h2>
            <Gallery images={images} name={title} />
          </section>
        )}
      </div>
    </article>
  );
};

export default ProjectDetails;

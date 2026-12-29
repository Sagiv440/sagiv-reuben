import { Link } from "react-router-dom";
import { MyImage } from "../assets";
import { countCategories, splitName, useProjects } from "../utils/useCatalog";
import Cover from "./Cover";
import Gear from "./Gear";
import { Timeline } from "./Experience";

const Hero = ({ projects }) => (
  <section className="on-brand relative overflow-hidden bg-brand text-deep">
    <div className="wrap relative grid md:min-h-[min(640px,calc(100vh-64px))] md:grid-cols-2 md:items-center">
      <div className="relative z-10 pb-6 pt-12 md:py-16">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl">Hi, I’m Sagiv</h1>
        <p className="mt-4 text-2xl font-medium leading-snug sm:text-3xl">Electronics engineer & developer</p>
        <p className="mt-4 max-w-[44ch] text-lg">
          Practical Electronics Engineer with a broad, multidisciplinary skill set across hardware, software, and
          systems.
        </p>
        <ul className="mt-8 flex min-h-[48px] flex-wrap gap-2">
          {countCategories(projects || []).map(([category, count]) => (
            <li key={category}>
              <Link
                to={`/projects?category=${encodeURIComponent(category)}`}
                className="btn bg-deep text-white hover:bg-white hover:text-deep"
              >
                {category} <span className="font-normal opacity-75">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Gear className="mx-auto -mb-[38%] w-[112%] max-w-none -translate-x-[5%] md:absolute md:-right-[8%] md:top-1/2 md:mb-0 md:w-[62%] md:max-w-[820px] md:-translate-y-1/2 md:translate-x-0" />
    </div>
  </section>
);

// Large tiles take 2x2 cells. Using (count % 4) of them fills a four-column grid with no holes.
const isLarge = (index, total) => {
  const block = Math.floor(index / 5);
  return block < total % 4 && index % 5 === (block % 2 ? 2 : 0);
};

const Highlights = ({ projects }) => {
  const items = projects?.filter((p) => p.highlight === true) || [];
  return (
    <section className="wrap py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="title">Highlights</h2>
        <Link to="/projects" className="btn-quiet">
          All {projects?.length} projects
        </Link>
      </div>
      <ul className="mt-8 grid min-h-[60vh] grid-flow-row-dense grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
        {items.map((project, i) => {
          const large = isLarge(i, items.length);
          const { title } = splitName(project.name);
          return (
            <li key={project.id} className={large ? "col-span-2 row-span-2" : ""}>
              <Link to={`/projects/${project.id}`} className="group flex h-full flex-col">
                <div
                  className={`relative overflow-hidden rounded-xl ${large ? "aspect-[16/10] md:aspect-auto md:flex-1" : "aspect-[4/3]"}`}
                >
                  <Cover
                    src={project.image}
                    className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <h3
                  className={`mt-2 truncate font-medium leading-normal underline-offset-4 group-hover:underline ${large ? "text-xl" : "text-base"}`}
                >
                  {title}
                </h3>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

const About = () => (
  <section className="bg-panel">
    <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[280px_1fr] md:gap-16 md:py-20">
      <img src={MyImage} alt="Sagiv Reuben" className="w-48 rounded-full md:w-full" />
      <div>
        <h2 className="title">About me</h2>
        <p className="mt-4 max-w-[60ch] text-lg sm:text-xl sm:leading-relaxed">
          I’m Sagiv Reuben, a Practical Electronics Engineer with a broad, multidisciplinary skill set developed through
          hands-on experience, curiosity, and a strong passion for building and understanding systems.
        </p>
        <Link to="/about" className="btn-solid mt-6">
          More about me
        </Link>
      </div>
    </div>
  </section>
);

const HomePage = () => {
  const projects = useProjects();
  return (
    <>
      <Hero projects={projects} />
      <Highlights projects={projects} />
      <About />
      <section className="wrap py-16 md:py-24">
        <h2 className="title">Timeline</h2>
        <Timeline />
      </section>
    </>
  );
};

export default HomePage;

import { Link } from "react-router-dom";
import { MyImage } from "../assets";

const AboutMe = () => (
  <section className="wrap grid items-start gap-10 py-12 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16 md:py-20">
    <img src={MyImage} alt="Sagiv Reuben" className="w-56 rounded-full md:w-full" />
    <div className="max-w-[62ch]">
      <h1 className="title">About me</h1>
      <p className="mt-6 text-lg">
        My name is Sagiv Reuben. From a young age, I was drawn to understanding how things work, taking apart
        mechanisms, studying their inner structures, and putting them back together. That curiosity naturally grew into a
        strong passion for computers, which I consider one of the most complex and fascinating machines ever created. On
        this website, you’ll find work from many disciplines within the world of computing from web and application
        development to systems, hardware, and more.
      </p>
      <p className="mt-4 text-lg">
        Today, that curiosity translates into building across multiple areas of computing — including web development,
        applications, systems, and more.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/projects" className="btn-solid">
          View projects
        </Link>
        <Link to="/experience" className="btn-quiet">
          See my timeline
        </Link>
      </div>
    </div>
  </section>
);

export default AboutMe;

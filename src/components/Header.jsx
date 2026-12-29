import { Link, NavLink } from "react-router-dom";
import { web_logo } from "../assets";

const links = [
  { to: "/projects", title: "Projects" },
  { to: "/experience", title: "Timeline" },
  { to: "/about", title: "About" },
];

const linkClass =
  "flex min-h-[44px] items-center rounded-lg px-2 text-[15px] font-medium underline-offset-8 decoration-2 hover:underline sm:px-3 sm:text-base";

const Header = () => (
  <header className="sticky top-0 z-40 bg-paper">
    <div className="wrap flex h-16 items-center justify-between">
      <Link to="/" className="flex min-h-[44px] items-center gap-3 text-lg font-semibold" aria-label="Sagiv Reuben, home">
        <img src={web_logo} alt="" className="h-10 w-10" />
        <span className="hidden sm:inline">Sagiv Reuben</span>
      </Link>
      <nav aria-label="Main" className="-mr-2 flex sm:-mr-3 sm:gap-1">
        {links.map(({ to, title }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `${linkClass} ${isActive ? "underline" : ""}`}>
            {title}
          </NavLink>
        ))}
        <button
          type="button"
          className={linkClass}
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        >
          Contact
        </button>
      </nav>
    </div>
  </header>
);

export default Header;

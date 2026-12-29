import { CONTACTS, EMAIL } from "../constants";

const Footer = () => (
  <footer id="contact" className="on-brand bg-brand text-deep">
    <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-20">
      <div>
        <h2 className="title">Let’s connect</h2>
        <p className="mt-3 max-w-[46ch] text-lg">
          Feel free to reach out or explore my work across different platforms.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-6 inline-block break-all text-xl font-medium underline decoration-2 underline-offset-8 hover:decoration-4 sm:text-3xl"
        >
          {EMAIL}
        </a>
      </div>
      <ul className="grid grid-cols-2 gap-x-10 md:text-right">
        {CONTACTS.map(({ label, url }) => (
          <li key={label}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-lg font-medium underline-offset-4 hover:underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm">© {new Date().getFullYear()} Sagiv Reuben</p>
    </div>
  </footer>
);

export default Footer;

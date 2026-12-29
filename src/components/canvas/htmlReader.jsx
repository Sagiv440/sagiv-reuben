// Catalog text uses blank paragraphs and leading <br> tags for spacing. The .rich styles handle spacing instead.
const tidy = (html = "") =>
  html.replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "").replace(/<p>(\s*<br\s*\/?>)+/gi, "<p>");

const HtmlRenderer = ({ body }) => <div className="rich" dangerouslySetInnerHTML={{ __html: tidy(body) }} />;

export default HtmlRenderer;

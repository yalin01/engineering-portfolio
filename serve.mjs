// Local preview using the built-in Node.js web server.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/ant-picnic.html", ["ant-picnic.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/content.js", ["content.js", "text/javascript; charset=utf-8"]],
  ["/artwork.js", ["artwork.js", "text/javascript; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/favicon.svg", ["favicon.svg", "image/svg+xml"]]
]);
const port = Number(process.env.PORT || 4173);
createServer(async (request, response) => {
  const entry = files.get((request.url || "/").split("?")[0]);
  if (!entry) {
    response.writeHead(404);
    response.end("Page not found");
    return;
  }
  try {
    const body = await readFile(fileURLToPath(new URL(entry[0], import.meta.url)));
    response.writeHead(200, { "Content-Type": entry[1] });
    response.end(body);
  } catch {
    response.writeHead(500);
    response.end("Unable to load page");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Portfolio preview: http://127.0.0.1:${port}`);
});

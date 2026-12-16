import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
	".html": "text/html; charset=utf-8",
	".js": "application/javascript; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".xml": "application/xml; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".ico": "image/x-icon",
	".woff2": "font/woff2",
	".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
	const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
	const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
	const candidate = path.join(OUT_DIR, safePath);

	if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
		return { filePath: candidate, status: 200 };
	}

	const indexCandidate = path.join(candidate, "index.html");
	if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
		return { filePath: indexCandidate, status: 200 };
	}

	const htmlCandidate = `${candidate}.html`;
	if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
		return { filePath: htmlCandidate, status: 200 };
	}

	return { filePath: path.join(OUT_DIR, "404.html"), status: 404 };
}

const server = http.createServer((req, res) => {
	const { filePath, status } = resolveFile(req.url || "/");
	const ext = path.extname(filePath).toLowerCase();
	const contentType = MIME_TYPES[ext] || "application/octet-stream";

	fs.readFile(filePath, (err, content) => {
		if (err) {
			res.writeHead(500);
			res.end("Internal Server Error");
			return;
		}
		res.writeHead(status, { "Content-Type": contentType });
		res.end(content);
	});
});

server.listen(PORT, "127.0.0.1", () => {
	console.log(`Static test server listening on http://127.0.0.1:${PORT}`);
});

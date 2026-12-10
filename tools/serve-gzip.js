// Statischer Server mit gzip für Text, wie GitHub Pages: node tools/serve-gzip.js <ordner> <port>
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const [dir, port] = [process.argv[2] || 'docs', +(process.argv[3] || 8791)];
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.json': 'application/json' };
http.createServer((q, r) => {
  let f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  if (!path.resolve(f).startsWith(path.resolve(dir)) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const ext = path.extname(f), body = fs.readFileSync(f), text = /html|css|javascript|svg|plain|xml|json/.test(T[ext] || '');
  const h = { 'Content-Type': T[ext] || 'application/octet-stream' };
  if (text && /gzip/.test(q.headers['accept-encoding'] || '')) { const z = zlib.gzipSync(body, { level: 9 }); h['Content-Encoding'] = 'gzip'; h['Content-Length'] = z.length; r.writeHead(200, h); return r.end(z); }
  h['Content-Length'] = body.length; r.writeHead(200, h); r.end(body);
}).listen(port, '127.0.0.1');

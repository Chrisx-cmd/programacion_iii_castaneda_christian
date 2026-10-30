import { createServer } from 'node:http';

const server = createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bienvenido a Imperium Motors\n');
  }
  else if (req.url === '/contacto') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Contacto Imperium Motors</h1><p>Escríbenos a christiam.castaneda@ute.edu.ec</p>');
  }
  else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>404 - Página no encontrada</h1><p>Revisa la dirección solicitada.</p>');
  }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Imperium Motors está disponible en http://127.0.0.1:3000');
});
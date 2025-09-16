const http = require('http');
const fs = require('fs');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/home') {
    fs.readFile('home.html', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write('neha');
      res.end(data);
    });

  } 
  else if (req.url === '/about') {
    fs.readFile('about.html', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });

  } 
  else if (req.url === '/contact') {
    fs.readFile('contact.html', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });

  } 
  else {
    fs.readFile('404.html', (err, data) => {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

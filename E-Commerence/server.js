const express = require('express');
const cors = require('cors');
const http = require('http');
const os = require('os');
const productsRouter = require('./routes/products');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mount routes
app.use('/products', productsRouter);

// Create HTTP server and log every request method and URL
const server = http.createServer((req, res) => {
	console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
	app(req, res);
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
	console.log(`Platform: ${os.platform()}`);
	console.log(`CPU cores: ${os.cpus().length}`);
});

module.exports = { app, server };


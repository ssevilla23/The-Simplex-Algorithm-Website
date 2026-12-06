import express from 'express'
const app = express()
const PORT = 8080

import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HTML_PATH = 'public/html/'
const CSS_PATH = 'public/css/'
const JS_PATH = 'public/js/'
const IMG_PATH = 'public/img/'

// HTML
app.get('/', (req, res) => res.sendFile(path.join(__dirname, HTML_PATH + 'problem.html')))
app.get('/problem.html', (req, res) => res.sendFile(path.join(__dirname, HTML_PATH + 'problem.html')))
app.get('/constraints.html', (req, res) => res.sendFile(path.join(__dirname, HTML_PATH + 'constraints.html')))
app.get('/result.html', (req, res) => res.sendFile(path.join(__dirname, HTML_PATH + 'result.html')))

// CSS
app.get('/navigation.css', (req, res) => res.sendFile(path.join(__dirname, CSS_PATH + 'navigation.css')))
app.get('/problem.css', (req, res) => res.sendFile(path.join(__dirname, CSS_PATH + 'problem.css')))
app.get('/constraints.css', (req, res) => res.sendFile(path.join(__dirname, CSS_PATH + 'constraints.css')))
app.get('/result.css', (req, res) => res.sendFile(path.join(__dirname, CSS_PATH + 'result.css')))

// JAVASCRIPT
app.get('/problem.js', (req, res) => res.sendFile(path.join(__dirname, JS_PATH + 'problem.js')))
app.get('/constraints.js', (req, res) => res.sendFile(path.join(__dirname, JS_PATH + 'constraints.js')))
app.get('/result.js', (req, res) => res.sendFile(path.join(__dirname, JS_PATH + 'result.js')))
app.get('/simplex.js', (req, res) => res.sendFile(path.join(__dirname, JS_PATH + 'simplex.js')))

// FAVICON IMG
app.get(['/favicon.png', '/favicon.ico'], (req, res) => res.sendFile(path.join(__dirname, IMG_PATH + 'simplex-favicon.png')))

// ERROR PAGE
app.use((req, res) => res.sendFile(path.join(__dirname, HTML_PATH + 'error.html')))

app.listen(PORT, () => console.log('Simplex Algorithm Server (Express) running at: https://localhost:8080'))
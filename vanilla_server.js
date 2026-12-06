import http from 'node:http'
import fs from 'node:fs'

const HTML_PATH = 'public/html/'
const CSS_PATH = 'public/css/'
const JS_PATH = 'public/js/'
const IMG_PATH = 'public/img/'

import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

http.createServer( (req, res) => {

    // ==============================================================
    // ----- CLIENT-SIDE HYPERTEXT MARKUP LANGUAGE (HTML) FILES -----
    // ==============================================================

    // Go to problem.html page
    if (req.url == '/' || req.url.includes('problem.html')) {
        console.log('Entered problem.html branch')
        res.setHeader('Content-Type', 'text/html')
        fs.readFile(HTML_PATH + 'problem.html', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading problem.html file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read problem.html file')
                res.statusCode = 200
                res.end(result)
            }
        })
        
    // Go to constraints.html page
    } else if (req.url.includes('constraints.html')) {
        console.log('Entered constraints.html branch')
        res.setHeader('Content-Type', 'text/html')
        fs.readFile(HTML_PATH + 'constraints.html', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading constraints.html file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read constraints.html file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Go to result page
    } else if (req.url.includes('result.html')) {
        console.log('Entered result.html branch')
        res.setHeader('Content-Type', 'text/html')
        fs.readFile(HTML_PATH + 'result.html', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading result.html file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read result.html file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // =============================================
    // ----- CLIENT SIDE JAVASCRIPT (JS) FILES -----
    // =============================================

    // Open problem javascript file
    } else if (req.url.includes('problem.js')) {
        console.log('Entered problem.js branch')
        res.setHeader('Content-Type', 'text/javascript')
        fs.readFile(JS_PATH + 'problem.js', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading problem.js file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read problem.js file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open constraints javascript file
    } else if (req.url.includes('constraints.js')) {
        console.log('Entered constraints.js branch')
        res.setHeader('Content-Type', 'text/javascript')
        fs.readFile(JS_PATH + 'constraints.js', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading constraints.js file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read constraints.js file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open result javascript file
    } else if (req.url.includes('result.js')) {
        console.log('Entered result.js branch')
        res.setHeader('Content-Type', 'application/javascript')
        fs.readFile(JS_PATH + 'result.js', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading result.js file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read result.js file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open simplex model javascript file
    } else if (req.url.includes('simplex.js')) {
        console.log('Entered simplex.js branch')
        res.setHeader('Content-Type', 'text/javascript')
        fs.readFile(JS_PATH + 'simplex.js', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading simplex.js file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read simplex.js file')
                res.statusCode = 200
                res.end(result)
            }
        })
    
    // ====================================================
    // ----- CLIENT SIDE CASCADING STYLE SHEETS (CSS) -----
    // ====================================================
    
    // Open problem css file
    } else if (req.url.includes('problem.css')) {
        console.log('Entered problem.css branch')
        res.setHeader('Content-Type', 'text/css')
        fs.readFile(CSS_PATH + 'problem.css', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading problem.css file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read problem.css file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open constraints css file
    } else if (req.url.includes('constraints.css')) {
        console.log('Entered constraints.css branch')
        res.setHeader('Content-Type', 'text/css')
        fs.readFile(CSS_PATH + 'constraints.css', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading constraints.css file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read constraints.css file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open result css file
    } else if (req.url.includes('result.css')) {
        console.log('Entered result.css branch')
        res.setHeader('Content-Type', 'text/css')
        fs.readFile(CSS_PATH + 'result.css', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading result.css file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read result.css file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Open navigation css file
    } else if (req.url.includes('navigation.css')) {
        console.log('Entered navigation.css branch')
        res.setHeader('Content-Type', 'text/css')
        fs.readFile(CSS_PATH + 'navigation.css', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading navigation.css file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read navigation.css file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // ================================================================
    // ----- FALLBACK ROUTES FOR ANY ERRORS OR UNEXPECTED RESULTS -----
    // ================================================================

    // Handles the favicon image for the website
    } else if (req.url.includes('favicon') || req.url == '/favicon.png') {
        console.log('Entered favicon.ico branch')
        res.setHeader('Content-Type', 'image/png')
        fs.readFile(IMG_PATH + 'simplex-favicon.png', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble loading simplex-favicon.png file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully loaded simplex-favicon.png file')
                res.statusCode = 200
                res.end(result)
            }
        })

    // Loads an error file if none of the html files could be read properly
    } else {
        console.log('Entered error.html branch')
        res.setHeader('Content-Type', 'text/html')
        fs.readFile(HTML_PATH + 'error.html', {'encoding': 'utf8'}, (err, result) => {
            if (err) {
                console.log(`Trouble reading error.html file: ${err}`)
                res.statusCode = 500
                res.end(result)
            } else {
                console.log('Successfully read error.html file')
                res.statusCode = 200
                res.end(result)
            }
        })
    }
}).listen(8080, () => {
    console.log('Simplex Algorithm Server (Vanilla Node.js) running at: https://localhost:8080')
})

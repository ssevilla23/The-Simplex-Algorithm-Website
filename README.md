# 🌐 The Simplex Algorithm Website

This project is a website that simulates the Simplex Algorithm. It serves as a interface for the users to easily interact with the algorithm's model. Users can input all real numbers for both the main expression and contraints, and there must be at least one variable in the problem for the model to solve.

This project was completed as a honors contract for Fall 2026 CSC 337: Web Programming. I was provided the simplex algorithm model by another student and then developed the website that hosts said model to be interacted with.

> [!IMPORTANT]
> This site only supports maximizing simplex algorithm problems.

## Getting Started

1. In order to run the website, ensure you have **[Node.js](https://nodejs.org)** installed on your computer (this will also installs `npm`). You can check if it is installed by running this in your terminal:
```bash
node -v
```

2. Download or clone this repository to your computer.
3. Open your terminal and navigate into the project folder:
```bash
cd path/to/your-project-folder
```

## Running the Website

You can run this website using either of the two included servers: the vanilla node server or express server. Both will work the same way. Choose one of the two options below:

### Option 1: Vanilla Node.js Server
Requires only Node.js (no extra packages needed).

1. Start the server:
```bash
node vanilla_server.js
```
2. Open your web browser and go to:
```text
http://localhost:8080
```

### Option 2: Express Server
Requires installing the Express package first.

1. Install express inside the project folder:
```bash
npm install express
```
2. Start the server:
```bash
node express_server.js
```
3. Open your web browser and go to:
```text
http://localhost:8080
```

## Credits & Acknowledgments

* **Website & Server Code:** Created by [Sevilla Smith](https://github.com/ssevilla23).
* **Model:** The Algorithm used in this project was created by [Liam Staudinger](https://github.com/LiamStaudinger) and can be found in their [repository](https://github.com/LiamStaudinger/SimplexResearch/tree/main).
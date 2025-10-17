# E-Commerence (Node API + React client)

Server (Node + Express)

- Start: from project root

  ```cmd
  npm install
  npm start
  ```

- Dev (with nodemon):

  ```cmd
  npm install
  npm run dev
  ```

Routes:
- GET /products - returns JSON array of products
- POST /products - accepts JSON { name, price }

Client (React, Vite)

cd client

```cmd
npm install
npm run dev
```

GitHub & VS Code steps (Windows cmd.exe)

1. Create a new Git repo and commit:

```cmd
cd d:\E-Commerence
git init
git add .
git commit -m "Initial commit: Node API + client scaffold"
```

2. Create repo on GitHub, then push (replace URL):

```cmd
git remote add origin https://github.com/<your-username>/<repo>.git
git branch -M main
git push -u origin main
```

3. Copy the repository URL and paste it into Bytexl as required.

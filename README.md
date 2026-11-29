# Backend Learning Journey

A collection of day-by-day exercises exploring backend development with
JavaScript, Node.js, Express, and MongoDB. The lessons build from basic HTTP
servers and data models toward a modular API with authentication and media
uploads. `Day-003` also includes a small React/Vite frontend.

Each numbered folder is a separate lesson snapshot, not one application with a
single root-level install command. Some folders are currently empty or contain
notes only; Git does not include empty directories in an upload.

## Repository layout

| Lessons | Contents |
| --- | --- |
| `Day-001`–`Day-006` | Introductory exercises, Express servers, a React/Vite example, and Mongoose model examples |
| `Day-007`–`Day-011` | Modular Express/Mongoose API foundations, authentication, and media-upload integrations |
| `Day-013`–`Day-018` | Continued API lessons covering routes, authentication, users, videos, and subscriptions |
| `Day-004` | Learning notes |

`Day-002` is maintained as its own Git repository and is intentionally excluded
from this repository's Git tracking. Keep it separate and upload it through its
own repository.

## Requirements

- [Node.js](https://nodejs.org/) and npm
- MongoDB for lessons that connect to a database
- A Cloudinary account for lessons that use media uploads

## Run a lesson

Choose a lesson and install its dependencies from that lesson's directory. For
example, to run the latest API lesson:

```powershell
cd Day-018
npm install
Copy-Item ..\example.env .env
# Edit .env with your local MongoDB and Cloudinary settings.
npm run dev
```

The API listens on port `7000` by default. `Day-018` loads configuration from
its local `.env` file. The root [`example.env`](./example.env) is a template for
this lesson; earlier lessons may use different variables or startup scripts.
Check the `scripts` section of the selected lesson's `package.json`.

To run the `Day-003` frontend and backend, open separate terminals:

```powershell
cd Day-003\backend
npm install
npm start
```

```powershell
cd Day-003\frontend
npm install
npm run dev
```

## Environment and secrets

- Copy `example.env` to the `.env` file expected by the lesson you are running.
- Replace every placeholder with your own local configuration.
- Keep `.env` files, API keys, database credentials, and token secrets private.
  The root `.gitignore` excludes them from this repository.
- Do not put real credentials in `example.env` or commit them to GitHub.

## Upload this collection to GitHub

Create an empty repository on GitHub, then run these commands from this
directory, replacing the URL with your repository's URL:

```powershell
git init
git add .
git commit -m "Add backend learning exercises"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

`Day-002` is deliberately left out by `.gitignore` because it has independent
Git history. Push it separately through its existing repository.

## sae5-01-front

## Project Presentation

### Introduction

WayFinder is a fully online treasure hunt playable application that allows you to easily join a game. The treasure hunts can then be played by several players simultaneously either alone or as a team ! It provides a smooth, **mobile-first** user interface built with **React**, **TypeScript**, and styled using **Bootstrap**, ensuring a responsive and accessible experience across all devices. Communicating seamlessly with a **Symfony / API Platform** back-end via a secure REST API, the front-end handles user authentication, interactive map or GPS positioning, real-time riddle solving, and live score tracking.

## Authors

| Name               | GitLab IDs       | Role       |
|--------------------|------------------|------------|
| Anonyme            | @anonyme         | Owner      |
| Anonyme            | @anonyme         | Maintainer |
| Sandjy Gaudin      | @gaud0055        | Maintainer |
| Anonyme            | @anonyme         | Maintainer |
| Anonyme            | @anonyme         | Maintainer |

## Tech Stack
- **Framework:** React 19 (TypeScript)
- **Bundler & Dev Server:** Vite
- **Routage:** Wouter
- **UI & Styles:** Bootstrap 5 et Bootstrap Icons
- **PWA & Utilitaires:** Vite PWA (Workbox), jsqr

### Code Quality Tools

To maintain high coding standards, we use:

* **[ESLint](https://eslint.org/)**: Linter for identifying and reporting on patterns found in ECMAScript/JavaScript code.
* **[Prettier](https://prettier.io/)**: An opinionated code formatter that enforces a consistent style.
* **[Stylelint](https://stylelint.io/):** A mighty, modern linter that helps you avoid errors and enforce conventions in your styles.
* **[Husky](https://typicode.github.io/husky/):** Modern native git hooks made easy to run scripts (like linters) before committing.

### Development Workflow (Agile)

The project follows an **Agile** methodology via **GitLab** to ensure code quality and feature tracking:
* **Backlog Management:** GitLab *Issues* are used to track tasks and bugs.
* **Branching Strategy:**
    * `main`: Stable protected production branch.
    * `feature/feature-name`: Development of new features.
    * `fix/bug-name`: Bug fixes.
* **Quality Assurance:** Every branch requires a **Merge Request (MR)**. A code review by another team member is mandatory before any fusion into the main branch.

## Installation

```
git clone https://iut-info.univ-reims.fr/gitlab/sore0012/sae5-01-front
```

First option to run the app :
```
npm install
```
```
npm run dev
```

Second option :
```
docker compose up -d
```

Then go to [localhost:5173](http://localhost:5173).

## NPM Scripts

Here is the list of available commands for project development and maintenance:

- ``npm run dev``: Starts the local development server using Vite.
- ``npm run build``: Runs TypeScript type checking (tsc -b), then compiles the application for production in the dist folder.
- ``npm run lint``: Lints JavaScript/TypeScript code using ESLint to detect errors.
- ``npm run fix``: Automatically fixes identifiable JavaScript/TypeScript code errors via ESLint. 
- ``npm run lint:css``: Lints CSS files located in public/css/ using Stylelint to detect style errors. 
- ``npm run fix:css``: Automatically fixes and formats CSS code in public/css/ according to Stylelint rules. 
- ``npm run preview``: Starts a local server to preview the production build generated in dist.
- ``npm run prepare``: Initializes the Husky directory and configuration for Git hooks (runs automatically during npm install).

### Accounts

| Type de compte | Email                   | Username    | Rôles            | Mot de passe |
|----------------|-------------------------|-------------|------------------|--------------|
| **Admin**      | `admin@example.com`     | `admin`     | `ROLE_ADMIN`     | mdp          |
| **User**       | `user@example.com`      | `user`      | `ROLE_USER`      | mdp          |
| **Conceptor**  | `conceptor@example.com` | `conceptor` | `ROLE_CONCEPTOR` | mdp          |
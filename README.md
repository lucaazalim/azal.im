# azal.im

Welcome to the source code of my personal website! 👋

The site is organized into the following sections:

- 🏠 **Homepage** – Showcasing my professional experience, education, awards, and projects.
- ✍️ **Blog** – A collection of articles I've written on software development and technology.
- ▶️ **Videos** – A curated list of my favorite YouTube videos across a variety of topics.
- 🎞 **Movies** – A catalog of movies and series I’ve watched in recent years, complete with my personal ratings.
- 🎓 **Academics** – An overview of my academic journey in Software Engineering, including completed courses, individual grades, and GPA.
- 💼 **Projects** – A showcase of personal and professional projects I've built.
- 📄 **Resume** – My resume, available for viewing and download.
- 📬 **Contact** – A form to get in touch with me directly.

---

## Technologies

This project is built using the following technologies:

- **Next.js** – A React framework for building server-rendered applications.
- **TypeScript** – A superset of JavaScript that adds static types.
- **Tailwind CSS v4** – A utility-first CSS framework for rapid UI development.
- **Shadcn/ui** – A component library for building beautiful UIs with Tailwind CSS.

In addition, the following libraries are used for specific functionalities:

- **Lucide** – A library for displaying icons.
- **Zod** – A TypeScript-first schema declaration and validation library.
- **TanStack Query** – A powerful data-fetching library for React.
- **React Hook Form** – A library for managing forms in React applications.
- **Shiki** – A library for syntax highlighting.

## Hosting

The site runs on **Cloudflare Workers** (worker `azal-im`), built with the
[OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). Every push to `main` is verified and then
deployed by `.github/workflows/ci.yml`. Almost everything is prerendered at build time, Open Graph images
included; only the contact form (`app/api/contact`) runs on the Worker. The movies page loads its list from `public/data/` (written before every build by `scripts/build-movies-data.ts`) and filters it in the browser.
The YouTube playlists are fetched at build time, so they refresh on every deploy. Run `npm run preview` to
build and serve the Worker locally, and `npm run deploy` to deploy by hand.

---

## Directory Structure

The project is organized into the following directories:

```text
app
└── _components
    └── ui
    (home)
    api
    └── contact
    blog
    academics
    movies
    videos
data
├── movies.json
├── movies-metadata.json
├── courses.json
├── projects.json
├── experiences.json
├── education.json
├── awards.json
├── resume.json
└── posts
lib
└── ...
public
└── ...
```

| Directory                   | Description                                             |
| --------------------------- | ------------------------------------------------------- |
| `app`                       | Root directory for Next.js application with app router. |
| `app/_components`           | Shared components used across multiple pages.           |
| `app/_components/ui`        | Shadcn/UI components.                                   |
| `app/(home)`                | Homepage components and layout.                         |
| `app/api`                   | API routes for server-side functionality.               |
| `app/blog`                  | Blog components, pages and layout.                      |
| `app/contact`               | Contact page components and layout.                     |
| `app/resume`                | Resume page components and layout.                      |
| `app/academics`             | Academics page components and layout.                   |
| `app/movies`                | Movies page components and layout.                      |
| `app/projects`              | Projects page components and layout.                    |
| `app/videos`                | Videos page components and layout.                      |
| `data`                      | Static data files.                                      |
| `data/movies.json`          | Movies and series data.                                 |
| `data/movies-metadata.json` | TMDB-enriched metadata for movies and series.           |
| `data/experiences.json`     | Professional experience (LinkedIn-style).               |
| `data/education.json`       | Education.                                              |
| `data/awards.json`          | Awards and recognitions.                                |
| `data/resume.json`          | Resume-only content (summary, skills, languages).       |
| `data/posts`                | MDX files for blog posts.                               |
| `scripts`                   | Standalone scripts, e.g. resume PDF generation.         |
| `lib`                       | Utility functions, types, and helper code.              |
| `public`                    | Public static assets like images.                       |

## License

This project is licensed under the [MIT License](./LICENSE.md).
You are free to use, modify, and distribute this code, provided that **proper credit is given** by linking back to the [original repository](https://github.com/lucaazalim/azal.im).

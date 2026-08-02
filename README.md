![Repository cover](image.png)

# A-Frame

A-Frame is an open-source, self-hostable Progressive Web App for the AniLiberty API. The project prioritizes performance, privacy, and long-term maintainability while staying as close as possible to modern web standards.

![issues count](https://img.shields.io/github/issues/maxqwars/a-frame)
![forks count](https://img.shields.io/github/forks/maxqwars/a-frame)
![stars count](https://img.shields.io/github/stars/maxqwars/a-frame)
![license badge](https://img.shields.io/github/license/maxqwars/a-frame)
![release date badge](https://img.shields.io/github/release-date/maxqwars/a-frame)
![contributors count](https://img.shields.io/github/contributors/maxqwars/a-frame)
![version badge](https://img.shields.io/github/package-json/v/maxqwars/a-frame)

## Features

- 📺 Full AniLiberty API support
- 📱 Installable Progressive Web App (PWA)
- 🌍 Multi-language interface
- 🎨 Light, dark, and system themes
- 🔌 Self-hostable with any static web server
- 🚫 No telemetry or advertisements
- 📦 Offline-ready architecture
- ⚡ Modern React + TypeScript architecture

## Philosophy

A-Frame embraces the capabilities of modern browsers instead of relying on server-side rendering. The project is designed to be fast, installable, self-hostable, and privacy-friendly while keeping its architecture simple and maintainable.

## Story

When React was still primarily a client-side UI library, this project started with a simple goal: to build a Progressive Web App that would provide the best possible experience for the AniLiberty (formerly AniLibria) API.

Today, A-Frame continues that vision. It is designed as a client-first application and has no plans to adopt Server-Side Rendering (SSR). Instead, the project focuses on delivering a fast, installable, and self-hostable web application that runs consistently across platforms while embracing modern web standards.

## Technologies

A-Frame is built with React and TypeScript and follows the Single Page Application (SPA) architecture. State management is powered by Redux Toolkit, providing a predictable and maintainable application structure.

The project also integrates a number of well-established open-source libraries to provide localization, Progressive Web App support, and a modern user experience.

The user interface is written in plain CSS using the BEM methodology, without relying on utility-first CSS frameworks. This approach keeps the styling simple, maintainable, and independent of third-party design systems.

Developer documentation is currently under development.

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/maxqwars/a-frame.git
cd a-frame
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

A-Frame is designed to be deployed as a static web application and can be served by any modern web server, such as Nginx, Apache, Caddy, or similar solutions.

> **Docker support is currently a Work in Progress (WIP).**
>
> Official Docker images and deployment examples will be provided in a future release.

## Roadmap

The project is under active development.

Current priorities include:

- Migration to Metaform 3
- Official Docker deployment
- Contributor documentation
- Improved offline support

## Contributing

Contributions, bug reports, feature requests, and discussions are always welcome.

If you'd like to contribute, please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.

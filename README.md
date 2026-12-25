# TFJ's Portfolio

Personal portfolio of TFJ

## Overview

This repository contains the source code for the personal portfolio of TFJ (thekoi.dev), built with React Router and React.

## Preview
![Main Page Preview](public/assets/socialPreview.png)
![About Me Page Preview](public/assets/aboutMePreview.png)

### Core Technologies
- **React Router**: Routing and production server.
- **React**: Component-based UI.
- **Tailwind CSS v4**: Utility-first styling.
- **shadcn/ui**: Component library.

## Requirements

- [Bun](https://bun.sh/) (1.3 or later)

## Getting Started

### Installation

```bash
bun install --frozen-lockfile
```

### Local Development

Start the development server:

```bash
bun run --bun dev
```

The development server prints its local URL on startup.

### Production Build

Build the production-ready site:

```bash
bun run --bun build
```

The output will be in the `build/` directory.

### Preview Build

Preview the production build locally:

```bash
bun run --bun start
```

## Scripts

| Script              | Description                                |
|:--------------------|:-------------------------------------------|
| `bun run dev`       | Starts the development server              |
| `bun run build`     | Builds the project for production          |
| `bun run start`     | Serves the production build                |
| `bun run format`    | Formats code using Prettier                |
| `bun run typecheck` | Generates route types and checks TypeScript |


## Testing

There are currently no automated tests configured for this project.

## Project Structure

```text
.
├── public/          # Static assets (images, fonts, etc.)
├── app/
│   ├── components/  # React and shadcn/ui components
│   ├── routes/      # React Router routes
│   └── app.css      # Global styles and accent colors
├── react-router.config.ts # React Router configuration
├── components.json  # shadcn/ui configuration
├── package.json     # Project dependencies and scripts
└── tsconfig.json    # TypeScript configuration
```

## License

This project is licensed under [MIT LICENSE](LICENSE)  

## Component Library (shadcn/ui)

This project uses `shadcn/ui` for its component library. Components are located in `app/components/ui`.

To add new components, use the shadcn CLI:

```bash
bunx shadcn@latest add [component-name]
```

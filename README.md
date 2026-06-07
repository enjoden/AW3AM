# Anime Warriors III Build Planner

A lightweight web application for viewing, and managing Anime Warriors III accessories.

## Features

* Build planning interface
* Accessory reference documentation
* Responsive web-based UI
* No backend
* Simple static deployment

## Project Structure

```text
AnimeWarriorsIII/
├── index.html          # Main landing page
├── accessories.md      # Accessory documentation and reference data
├── pages/
│   └── build.html      # Build planner page
└── js/
    └── navbar.js       # Shared navigation functionality
```

## Getting Started

### Prerequisites

A modern web browser such as:

* Chrome
* Edge
* Firefox
* Safari

### Running Locally

Clone the repository:

```bash
git clone https://github.com/enjoden/AW3AM.git
```

Navigate to the project directory:

```bash
cd AW3AM
```

Open `index.html` in your browser.

Alternatively, run a local development server:

```bash
# Python
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Pages

### Home

The main entry point for the application.

**File:** `index.html`

### Build Planner

Create and experiment with character builds.

**File:** `pages/build.html`

### Accessories Reference

Accessory information and documentation used by the planner.

**File:** `accessories.md`

## Deployment

Because this project is entirely static, it can be deployed to:

* GitHub Pages
* Netlify
* Vercel
* Cloudflare Pages
* Any standard web server

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a pull request.

## Disclaimer

Anime Warriors III and related assets, names, and trademarks belong to their respective owners. This project is an unofficial community-created tool and is not affiliated with or endorsed by the game's developers.

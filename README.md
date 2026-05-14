# SafePath Barbados — Prototype

A community safety and support platform for Barbados. This is an interactive prototype (PWA) that simulates the full app experience.

## Live Demo

**https://main.d3ewgljkftyfla.amplifyapp.com**

Open on your phone for the best experience. Add to home screen for a native app feel.

## Features

- **Safe Route** — Commute planner with illustrative road-level risk highlights via OpenStreetMap
- **Report It** — Anonymous incident reporting (car crash, power lines, fire, flooding, crime, hazards)
- **Find Your Path** — Career & support matching quiz (jobs, training, business support, mental health)
- **Get a Callback** — Request a callback from matched agencies (BIMAP, NISE, CASA)
- **Community Board** — Local jobs, events, and government notices

## Tech Stack

- Pure HTML / CSS / JavaScript (no framework)
- Leaflet.js + OpenStreetMap for mapping
- PWA with service worker (offline support, installable)
- Hosted on AWS Amplify

## Infrastructure

IaC in `infrastructure/` using OpenTofu:
- AWS Amplify App (static hosting with HTTPS + CDN)

## Deploy

```powershell
# Set AWS profile
$env:AWS_PROFILE="AdministratorAccess-585008066476"

# Deploy infrastructure
cd infrastructure
tofu init
tofu apply

# Package and deploy site
cd ..
Compress-Archive -Path index.html, styles.css, app.js, sw.js, manifest.json, icon.svg -DestinationPath deploy.zip -Force

# Then use AWS CLI to create-deployment, upload zip, and start-deployment
```

## Local Development

Just open `index.html` in a browser, or:

```bash
npx serve .
```

## License

MIT

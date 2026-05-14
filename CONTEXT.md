# SafePath Barbados — Project Context

This document captures everything needed to pick up where we left off.

---

## What This Is

A **community safety and support mobile web app** for Barbados. It's a clickable prototype (PWA) that simulates the full app experience — no backend, all hardcoded data. The goal is to let stakeholders and community members explore the concept and provide feedback before building the real thing.

**One-liner:** "The app your community would build if your community could code."

---

## Live URL

**https://main.d3ewgljkftyfla.amplifyapp.com**

- Hosted on AWS Amplify (account `585008066476`, us-east-1)
- Amplify App ID: `d3ewgljkftyfla`
- Branch: `main`

---

## Repo

**https://github.com/5Ar0n/safepath-barbados-prototype**

---

## Tech Stack

- Pure HTML / CSS / JavaScript (no framework)
- Leaflet.js + OpenStreetMap for mapping
- PWA with service worker (offline support, installable)
- AWS Amplify for hosting (HTTPS + CDN)
- OpenTofu IaC in `infrastructure/` folder

---

## Design

- **Color palette:** GovTech Barbados Design System colors
  - Background: deep navy blue (`#00164A`)
  - Primary accent: yellow (`#FFC726`)
  - Success: green (`#1FBF84`)
  - Danger: red (`#FF6B6B`)
  - Info: teal (`#30C0C8`)
  - Purple (badges): `#A962C7`
  - Borders: blue-tinted (`#003399`)
  - Text muted: blue-grey (`#99A8CC`)
- **Layout:** Mobile-first, full-screen, bottom tab navigation, card-based
- **On desktop:** Renders inside a phone frame
- **Design system reference:** https://github.com/govtech-bb/design-system (cloned locally in `design-system/`)

---

## Features (all simulated with hardcoded data)

### 1. Home Screen
- Greeting + location + "Community status: All clear" badge
- Cycling recent reports (7 slides × 2 reports each, rotates every 5 seconds)
- Quick actions: Safe Route + Report It (primary, large), Find Your Path + Community Board (secondary, smaller)

### 2. Safe Route
- From/To fields (hardcoded: Bridgetown → Warrens)
- Leaflet map with emoji circle markers (🚨🚗⚡🌊✓) showing incidents
- Cyan dashed route line
- Clickable markers with popup descriptions
- Risk key legend (green/yellow/red)
- "Get Walking Directions" button

### 3. Report It
- Emergency disclaimer (Police: 211, Fire: 311, Ambulance: 511)
- 2-column incident type grid (Car Crash, Power Lines, Bush Fire, Flooding, Crime, Other Hazard)
- Selected state: yellow border + checkmark badge
- Description textarea
- Photo upload (camera/gallery, preview with remove)
- Parish dropdown (all 11 parishes)
- Privacy notice (anonymous by default)
- Confirmation screen with reference number

### 4. Find Your Path
- 3-step quiz:
  1. Age range (single select)
  2. "What do you need most right now?" (multi-select checkboxes: steady work, skill/certificate, financial support, someone to talk to)
  3. Parish (all 11 parishes)
- Back button on each step
- Results: 3 matched programmes (BIMAP, NISE, CASA)
- "Get a Callback" flow with form + confirmation

### 5. Community Board
- Filterable tabs: All / Jobs / Events / Govt
- 6 hardcoded listings with category badges

---

## Deployment Process

```powershell
# Set AWS profile
$env:AWS_PROFILE="AdministratorAccess-585008066476"

# Package files
Compress-Archive -Path index.html, styles.css, app.js, sw.js, manifest.json, icon.svg -DestinationPath deploy.zip -Force

# Create deployment, upload, and start
$dep = aws amplify create-deployment --app-id d3ewgljkftyfla --branch-name main --region us-east-1 --output json | ConvertFrom-Json
Invoke-WebRequest -UseBasicParsing -Uri $dep.zipUploadUrl -Method PUT -InFile deploy.zip -ContentType "application/zip" | Out-Null
aws amplify start-deployment --app-id d3ewgljkftyfla --branch-name main --job-id $dep.jobId --region us-east-1
```

**Important:** Bump `CACHE_NAME` in `sw.js` with every deploy (currently `safepath-v4`) or mobile users will see stale cached content.

---

## Known Issues / Limitations

- **CloudFront blocked** on this AWS account — needs account verification via AWS Support before creating new CloudFront distributions. Amplify works fine as an alternative.
- **Service worker caching** — mobile users need to refresh twice or clear site data to see updates. Bumping the cache version in sw.js forces an update.
- **Amplify app limit** — account only allows 1 Amplify app. Using branches for variants.
- **Map coordinates** are approximate/illustrative — not aligned to actual road geometry.
- **All data is hardcoded** — no backend, no database, no real submissions.

---

## User Research Summary (4 participants)

| # | Age | Gender | Parish | Employed | Tech Savvy |
|---|-----|--------|--------|----------|------------|
| 1 | 21 | Male | St Michael | Yes (cash) | — |
| 2 | 18 | Male | Christ Church | Yes (weekends) | Yes |
| 3 | 19 | Male | Christ Church | Yes (cash) | Yes |
| 4 | 18 | Male | St George | No | No |

### Key findings:
- **4/4 would recommend** to a friend
- **Safe Route** and **Find Your Path** were the most liked features
- **1 usability concern:** "Not intuitive to work with" (P1, re: incident tracking)
- **1 accessibility concern:** "Might be difficult for person without internet/data" (P2)
- **1 feature request:** Add contact info in Find Your Path so users can reach out themselves, not just wait for callback (P3)
- **Strongest signal:** P4 (unemployed, not tech savvy, outside Bridgetown) — "When can I use this app? When can I have it?"

### Quotes:
- "It lets people know where the vibe is" — P3
- "People don't always know where to find jobs and don't know where I can find somewhere to get the skills I need — this helps" — P4
- "It's a good app to help people, save peoples lives" — P4
- "I like that I can help if I see something wrong" — P2

---

## Next Steps (not yet done)

- [ ] Decide on app name (candidates: Wunna, GroundUp, Village, LinkUp Bim)
- [ ] Open AWS Support case to unblock CloudFront (if needed)
- [ ] Add contact info to Find Your Path results (per P3 feedback)
- [ ] Consider offline-first improvements for low-data users (per P2 feedback)
- [ ] Improve incident reporting flow intuitiveness (per P1 feedback)
- [ ] Full structured user research report
- [ ] Connect to real backend (Lambda + DynamoDB) for actual submissions
- [ ] Integrate with real data sources (police data MOU, BGIS feed, jobs API)

---

## File Structure

```
safepath-prototype/
├── index.html          # Main app (all screens)
├── styles.css          # All styling (GovBB palette, mobile layout)
├── app.js              # Navigation, map, quiz, cycling reports, photo upload
├── sw.js               # Service worker (offline caching)
├── manifest.json       # PWA manifest
├── icon.svg            # App icon
├── infrastructure/     # OpenTofu IaC
│   ├── main.tf         # Amplify app + branch
│   ├── variables.tf
│   └── outputs.tf
├── .gitignore
└── README.md
```

---

## AWS Resources

| Resource | Value |
|----------|-------|
| AWS Account | `585008066476` |
| Region | `us-east-1` |
| SSO Profile | `AdministratorAccess-585008066476` |
| Amplify App ID | `d3ewgljkftyfla` |
| Live URL | `https://main.d3ewgljkftyfla.amplifyapp.com` |

---

## Related Repos

- **Design system:** https://github.com/govtech-bb/design-system (GovTech BB official)
- **HR Database Linktree:** https://github.com/5Ar0n/hr-database-linktree (separate project, same AWS account)

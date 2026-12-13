# SENTINELS-Safepath v1.3.1
A Predictive Safety Intelligence Platform designed to work in hybrid principle. (Both online as well as offline).

## Prepared:
The Predictive Safety Intelligence Platform was prepared by the SENTINELS Team.
- Barath Kumar Basker
- Dhanush H.
- Chiranjeevi B.
- Chiman Thirumurugan

## Features

- **Live Safety Score Dashboard (`index.html`):** Displays a `0–100` safety score, status badge, locality match details, and a dedicated refresh button (`#refresh-safety-btn`)[cite: 3].
- **Weighted Safety Scoring Engine (`script.js`):** Combines locality reference data (`publicSafetyReferenceData` with alias matching and Haversine nearest-location fallback) with OpenStreetMap infrastructure signals (street lighting, road surface/type, and nearby emergency services).
- **Route Safety Analysis (`routes.html`):** Geocodes start and destination locations via Nominatim and fetches driving directions via OSRM, with an offline fallback when network requests fail[cite: 2].
- **Zones, Threats & Local Persistence (`zones.html`, `threats.html`, `settings.html`):** Stores user-created safety zones, reported incidents, and theme settings in browser `localStorage`[cite: 2, 3].
- **Light & Dark Theme Support (`styles.css`):** Supports toggling between light and dark modes, including dark-mode styling and icon contrast adjustments[cite: 2, 5, 6].
- **SOS Workflow:** Supports vibration feedback (where supported), emergency message drafting, and mobile SMS (`112`) or desktop email fallback[cite: 2].

## Working on
We have designed the front-end for the most part, we are working on API integration and data's.

## API's used
- Leaflet
- Geolocation API
- Nominatim API
- Overpass API
- OSRM Routing API
- Web Storage API
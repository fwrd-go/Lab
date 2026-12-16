# FWRD LAB | Municipal Property Platform

Two separate applications adapted from existing functional FWRD portals, designed for reuse across jurisdictions.

- `resident/`: property discovery, program selection, planning, eligibility guidance and packet generation.
- `staff/`: inventory, GIS, work orders, case histories, filters and CSV exports.
- `lab-config.js`: jurisdiction label, office label, center, time zone, sample ZIP, district count and fictional inventory rows.
- `lab-data.js`: simulated data adapter (inventory, boundaries, historical records, geocoding and lookup fixtures).

## Run locally

Serve this directory using a local HTTP server (e.g. `python -m http.server 8000`) and open the root page. The portals also support static hosting. Mapping libraries, fonts and public basemap tiles require internet access.

## Adapt to another jurisdiction

Set the jurisdiction fields in `lab-config.js`; replace fixture rows and swap the simulated adapter for approved local public datasets. The four illustrative program pathways, purchase pricing, eligibility, scoring and PDF wording must be reviewed and configured for each jurisdiction before real deployment. Production adapters, permission controls, accessibility testing and validation are future development milestones.

All sample properties, records, boundaries and agency links are fictional. No official application or communication is submitted. No client repository history was copied. Original portals remain unchanged. Browser smoke testing is required before external evaluation.

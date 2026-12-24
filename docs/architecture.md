# Architecture and preservation boundaries

Static public site, investor/property models, Python property-research pipelines and Cloudflare workers. Research, donations and remote refresh are distinct trust boundaries; no live payments or data refresh are performed during standards checks.

Standards adoption adds engineering controls around the existing implementation. See README and existing architecture/product documentation for component-level details. Existing public routes, data formats, entry points, safety gates and deployments must remain compatible. Operational and full threat-model review are pending in docs/audit.md.

## Investor portal

The original investor dashboard controls entry. The December Camden study mounts inside that dashboard after it opens. It has no independent HTML route. The Charlotte site comparison and property pipeline remain separate and retain their own persistence, assumptions, and service boundaries.

- Keep the ordered slide paths, accessible transcripts, illustrative estimates and source links in sync when updating the published edition in investors/camden-data.js and investors/slides. All static assets are public.
- The pitch uses local assets per slide. Location research works without remote tiles or Leaflet. OpenStreetMap provides the online basemap. Distances describe proximity only.
- The browser model and share links are local to investors/camden.js. A link identifies the view and validated numeric assumptions. The existing portal code is never appended. Chrome and Safari users can copy a selectable link if the clipboard API is unavailable.
- The existing HTTP browser smoke suite covers the presentation, credit, return price, capacity, season, hotel, property, search, sharing and widths alongside the facility tools. Use the existing engineering checks. For a regression revert the portal commit through a normal reviewed change, leaving the dependency fix in place.

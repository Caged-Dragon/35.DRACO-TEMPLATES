# DRACO Templates — catalog backend

This backend provides read-only public template metadata (search, groups, sorting and bounded pagination). It does not receive credentials, user submissions or private data. The web gallery stays local-first: it renders 24 designs initially and appends further batches without sending searches over the network.

Deploy this folder as the root of a dedicated Vercel backend project using Node.js 22+, or explicitly integrate its routes into the existing Vercel application after testing. Endpoint: GET or HEAD /api/catalog?q=minimal&page=1&limit=24&sort=featured. Public responses have ETags and bounded CDN caching. Non-GET/HEAD requests and invalid query parameters are rejected.

Run npm test in BACKEND before deploying. The JSON snapshot must be regenerated from WEB/catalog.json whenever the design collection changes; the repository test detects divergence. No secret or paid service is required. A production deployment must be verified separately; committing this folder is not proof it is live.

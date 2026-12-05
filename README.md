# DRACO Templates

Canonical CAGED_DRAGON repository for product 35. This repository owns only this product; keep other products in their respective repositories.

## Layout

- `WEB/`: static gallery, catalog and preview assets.
- `BACKEND/`: catalog service.

## Development

Run `cd WEB` and `python -m http.server 8000` for local gallery preview. See [WEB/README.md](WEB/README.md) and [BACKEND/README.md](BACKEND/README.md).

## Release boundaries

Keep the existing template assets and screenshots; they are product content, not disposable build output.

Use the existing project-specific deployment settings, keep secrets outside Git, and verify production builds separately. All production changes target `main`.

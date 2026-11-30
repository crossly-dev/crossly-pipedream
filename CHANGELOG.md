# Changelog

This file follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.1] - 2026-11-30

### Fixed

- Add Tracking (0.0.2): `carrier` is required (the API refuses a request without one) and offers the common carriers; the `trackingUrl` prop is gone (the API never stored it); new optional `labelCost` (dollars, counted in net profit); spaces are stripped from the tracking number.
- Create / Update Inventory Item (0.0.2): removed `defaultDescription` and `defaultPrice`. Inventory items have no description or price (the API drops both); set them on the listing.
- Sources (0.0.2): removing a source no longer fails when its Crossly webhook was already deleted (a `404` on delete is ignored).
- Sources (0.0.2): signature check accepts any `v1=` in `Crossly-Signature`, so deliveries during a secret rotation (`t=..,v1=<previous>,v1=<current>`) verify; `t` and `v1` values are parsed strictly.

## [0.1.0] - 2026-11-27

### Added

- `crossly` app (`components/crossly/crossly.app.mjs`):
  - PAT auth (`$auth.api_key`) and dynamic options for listings, inventory, orders and offers
  - page/limit pagination
  - `429` retries that wait out `Retry-After`
  - readable error messages built from the `{ error: { code, message }, correlationId }` envelope
- 18 actions:
  - Account: Get Account
  - Listings: List, Get, Create (Crosspost), Update, Delist
  - Inventory: List, Get, Create, Update, Set Stock
  - Orders: List, Get, Update, Add Tracking
  - Sales and offers: List Sales, List Offers, Respond to Offer
- 21 instant sources, one per Crossly webhook event:
  - `sale.detected`
  - `order.*`
  - `refund.issued`
  - `return.*`
  - `listing.created` / `price_changed` / `delisted`
  - `inventory.quantity_changed`
  - `offer.*`
  - `message.received`
  - `connection.disconnected`
  - `automation.failed`

  They work as REST hooks through `POST`/`DELETE /v1/webhooks`. Each delivery's `Crossly-Signature` HMAC is verified, and events are deduplicated on the envelope id.
- CI (syntax check, eslint, component-shape validation, unit tests) and a tag-driven release with a build-provenance attestation.

[0.1.1]: https://github.com/crossly-dev/crossly-pipedream/releases/tag/v0.1.1
[0.1.0]: https://github.com/crossly-dev/crossly-pipedream/releases/tag/v0.1.0

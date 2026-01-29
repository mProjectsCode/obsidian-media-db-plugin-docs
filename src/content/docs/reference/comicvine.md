---
title: Comic Vine API
description: Comic book metadata from Comic Vine
---

The Comic Vine API offers metadata for comic books and graphic novels.

## Details

- **Website**: [comicvine.gamespot.com](https://comicvine.gamespot.com)
- **Supported formats**: comic books (volumes only)
- **Authentication**: Yes, API key required
- **Rate limiting**: 200 requests per resource, per hour. Velocity detection is implemented to prevent malicious use. Too many requests per second may result in temporary blocks.
- **SFW filter support**: No

## Authentication

Yes, by making an account [here](https://comicvine.gamespot.com/login-signup/) and going to the [api section](https://comicvine.gamespot.com/api/) of the site.

## Search by ID

The ID you need is the Comic Vine resource ID.

Please note that only volumes can be added, not separate issues.

### Finding the ID

1. Navigate to the comic page on Comic Vine
2. Look at the URL
3. The ID is the full resource identifier (includes type prefix)

### Example

For "Boule & Bill":

- URL: `https://comicvine.gamespot.com/boule-bill/4050-70187/`
- ID: `4050-70187`

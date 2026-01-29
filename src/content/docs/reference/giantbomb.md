---
title: Giant Bomb API
description: Game metadata for all platforms from Giant Bomb
---

The Giant Bomb API offers metadata for games across all platforms.

## Details

- **Website**: [giantbomb.com](https://www.giantbomb.com)
- **Supported formats**: games
- **Authentication**: Yes, API key required
- **Rate limiting**: 200 requests per resource, per hour. Velocity detection is implemented to prevent malicious use. Too many requests per second may result in temporary blocks.
- **SFW filter support**: No

## Authentication

Yes, by making an account [here](https://www.giantbomb.com/login-signup/)

## Search by ID

The ID you need is the Giant Bomb resource ID.

### Finding the ID

1. Navigate to the game page on Giant Bomb
2. Look at the URL
3. The ID is the full resource identifier (includes type prefix)

### Example

For "Dota 2":

- URL: `https://www.giantbomb.com/dota-2/3030-32887/`
- ID: `3030-32887`

**Note**: Include the full ID with the type prefix (e.g., `3030-`).

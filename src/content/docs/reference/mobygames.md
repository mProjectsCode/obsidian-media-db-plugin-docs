---
title: Moby Games API
description: Game metadata for all platforms
---

The Moby Games API offers metadata for games across all platforms, from retro to modern.

## Details

- **Website**: [mobygames.com](https://www.mobygames.com)
- **Supported formats**: games
- **Authentication**: Yes, API key required
- **Rate limiting**: 360 requests per hour (one every ten seconds). Requests should be made no more frequently than one per second.
- **SFW filter support**: No

## Important Notice

**As of September 2024, the API key is no longer free.**

Consider using [Giant Bomb](/obsidian-media-db-plugin-docs/reference/giantbomb/) or [Steam](/obsidian-media-db-plugin-docs/reference/steam/) as alternatives for game metadata.

## Authentication

Yes, by making an account [here](https://www.mobygames.com/user/register/).

## Search by ID

The ID you need is the Moby Games game ID.

### Finding the ID

1. Navigate to the game page on Moby Games
2. Look at the URL
3. The ID is the number in the URL path

### Example

For "Bioshock 2":

- URL: `https://www.mobygames.com/game/45089/bioshock-2/`
- ID: `45089`

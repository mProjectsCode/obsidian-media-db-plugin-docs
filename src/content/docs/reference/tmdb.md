---
title: TMDB API
description: The Movie Database API for movies and series
---

TMDB (The Movie Database) is an API that offers community editable metadata for movies and series.

## Details

- **Website**: [themoviedb.org](https://www.themoviedb.org/)
- **Supported formats**: series, movies
- **Authentication**: Yes, API key required
- **Rate limiting**: 50 requests per second
- **SFW filter support**: Yes

## Authentication

Yes, by making an account [here](https://www.themoviedb.org/signup) and getting your `API Key` (**not** `API Read Access Token`) [here](https://www.themoviedb.org/settings/api).

## Search by ID

TMDB uses its own internal ID system for movies and series.

### Finding the ID

1. Navigate to the movie or series page on TMDB
2. Look at the URL
3. The ID is the number in the URL path

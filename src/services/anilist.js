
const API_URL = 'https://graphql.anilist.co'

// Reusable anime fields
const ANIME_FIELDS = `
  id
  title {
    romaji
    english
    native
  }
  coverImage {
    large
    medium
  }
  bannerImage
  averageScore
  format
  episodes
  seasonYear
  season
  genres
  description
  status
  trailer {
    id
    site
  }
`

// Main API request function
async function requestAniList(query, variables = {}) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  })

  if (!response.ok) {
    throw new Error(`AniList API error: ${response.status}`)
  }

  const result = await response.json()

  if (result.errors?.length) {
    throw new Error(result.errors[0].message)
  }

  return result.data
}

// Get trending anime
export async function getTrendingAnime() {
  const query = `
    query {
      Page(page: 1, perPage: 12) {
        media(
          type: ANIME
          sort: TRENDING_DESC
          isAdult: false
        ) {
          ${ANIME_FIELDS}
        }
      }
    }
  `

  const data = await requestAniList(query)

  return data.Page.media
}

// Get popular anime
export async function getPopularAnime() {
  const query = `
    query {
      Page(page: 1, perPage: 12) {
        media(
          type: ANIME
          sort: POPULARITY_DESC
          isAdult: false
        ) {
          ${ANIME_FIELDS}
        }
      }
    }
  `

  const data = await requestAniList(query)

  return data.Page.media
}

// Search anime by name
export async function searchAnime(search, page = 1) {
  const query = `
    query ($search: String, $page: Int) {
      Page(page: $page, perPage: 18) {
        pageInfo {
          currentPage
          hasNextPage
        }
        media(
          search: $search
          type: ANIME
          sort: SEARCH_MATCH
          isAdult: false
        ) {
          ${ANIME_FIELDS}
        }
      }
    }
  `

  const data = await requestAniList(query, {
    search,
    page,
  })

  return {
    anime: data.Page.media,
    pageInfo: data.Page.pageInfo,
  }
}

// Get anime details
export async function getAnimeDetails(id) {
  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        ${ANIME_FIELDS}
        startDate {
          year
          month
          day
        }
        endDate {
          year
          month
          day
        }
        studios(isMain: true) {
          nodes {
            name
          }
        }
      }
    }
  `

  const data = await requestAniList(query, { id })

  return data.Media
}

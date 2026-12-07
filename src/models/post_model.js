/** @typedef {{ id: number, userId: number, title: string, body: string }} Post */

/** Maps an API payload (DTO) to the Post shape the app uses. */
export function toPost(dto) {
  return {
    id: dto.id,
    userId: dto.userId,
    title: dto.title,
    body: dto.body,
  }
}

/** Validates form input before it goes to the API. */
export function validatePostInput({ title, body }) {
  if (!title?.trim()) return 'Add a title.'
  if (!body?.trim()) return 'Add some content.'
  return null
}

/** Filters posts by a search query. */
export function filterPosts(posts, query) {
  const normalizedQuery = query?.trim().toLowerCase()
  if (!normalizedQuery) return posts

  return posts.filter((post) => {
    const title = post.title?.toLowerCase() ?? ''
    const body = post.body?.toLowerCase() ?? ''
    return title.includes(normalizedQuery) || body.includes(normalizedQuery)
  })
}
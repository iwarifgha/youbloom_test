import { http } from '@/core/api/http_client'
import { toPost } from '@/models/post_model'


export const postRepository = {
  async getAll() {
    const { data } = await http.get('/posts', { params: { _limit: 15 } })
    return data.map(toPost)
  },

  async create({ title, body, userId = 1 }) {
    const { data } = await http.post('/posts', { title, body, userId })
    return toPost(data)
  },

  async remove(id) {
    await http.delete(`/posts/${id}`)
  },

  async getById(id) {
    const { data } = await http.get(`/posts/${id}`)
    return toPost(data)
  },
}
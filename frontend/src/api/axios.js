import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000',
})

API.interceptors.request.use((config) => {
  const userId = localStorage.getItem('user_id')
  if (userId) {
    config.headers = config.headers || {}
    config.headers['x-user-id'] = userId
  }
  return config
})

export default API
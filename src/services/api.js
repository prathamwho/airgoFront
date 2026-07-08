const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok || payload.success === false) {
    const message = payload.message || `Request failed with status ${response.status}`
    throw new Error(message)
  }

  return payload.data ?? payload
}

export const airportApi = {
  search(query) {
    return request(`/airports/search?query=${encodeURIComponent(query)}`)
  },
}

export const flightApi = {
  search(payload) {
    return request('/flights/search', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  getFares(flightId, searchId) {
    const query = searchId ? `?searchId=${encodeURIComponent(searchId)}` : ''
    return request(`/flights/${encodeURIComponent(flightId)}/fares${query}`)
  },
}

export const bookingApi = {
  create(payload) {
    return request('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  savePassengers(bookingId, payload) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/passengers`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
  },
  getSeatMap(bookingId) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/seat-map`)
  },
  getAddOns(bookingId) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/add-ons`)
  },
  saveSelections(bookingId, payload) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/selections`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
  },
  applyPromo(bookingId, payload) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/promo`, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  createPaymentIntent(bookingId) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/payments/intent`, {
      method: 'POST',
    })
  },
  confirmPayment(bookingId, payload) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/payments/confirm`, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  getConfirmation(bookingId) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/confirmation`)
  },
  getTicket(bookingId) {
    return request(`/bookings/${encodeURIComponent(bookingId)}/ticket`)
  },
  getDashboard(userId = 1) {
    return request(`/bookings/dashboard?userId=${encodeURIComponent(userId)}`)
  },
}

export const authApi = {
  signIn(payload) {
    return request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  signUp(payload) {
    return request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
}

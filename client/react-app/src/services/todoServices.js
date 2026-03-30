const baseUrl = () => `${import.meta.env.VITE_API_URL ?? ''}/api/todos`

async function request(path, options = {}) {
  const { json, headers, ...init } = options
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      ...(json !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : init.body,
  })

  if (res.status === 204) return undefined

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `${res.status} ${res.statusText}`)
  }

  const ct = res.headers.get('content-type')
  if (ct?.includes('application/json')) return res.json()
  return res.text()
}

export function getTodos() {
  return request('')
}

export function getTodoById(id) {
  return request(`/${encodeURIComponent(id)}`)
}

export function createTodo(body) {
  return request('', { method: 'POST', json: body })
}

export function updateTodo(id, body) {
  return request(`/${encodeURIComponent(id)}`, { method: 'PATCH', json: body })
}

export function deleteTodo(id) {
  return request(`/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

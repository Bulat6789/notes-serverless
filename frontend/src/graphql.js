import { GRAPHQL_URL } from './config.js'
import { getAccessToken } from './auth.js'

export async function gql(query, variables = {}) {
  const token = getAccessToken()
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables }),
  })
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`)
  const data = await res.json()
  if (data.errors?.length) throw new Error(data.errors[0].message)
  return data.data
}

export const NotesQuery = `
  query Notes { notes { id title body createdAt } }
`

export const NoteAddMutation = `
  mutation AddNote($id: ID!, $title: String!, $body: String!) {
    addNote(id: $id, title: $title, body: $body) { id title body createdAt }
  }
`

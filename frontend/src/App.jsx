import { useEffect, useState } from 'react'
import { login, logout, handleCallback, isLoggedIn } from './auth.js'
import { gql, NotesQuery, NoteAddMutation } from './graphql.js'

export default function App() {
  const [authed, setAuthed] = useState(isLoggedIn())
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')

  async function loadNotes() {
    try {
      const data = await gql(NotesQuery)
      setNotes(data.notes || [])
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => {
    (async () => {
      try {
        if (new URLSearchParams(window.location.search).has('code')) {
          await handleCallback()
          setAuthed(true)
        }
        if (isLoggedIn()) await loadNotes()
      } catch (e) {
        setError(e.message)
      }
    })()
  }, [])

  async function addNote(e) {
    e.preventDefault()
    try {
      await gql(NoteAddMutation, { id: crypto.randomUUID(), title, body })
      setTitle('')
      setBody('')
      await loadNotes()
    } catch (err) {
      setError(err.message)
    }
  }

  function onLogout() {
    logout()
    setAuthed(false)
    setNotes([])
  }

  return (
    <div className="container">
      <h1>Notes (serverless)</h1>
      {error && <p className="error">Ошибка: {error}</p>}

      {!authed ? (
        <button onClick={login}>Войти</button>
      ) : (
        <>
          <button onClick={onLogout}>Выйти</button>
          <form onSubmit={addNote}>
            <input placeholder="Заголовок" value={title}
                   onChange={(e) => setTitle(e.target.value)} required />
            <textarea placeholder="Текст" value={body}
                      onChange={(e) => setBody(e.target.value)} required />
            <button type="submit">Добавить заметку</button>
          </form>
          <ul>
            {notes.map((n) => (
              <li key={n.id}>
                <strong>{n.title}</strong>
                <p>{n.body}</p>
                <small>{n.createdAt}</small>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

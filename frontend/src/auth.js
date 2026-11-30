import {
  COGNITO_CLIENT_ID, REDIRECT_URI, SCOPES, TOKEN_URL, LOGIN_URL_BASE,
} from './config.js'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'

function randomString(len) {
  const arr = crypto.getRandomValues(new Uint8Array(len))
  return Array.from(arr, (b) => CHARS[b % CHARS.length]).join('')
}

function b64urlUnpadded(bytes) {
  let s = ''
  bytes.forEach((b) => { s += String.fromCharCode(b) })
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
  return new Uint8Array(buf)
}

export function getAccessToken() {
  return sessionStorage.getItem('access_token') || ''
}

export function isLoggedIn() {
  return !!getAccessToken()
}

export function logout() {
  sessionStorage.removeItem('access_token')
}

export async function login() {
  const verifier = randomString(64)
  const challenge = b64urlUnpadded(await sha256(verifier))
  const state = randomString(16)

  sessionStorage.setItem('pkce_verifier', verifier)
  sessionStorage.setItem('oauth_state', state)

  const params = new URLSearchParams({
    client_id: COGNITO_CLIENT_ID,
    response_type: 'code',
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
  })
  window.location.href = `${LOGIN_URL_BASE}?${params.toString()}`
}

export async function handleCallback() {
  const params = new URLSearchParams(window.location.search)
  const code = params.get('code')
  const state = params.get('state')
  if (!code) return false

  if (state !== sessionStorage.getItem('oauth_state')) {
    throw new Error('OAuth state mismatch')
  }

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: COGNITO_CLIENT_ID,
    code,
    redirect_uri: REDIRECT_URI,
    code_verifier: sessionStorage.getItem('pkce_verifier'),
  })

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!res.ok) throw new Error(`Token exchange failed: HTTP ${res.status}`)

  const data = await res.json()

  // ВАЖНО: для AppSync + Cognito User Pools нужен ID Token
  sessionStorage.setItem('access_token', data.id_token)

  const cleanPath = window.location.pathname.replace(/callback(\.html)?$/, '')
  window.history.replaceState(null, '', cleanPath)
  return true
}

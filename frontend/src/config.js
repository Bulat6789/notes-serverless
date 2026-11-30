const env = import.meta.env

export const APPSYNC_API_ID = env.VITE_APPS_API_ID || ''
export const COGNITO_CLIENT_ID = env.VITE_CLIENT_ID || ''

// В S3-сборке задаётся VITE_REDIRECT_URI (callback.html), в dev — текущий origin
export const REDIRECT_URI =
  env.VITE_REDIRECT_URI || `${window.location.origin}/callback`

export const SCOPES = ['openid', 'profile', 'email', 'notes/read', 'notes/write'].join(' ')

export const GRAPHQL_URL = `/v1/apis/${APPSYNC_API_ID}/graphql`
export const TOKEN_URL = '/cognito-idp/oauth2/token'
export const LOGIN_URL_BASE = '/cognito-idp/login'

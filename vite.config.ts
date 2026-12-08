import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Content Security Policy for the production build. GitHub Pages cannot set response headers,
// so it is injected as a <meta> tag. It only allows this site's own scripts and only lets the
// page talk to Binance (market data) and the two AI providers (bring-your-own-key System E),
// so injected code could neither run nor send a stored API key anywhere else.
// Build-only: the Vite dev server relies on inline scripts for hot reload.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  'connect-src https://fapi.binance.com wss://fstream.binance.com https://api.anthropic.com https://api.openai.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
        injectTo: 'head-prepend',
      },
      { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), contentSecurityPolicy()],
  // GitHub Pages serves this project from https://<user>.github.io/crypto-market-intel/,
  // not the domain root, so the production build needs every asset path prefixed accordingly.
  // Local dev keeps serving from '/' so `npm run dev` URLs stay unchanged.
  base: command === 'build' ? '/crypto-market-intel/' : '/',
}))

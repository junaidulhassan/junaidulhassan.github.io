import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile, site } from './src/data/profile.js'

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Fills the %TOKENS% in index.html from src/data/profile.js, so the page
// metadata and the visible content share one source.
function siteMetadata() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    url: site.url,
    email: `mailto:${profile.email}`,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'National University of Modern Languages',
    },
    sameAs: [profile.github, profile.linkedin, profile.googleScholar].filter(Boolean),
  }

  const tokens = {
    '%NAME%': escapeHtml(profile.name),
    '%TITLE%': escapeHtml(site.title),
    '%DESCRIPTION%': escapeHtml(site.description),
    '%URL%': escapeHtml(site.url),
    '%IMAGE%': escapeHtml(site.image),
    '%EMAIL%': escapeHtml(profile.email),
    '%CV%': escapeHtml(profile.cv.file),
    '%STRUCTURED_DATA%': JSON.stringify(structuredData).replaceAll('<', '\\u003c'),
  }

  return {
    name: 'site-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        Object.entries(tokens).reduce((out, [token, value]) => out.replaceAll(token, () => value), html),
    },
  }
}

export default defineConfig({
  // The repository is a user site (junaidulhassan.github.io), served from the root.
  base: '/',
  plugins: [siteMetadata(), react(), tailwindcss()],
})

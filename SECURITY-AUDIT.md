# Security Audit -- Landscaping (Verdant Earth)

**Date:** 2026-08-03
**Project path:** `Portfolio/Landscaping/`
**Framework:** React 18.3.1 + Vite 6.0.3 + TypeScript 5.6.3 + TailwindCSS 3.4.16

---

## 1. Secrets and Credentials Scan

| Check | Result |
|---|---|
| API keys / tokens | Clean -- none found |
| Hardcoded passwords | Clean -- none found |
| Real email addresses | Clean -- fictional demo data only (`hello@verdantearth.com`) |
| Real phone numbers | Clean -- fictional demo number (`(914) 555-0147`) |
| Environment variables | Clean -- zero uses of `import.meta.env` or `process.env` |

## 2. Dependency Audit

| Dependency | Version | Risk |
|---|---|---|
| react | ^18.3.1 | Low |
| react-dom | ^18.3.1 | Low |
| framer-motion | ^11.15.0 | Low |
| gsap | ^3.12.5 | Low |
| @studio-freight/lenis | ^1.0.42 | Low |
| react-icons | ^5.4.0 | Low |
| three | ^0.170.0 | Low -- rendering only |
| @react-three/drei | ^9.114.3 | Low |
| @react-three/fiber | ^8.17.10 | Low |
| vite | 6.0.3 | Low -- current |
| typescript | 5.6.3 | Low -- current |
| tailwindcss | 3.4.16 | Low -- current |

**Audit command:** `npm audit --audit-level=high`

## 3. Security Headers (Vite Dev Server)

| Header | Value | Status |
|---|---|---|
| X-Content-Type-Options | nosniff | Configured |
| X-Frame-Options | DENY | Configured |
| Referrer-Policy | strict-origin-when-cross-origin | Configured |
| Permissions-Policy | camera=(), microphone=(), geolocation=() | Configured |
| Content-Security-Policy | -- | **Missing** |
| Strict-Transport-Security | -- | **Missing** (not applicable to dev server) |

**Note:** Headers are only applied to the Vite dev server. No production header injection mechanism exists. This is the only project that configures `preview.port` in vite.config.ts.

## 4. Form Security (Contact.tsx)

| Measure | Status |
|---|---|
| HTML5 input constraints | type="email", type="tel", maxLength, required, pattern |
| Client-side validation | State-based `validate()` with inline error messages |
| Email regex validation | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| Phone pattern | `[\d\s\-\+\(\)]{7,20}` (optional field) |
| Honeypot anti-bot | Hidden field with `tabIndex={-1}`, off-screen positioning |
| Submit cooldown | 3-second button disable after submit (4-second auto-reset) |
| Success state | Button text changes to "Message Sent!" with FaLeaf icon |
| Input sanitization | maxLength=100 on name/email, 20 on phone, 500 on message |

## 5. Code-Level Security

| Check | Result |
|---|---|
| dangerouslySetInnerHTML | Clean -- zero uses |
| eval() | Clean -- zero uses |
| document.write() | Clean -- zero uses |
| innerHTML usage | Clean -- zero uses |
| localStorage / sessionStorage | Clean -- zero uses |
| XSS via URL params | Clean -- no `useSearchParams` usage |

## 6. Build and Source Protection

| Measure | Status |
|---|---|
| Sourcemaps disabled in production | `sourcemap: false` |
| .gitignore covers .env* | Yes |
| .gitignore covers dist/ | Yes |
| .gitignore covers node_modules/ | Yes |
| TypeScript strict mode | Enabled via `tsc` build step |

## 7. Recommendations

1. **Add Content-Security-Policy header** -- The only missing security header.
2. **Add production header deployment** -- Use `vite-plugin-html` or deployment config.
3. **Evaluate Three.js necessity** -- If 3D rendering is not critical to the landscaping site, removing `three`, `@react-three/drei`, and `@react-three/fiber` would reduce the attack surface.
4. **Standardize lenis package** -- Consider switching from `@studio-freight/lenis` to the standard `lenis` package.

---

**Overall Risk Level: LOW**

Verdant Earth is a static brochure site with current dependency versions. The contact form has thorough validation including honeypot, cooldown with auto-reset, and inline errors. The site collects project inquiry information but all is fictitious demo data. The Three.js 3D dependencies add some supply-chain surface area; if unused, they should be removed.

# 06 — Security, Headers & Infrastructure Posture

## 1. HTTP Response Security Headers

In `next.config.ts`, custom security headers are configured across all routes (`/(.*)`):

```ts
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};
```

### Evaluation:
- **`X-Frame-Options: DENY`**: Successfully mitigates Clickjacking attacks by prohibiting embedding within `<iframe>` elements.
- **`X-Content-Type-Options: nosniff`**: Prevents MIME-confusion attacks and malicious executable sniffing.
- **`Strict-Transport-Security (HSTS)`**: Configured with a 1-year max age, subdomains included, and preload flag. Ensures encrypted HTTPS transport across browsers.
- **`Permissions-Policy`**: Restricts unused hardware capabilities (camera, microphone, geolocation), hardening device privacy.

### Recommended Enhancement:
- **Content-Security-Policy (CSP):** The application currently lacks an explicit `Content-Security-Policy` header. For enhanced protection against XSS (Cross-Site Scripting) and data injection, an appropriate CSP policy should be introduced (accommodating Next.js inline scripts and external fonts).

---

## 2. Dependency Risk Assessment

An inspection of `package.json` reveals:
- **Runtime Dependencies:** 8 packages (`framer-motion`, `gsap`, `lenis`, `next`, `react`, `react-dom`).
- **Dev Dependencies:** 8 packages (`@tailwindcss/postcss`, `sharp`, `tailwindcss`, `typescript`, `@types/*`, `eslint*`).

### Health Factors:
- Dependencies are tightly focused. No bloatware or unvetted micro-libraries.
- Sharp is installed in dev dependencies, providing native image manipulation bindings.
- React 19.2 and Next.js 16.3 are actively aligned.

---

## 3. Environment & Sensitive Data Safeguards

- Inspection confirmed that no `.env`, `.env.local`, or secret credentials are committed to the source repository.
- `.gitignore` correctly ignores `.env*`, `.next/`, `node_modules/`, and build artifacts.
- No third-party API tokens, database connection strings, or private emails are hardcoded in the codebase.

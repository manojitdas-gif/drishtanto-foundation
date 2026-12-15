# Security Summary

**Reviewed Files**: `index.html`, `src/App.tsx`, `src/index.css`, `src/data/foundationData.ts`, `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/CareAndFacilities.tsx`, `src/components/GallerySection.tsx`, `src/components/CredentialsSection.tsx`, `src/components/ContactLocationSection.tsx`, `src/components/FooterAndMobileBar.tsx`, `src/components/ResilientImage.tsx`, `src/components/BilingualBlock.tsx`, `src/components/BrandIcons.tsx`
**Issues Resolved**: 0

### Safeguards Verified

| Surface / Control | Verification Summary |
| --- | --- |
| Secret & Key Hygiene | No API keys, database credentials, or secrets appear anywhere in client source files or `.env.example` |
| XSS & DOM Rendering | Zero `dangerouslySetInnerHTML`, `eval`, or raw HTML injection sinks; React JSX text binding used across all copy and user-supplied enquiry previews |
| Outbound Links & URLs | All external `_blank` links (`wa.me`, Facebook, Google Maps, verification PDFs) enforce `rel="noopener noreferrer"`; WhatsApp and `mailto:` parameters are sanitized with `encodeURIComponent()` |
| Input Validation | Client enquiry form enforces length bounds (`maxLength`), name/phone digit checks, email format validation, past-date rejection (`min={todayIso}`), and explicit consent |
| Dependency Security | Audited dependencies — 0 known vulnerabilities |

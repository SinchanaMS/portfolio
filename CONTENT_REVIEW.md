# Content Review Checklist

This document tracks content that requires verification before the portfolio can be published.

## Personal Information

| Item | Status | Notes |
|------|--------|-------|
| Full name | **MISSING** | Update `siteConfig.name` in `src/content/site.ts` |
| Email address | **MISSING** | Update `siteConfig.links.email` in `src/content/site.ts` |
| LinkedIn URL | **MISSING** | Update `siteConfig.links.linkedin` in `src/content/site.ts` |
| GitHub URL | **MISSING** | Update `siteConfig.links.github` in `src/content/site.ts` |
| Resume PDF | **MISSING** | Add PDF to `public/` and update `siteConfig.links.resume` |

## Experience - Arrowhead AI

| Item | Status | Notes |
|------|--------|-------|
| Employment dates | **NEEDS VERIFICATION** | Currently shows placeholder |
| Job title accuracy | **NEEDS VERIFICATION** | "Founding Software Engineer" |
| Flow DSL editor ownership | **VERIFIED** | Sole frontend engineer; see Voice AI Platform section |
| RBAC implementation | **NEEDS VERIFICATION** | Scope of contribution |
| Next.js website | **NEEDS VERIFICATION** | Confirm performance improvement claims |

## Experience - Zeda.io

| Item | Status | Notes |
|------|--------|-------|
| Employment dates | **NEEDS VERIFICATION** | Currently shows placeholder |
| Job title accuracy | **NEEDS VERIFICATION** | "Software Engineer" |
| Specific integrations | **NEEDS VERIFICATION** | PRD mentions Intercom, Slack, Jira, Google, Gong, HubSpot, Salesforce |
| Scope of contributions | **NEEDS VERIFICATION** | Individual vs team work |

## Project - Voice AI Configuration & Testing Platform

Case study: `src/pages/case-studies/VoiceAIPlatformPage.tsx` at `/work/voice-ai-platform`.

**Confidentiality policy.** The company (Arrowhead AI) may be named; the internal product name may not appear anywhere public (copy, diagrams, filenames, routes). Describe frontend capabilities and engineering decisions at a high level. Do not include operational metrics beyond the two approved figures, internal workflows or processes, how configuration changes reach sessions, diff/versioning backend details, schemas, APIs, protocols, region names or permission models.

| Item | Status | Notes |
|------|--------|-------|
| Ownership & role | **VERIFIED** | Founding engineer, sole frontend engineer, built the application from scratch |
| Previous process | **GENERALISED** | Described only as a fragmented process across separate tools |
| Configuration editor | **GENERALISED** | Structured interface; configuration format pre-existed; Fig. 2 is purely conceptual |
| Voice testing | **VERIFIED** | Browser voice testing over WebRTC with live transcript and event activity |
| Versioning | **GENERALISED** | Frontend for comparison, review, promotion and safeguards; comparison data from existing services |
| Platform scale | **VERIFIED** | Only 10+ prompt engineers and 60–80 live campaigns, labelled as operational context. No call volumes: the platform supported the engineers configuring and testing campaigns and did not handle production calls |
| Region-aware behaviour / RBAC | **GENERALISED** | Mentioned in one line; frontend RBAC integration only |
| Narrative length | **DONE** | ~340 words; six conceptual HTML/CSS diagrams; no screenshots or mockups |

### Still to resolve

- `src/content/experience.ts` (Experience section) still contains operational metrics ("60–80 live campaigns", "up to 30K calls per campaign per day", "hundreds of users") and more specific descriptions than the case study. Not changed in the confidentiality revision.
- The company website bullet in `experience.ts` ("Next.js 15", "Lighthouse score of ~90") still needs verification.
- Earlier git commits contain the internal product name and earlier, more detailed drafts. If the repository is public, they are visible in history.

## Project - Advanced DataTable

| Item | Status | Notes |
|------|--------|-------|
| Project completeness | **NEEDS VERIFICATION** | Which features are implemented? |
| Performance benchmarks | **NOT INCLUDED** | No measurements added yet |
| Demo/repo link | **MISSING** | Confirm if can be public |

## Project - Within

| Item | Status | Notes |
|------|--------|-------|
| Feature completion status | **DRAFT** | Listed as in-progress |
| Screenshot permissions | **PENDING** | Need actual app screenshots |
| Firebase integration details | **NEEDS VERIFICATION** | Security rules implementation |

## Skills

| Category | Status | Notes |
|----------|--------|-------|
| All listed skills | **NEEDS VERIFICATION** | Confirm comfort level with each |
| Frameworks/libraries | **NEEDS VERIFICATION** | Remove if not interview-ready |

## Assets Required

- [ ] Professional photo or avatar (optional)
- [ ] Project screenshots for DataTable demo
- [ ] Project screenshots for Within app
- [ ] Diagrams for case studies
- [ ] Resume PDF file
- [ ] Social sharing image (OG image)

## Before Publishing

1. Verify all employment dates and titles
2. Confirm individual contribution scope for each project
3. Remove or update placeholder content
4. Add verified contact information
5. Test all external links
6. Review case study content for accuracy
7. Add project visuals
8. Run final accessibility check
9. Verify SEO metadata with correct name/URLs

## Content Principles

- No fabricated metrics or claims
- No invented testimonials or endorsements
- Distinguish implemented features from planned features
- Do not expose confidential employer information
- All claims should be defensible in an interview

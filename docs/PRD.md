# Product Requirements Document (PRD)
## motabar.builds.stuff v2 - Portfolio Website Rebuild

**Version:** 1.0  
**Date:** 2026-02-01  
**Author:** Bolt ⚡ (for Mo)

---

## 1. Overview

### 1.1 Project Summary
Rebuild motabarbuildstuff.com with modern UI, enhanced UX, and 3D interactive elements to create a premium, memorable portfolio experience that converts visitors into clients.

### 1.2 Goals
- **Primary:** Create a visually stunning portfolio that differentiates Mo from competitors
- **Secondary:** Improve conversion rate through better UX and trust signals
- **Tertiary:** Showcase technical capability through 3D/animation implementation

### 1.3 Success Metrics
- Page load time < 3s (including 3D assets)
- Mobile Lighthouse score > 90
- Clear CTA visibility above fold
- Smooth 60fps animations

---

## 2. User Personas

### 2.1 Primary: Marketing Manager / CMO
- **Pain:** Broken tracking, can't trust their data
- **Goal:** Find someone reliable to fix analytics
- **Behavior:** Skims quickly, looks for credibility signals

### 2.2 Secondary: Startup Founder
- **Pain:** No tracking setup, flying blind
- **Goal:** Get proper analytics from day one
- **Behavior:** Price-conscious, wants packages

### 2.3 Tertiary: Agency Owner
- **Pain:** Needs white-label analytics partner
- **Goal:** Find technical expert to handle client work
- **Behavior:** Looks for expertise depth, case studies

---

## 3. Content Structure

### 3.1 Hero Section
- **Headline:** "Your Go-To Data Guy"
- **Subhead:** "Fixing tracking, building data pipelines, and turning messy numbers into insights you can actually use"
- **CTA:** "Let's Talk" / "See My Work"
- **3D Element:** Animated data visualization (nodes, connections, particles)

### 3.2 Services Section
Eight service cards with icons:
1. Track Your Marketing Accurately
2. Dashboards That Show What Matters
3. Automated Reporting Systems
4. Measure SEO & Organic Performance
5. Fast Professional Websites
6. Tracking Audits
7. Workflow Automation & AI
8. Cloud Infrastructure & Data Pipelines

### 3.3 Process Section
"How I Work" - 4 steps:
1. Discovery Call → Understand your mess
2. Audit → Find what's broken
3. Implementation → Fix and build
4. Handoff → Documentation + training

### 3.4 Pricing Section
Four tiers:
| Package | Price | Best For |
|---------|-------|----------|
| Starter | $250-350 | Basic tracking setup |
| Growth | $750-1200 | Multi-platform integration |
| Performance | $2000-4000 | Enterprise analytics |
| Website | $600+ | Full site build |

### 3.5 FAQ Section
Accordion with 5-7 common questions from current site

### 3.6 Footer/CTA
- Final conversion CTA
- LinkedIn link
- Contact form or Calendly embed

---

## 4. Technical Requirements

### 4.1 Stack
```
Frontend: React 18 + Vite
3D: @react-three/fiber + @react-three/drei
Animation: Framer Motion
Styling: Tailwind CSS v3
Build: Vite
Deployment: Static (Hostinger compatible)
```

### 4.2 3D Elements Specification

#### Hero Scene
- Floating spheres representing data points
- Connecting lines between spheres
- Particle system in background
- Slow rotation animation
- Mouse parallax interaction
- Performance: Auto-reduce quality on mobile

#### Service Cards
- 3D tilt effect on hover (react-tilt or custom)
- Subtle glow on active state
- Depth shadow layers

#### Background Elements
- Floating geometric shapes (low poly)
- Gradient mesh overlays
- Glassmorphism panels

### 4.3 Performance Budget
- Initial bundle: < 500KB gzipped
- 3D assets: < 200KB total
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1

### 4.4 Browser Support
- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+
- Mobile: iOS 14+, Android 10+

---

## 5. Design System

### 5.1 Color Palette
```css
--bg-primary: #0a0a0f (near black)
--bg-secondary: #12121a (dark purple-black)
--accent-1: #6366f1 (indigo)
--accent-2: #8b5cf6 (purple)
--accent-3: #06b6d4 (cyan)
--text-primary: #ffffff
--text-secondary: #94a3b8 (slate-400)
--glass: rgba(255,255,255,0.05)
--glass-border: rgba(255,255,255,0.1)
```

### 5.2 Typography
```css
--font-display: 'Inter', sans-serif (700, 800)
--font-body: 'Inter', sans-serif (400, 500)
--font-mono: 'JetBrains Mono', monospace
```

### 5.3 Spacing Scale
Tailwind default (4px base)

### 5.4 Border Radius
- Cards: 16px
- Buttons: 8px
- Inputs: 8px
- Badges: 9999px (full)

---

## 6. Component Inventory

### 6.1 Layout
- [ ] Navbar (fixed, glass effect)
- [ ] Hero (with 3D canvas)
- [ ] Section wrapper
- [ ] Footer

### 6.2 UI Components
- [ ] Button (primary, secondary, ghost)
- [ ] Card (service, pricing)
- [ ] Accordion (FAQ)
- [ ] Badge
- [ ] Icon wrapper

### 6.3 3D Components
- [ ] DataVisualization (hero)
- [ ] FloatingShapes (background)
- [ ] TiltCard (wrapper)

### 6.4 Sections
- [ ] HeroSection
- [ ] ServicesSection
- [ ] ProcessSection
- [ ] PricingSection
- [ ] FAQSection
- [ ] CTASection
- [ ] FooterSection

---

## 7. Milestones

### Phase 1: Setup & Foundation (30 min)
- [x] PRD document
- [ ] Project scaffolding (Vite + React)
- [ ] Tailwind configuration
- [ ] Base component structure
- [ ] Color/typography system

### Phase 2: Core Layout (45 min)
- [ ] Navbar component
- [ ] Hero section (static)
- [ ] Section layouts
- [ ] Footer

### Phase 3: 3D Integration (60 min)
- [ ] React Three Fiber setup
- [ ] Hero 3D scene
- [ ] Background elements
- [ ] Performance optimization

### Phase 4: Animations (30 min)
- [ ] Framer Motion setup
- [ ] Scroll animations
- [ ] Hover effects
- [ ] Page transitions

### Phase 5: Polish & Deploy (30 min)
- [ ] Responsive testing
- [ ] Performance audit
- [ ] SEO meta tags
- [ ] Build & deploy prep

---

## 8. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 3D performance on mobile | High | Lazy load, reduce particles, fallback to 2D |
| Bundle size bloat | Medium | Code splitting, tree shaking |
| Browser compatibility | Medium | Feature detection, graceful degradation |

---

## 9. Out of Scope (v1)

- Blog/CMS integration
- Contact form backend
- Analytics implementation
- Multi-language support
- Dark/light mode toggle

---

## 10. Appendix

### A. Reference Sites
- awwwards.com (inspiration)
- threejs-journey.com (3D reference)
- stripe.com (glassmorphism)
- linear.app (dark UI)

### B. Asset Sources
- Icons: Lucide React
- 3D: Custom Three.js
- Fonts: Google Fonts (Inter, JetBrains Mono)

---

*Document maintained by Bolt ⚡*
*Last updated: 2026-02-01 01:34 PKT*

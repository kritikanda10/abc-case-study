# ABC's of Emotions — Portfolio Case Study
## Asset Insertion Guide

This document outlines where and how to insert visual assets into the portfolio case study. The structure is built to accommodate images, screenshots, diagrams, and illustrations with minimal CSS changes.

---

## Asset Placeholders

### 1. **Hero Section** — `hero-visual`
**Location:** Hero section (after hero content)
**Purpose:** Full app interface showcase or key screens arrangement
**Recommended:** 
- App store preview images (2–3 iPhone screens side-by-side)
- High-quality product photography
- Or a hero graphic/illustration showing the app in context

**Dimensions:** Responsive, typically 500–600px width on desktop

**How to Insert:**
```html
<div class="hero-visual">
    <img src="path/to/hero-app-screens.png" alt="ABC's of Emotions app interface" style="width: 100%; height: auto; border-radius: 16px;">
</div>
```

---

### 2. **Problem Section** — `problem-visual`
**Location:** Right side of problem statement
**Purpose:** Research visualization (statistics, user pain points, infographics)
**Recommended:**
- Data visualization showing emotional vocabulary gaps
- User journey mapping
- Problem statement infographic
- Research statistics chart

**Dimensions:** ~400px height minimum

**How to Insert:**
```html
<div class="problem-visual placeholder">
    <img src="path/to/research-visualization.png" alt="Research findings on emotional vocabulary gaps" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 3. **Research Section** — `research-findings`
**Location:** Below research cards grid
**Purpose:** Detailed research methodology, findings, affinity maps, user journey maps
**Recommended:**
- Survey results visualization
- Affinity mapping photos
- User persona cards
- Competitive analysis table/chart

**Dimensions:** Full width, ~400px height

**How to Insert:**
```html
<div class="research-findings placeholder">
    <img src="path/to/research-findings.png" alt="Research methodology and key findings" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 4. **Design Process — Step 1** — `process-visual`
**Location:** Under Information Architecture step
**Purpose:** IA diagram, sitemap, or app structure visualization
**Recommended:**
- App navigation structure diagram
- Sitemap visual
- Information architecture flowchart

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="process-visual placeholder">
    <img src="path/to/ia-diagram.png" alt="Information architecture diagram" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 5. **Design Process — Step 2** — `process-visual`
**Location:** Under Wireframing & User Flows step
**Purpose:** Low-fidelity wireframes, user flows, journey maps
**Recommended:**
- Wireframe screenshots
- User flow diagrams
- Journey mapping visuals
- Paper prototypes photos

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="process-visual placeholder">
    <img src="path/to/wireframes.png" alt="Wireframes and user flows" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 6. **Design Process — Step 3** — `process-visual`
**Location:** Under Visual Identity & Design System step
**Purpose:** Design system, color palette, typography, components
**Recommended:**
- Color palette showcase
- Typography scale
- Component library
- Design system overview
- Icon sets
- Character illustrations

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="process-visual placeholder">
    <img src="path/to/design-system.png" alt="Design system and visual language" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 7. **Design Process — Step 4** — `process-visual`
**Location:** Under High-Fidelity Mockups step
**Purpose:** Complete app screens across core flows
**Recommended:**
- Final hi-fi mockups (multiple screens)
- Annotated designs
- Interaction specs
- Full app walkthrough visuals

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="process-visual placeholder">
    <img src="path/to/hifi-mockups.png" alt="High-fidelity mockups" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 8. **Design Process — Step 5** — `process-visual`
**Location:** Under Usability Testing step
**Purpose:** Testing session photos, heatmaps, feedback synthesis
**Recommended:**
- Photos from user testing sessions
- Heatmaps or click maps
- Feedback themes visualization
- Before/after iterations

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="process-visual placeholder">
    <img src="path/to/testing-sessions.png" alt="Usability testing and iterations" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 9. **Features Section** — `feature-visual` (4 cards)
**Location:** Under each feature card (Emotion Explorer, Interactive Stories, Mindfulness Activities, Parent Dashboard)
**Purpose:** Feature screenshots or demo visuals
**Recommended:**
- App screenshots for that specific feature
- Annotated interface showing key interactions
- GIF of feature in action (convert to still image)
- User interacting with feature

**Dimensions:** ~300px height

**How to Insert:**
```html
<div class="feature-visual placeholder">
    <img src="path/to/emotion-explorer-feature.png" alt="Emotion Explorer interface" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 10. **Solution Section** — `showcase-visual`
**Location:** Main showcase area in solution section
**Purpose:** Complete app interface showcase (multiple screens arranged)
**Recommended:**
- 3–4 app screens in an elegant layout
- App mockup on devices
- Complete user flow visualization
- Before/after comparison
- Feature highlights with annotations

**Dimensions:** ~500px height minimum

**How to Insert:**
```html
<div class="showcase-visual placeholder">
    <img src="path/to/complete-app-showcase.png" alt="Complete app interface showcase" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

### 11. **Impact Section** — `impact-visual`
**Location:** Below impact metrics and reflections
**Purpose:** Impact visualization (user growth chart, engagement metrics, testimonials)
**Recommended:**
- User growth chart
- Engagement metrics visualization
- Parent testimonials (cards/quotes)
- App store reviews highlights
- Download/usage statistics

**Dimensions:** ~400px height

**How to Insert:**
```html
<div class="impact-visual placeholder">
    <img src="path/to/impact-metrics.png" alt="Impact metrics and growth" style="width: 100%; height: auto; border-radius: 12px;">
</div>
```

---

## Best Practices for Asset Insertion

### Image Quality
- Use high-resolution images (2x for retina displays)
- Optimize file size (compress while maintaining quality)
- Recommended: PNG or WebP for UI screenshots, JPG for photos

### Aspect Ratios
- Maintain consistent aspect ratios within similar content types
- Use `width: 100%; height: auto;` for responsive scaling
- Test on mobile to ensure readability

### Styling
- All placeholder divs use `border-radius: 16px` or `12px` for soft, modern corners
- Add `box-shadow: var(--shadow-md)` for depth if desired
- Don't override the base styles unless necessary

### Accessibility
- Always include descriptive `alt` text for images
- Keep alt text clear and concise
- Use actual `<img>` tags, not background images, for semantic HTML

### Color Harmony
- Don't overwhelm placeholders with bright colors
- Let the pastel palette (pinks, blues, greens, yellows) guide you
- Product screenshots should be the focus, not ornamental graphics

### Example: Complete Replacement
```html
<!-- BEFORE -->
<div class="hero-visual placeholder" data-placeholder="Hero visual: Full app interface showcase">
    <div class="placeholder-content">
        <svg class="placeholder-icon" viewBox="0 0 24 24">...</svg>
        <p>App interface showcase</p>
    </div>
</div>

<!-- AFTER -->
<div class="hero-visual">
    <img 
        src="images/hero-app-screens.png" 
        alt="ABC's of Emotions app interface showing emotion explorer and interactive stories" 
        style="width: 100%; height: auto; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.12);"
    >
</div>
```

---

## Asset File Organization

**Recommended folder structure:**
```
Portfolio-abc/
├── index.html
├── styles.css
├── script.js
├── ASSET_GUIDE.md
└── images/
    ├── hero/
    │   └── app-screens.png
    ├── research/
    │   ├── problem-visualization.png
    │   └── findings.png
    ├── design-process/
    │   ├── 01-ia-diagram.png
    │   ├── 02-wireframes.png
    │   ├── 03-design-system.png
    │   ├── 04-hifi-mockups.png
    │   └── 05-testing-sessions.png
    ├── features/
    │   ├── emotion-explorer.png
    │   ├── interactive-stories.png
    │   ├── mindfulness-activities.png
    │   └── parent-dashboard.png
    ├── solution/
    │   └── showcase.png
    └── impact/
        └── metrics.png
```

---

## Performance Tips

1. **Image Optimization:**
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Aim for images under 200KB per asset (or combined ~2MB for whole page)

2. **Lazy Loading:**
   - The page is already set up with Intersection Observer
   - Images will naturally load as users scroll

3. **Responsive Images:**
   - Consider using `<picture>` or `srcset` for different screen sizes if images are large
   - Example: `srcset="image-mobile.png 480w, image-tablet.png 1024w, image-desktop.png 1920w"`

4. **Caching:**
   - Serve images with appropriate cache headers
   - Use a CDN for faster delivery if hosting remotely

---

## CSS Classes Reference

All placeholder elements use consistent class names:
- `.placeholder` — Base placeholder styling (dashed border, light background)
- `.placeholder-content` — Inner wrapper for placeholder icon + text
- `.placeholder-icon` — SVG icon styling
- `.placeholder-text` — Text label styling

To remove placeholder styling entirely, simply replace the entire `<div class="placeholder">` block with your `<img>` tag.

---

## Questions?

Refer back to the main HTML structure in `index.html` for context around each placeholder. All placeholders are clearly annotated with `data-placeholder` attributes explaining their purpose.

Good luck with your portfolio! The polished design awaits your beautiful assets. ✨

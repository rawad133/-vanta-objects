# VANTA Objects — Licensed Image Sourcing Strategy

## Overview
This document outlines the complete strategy for sourcing high-quality, legally-licensed product photography for the 30-SKU VANTA Objects catalog. Each SKU requires 3-5 images (hero, detail, lifestyle, packaging, engraving close-up).

---

## Recommended Licensing Tiers

### Tier 1: Premium Brand Assets (Best Quality)
**Source directly from manufacturers/brands**
- **Contact**: Brand PR teams, regional distributors, or B2B portals
- **Cost**: Usually free with authorized reseller agreement
- **Brands to approach**: S.T. Dupont, Xikar, Colibri, Lotus, Vector, Blazer, Vertigo
- **Deliverable**: 3000px+ studio shots on white/black, 360° spins, lifestyle

### Tier 2: Commercial Stock Libraries (Reliable & Legal)
| Platform | Cost | Best For | Search Terms |
|----------|------|----------|--------------|
| **Adobe Stock** | $29.99/mo (10/mo) | Premium studio, consistent lighting | "luxury lighter", "cigar cutter", "humidor", "titanium lighter" |
| **Getty Images** | $175-499/image | Editorial + commercial | "smoking accessories", "cigar lifestyle" |
| **Shutterstock** | $29/mo (10/mo) | Volume, variety | "metal lighter isolated", "cigar ashtray" |
| **Depositphotos** | $29/mo (30/mo) | Budget volume | "obsidian lighter", "brushed titanium" |

### Tier 3: Creator Marketplaces (Unique & Authentic)
| Platform | Model | Best For |
|----------|-------|----------|
| **Unsplash+** | Subscription | Lifestyle/mood, not product hero |
| **Pexels Pro** | Free/Pro | Background textures, ambient |
| **Creative Market** | Per-asset ($15-50) | Mockup templates, 3D renders |

---

## SKU-by-SKU Image Requirements

### Category: Lighters & Torches (8 SKUs)

| SKU | Hero Shot | Detail Shots | Lifestyle | Packaging | Engraving Close-up |
|-----|-----------|--------------|-----------|-----------|-------------------|
| sku-01 | ✅ Required | 3 angles | Hand-held | Velvet box | Laser text macro |
| sku-02 | ✅ Required | 3 angles | Hand-held | Collector box | Laser text macro |
| sku-03 | ✅ Required | 3 angles | Tabletop | Armor case | Laser text macro |
| sku-04 | ✅ Required | 3 angles | Hand-held | Velvet box | Gold text macro |
| sku-05 | ✅ Required | 3 angles | Pocket carry | Slim box | Laser text macro |
| sku-06 | ✅ Required | 3 angles | Tactical grip | Rugged case | Laser text macro |
| sku-07 | ✅ Required | 3 angles (patina) | Aged display | Heritage box | Brass text macro |
| sku-08 | ✅ Required | 3 angles (stealth) | Night shot | Matte box | Subtle text macro |

**Photography Specs:**
- **Background**: Pure black (#030405) or pure white (for clipping)
- **Lighting**: 3-point with gold reflector for warm edge highlights
- **Camera**: 50mm equivalent, f/8-f/11, ISO 100
- **Format**: RAW + 3000px JPG + WebP
- **Angles**: Hero (45°), Side (0°), Top-down (90°), Detail macro (1:1)

### Category: Cutters & Blades (8 SKUs)

| SKU | Hero | Blade Macro | Mechanism | Lifestyle | Packaging |
|-----|------|-------------|-----------|-----------|-----------|
| sku-09 | ✅ | ✅ | ✅ | ✅ | ✅ |
| sku-10 | ✅ | ✅ | ✅ | ✅ | ✅ |
| sku-11 | ✅ | ✅ | ✅ | ✅ | ✅ |
| sku-12 | ✅ | ✅ | ✅ | Keychain | ✅ |
| sku-13 | ✅ | ✅ | ✅ | ✅ | ✅ |
| sku-14 | ✅ | ✅ | ✅ | Desk | ✅ |
| sku-15 | ✅ | ✅ | ✅ | Hand | ✅ |
| sku-16 | ✅ | ✅ | ✅ | Worn | ✅ |

**Critical**: Blade edge macro shots at 2:1 magnification showing grind geometry.

### Category: Monolith Ashtrays (6 SKUs)

| SKU | Hero | Top-down | Cross-section | Lifestyle | Packaging |
|-----|------|----------|---------------|-----------|-----------|
| sku-17 | ✅ | ✅ | ✅ | Cigar rest | ✅ |
| sku-18 | ✅ | ✅ | ✅ | With cigars | ✅ |
| sku-19 | ✅ | ✅ | ✅ | Travel bag | ✅ |
| sku-20 | ✅ | ✅ | ✅ | Walnut grain | ✅ |
| sku-21 | ✅ | ✅ | ✅ | Brutalist | ✅ |
| sku-22 | ✅ | ✅ | ✅ | Light refraction | ✅ |

### Category: Vaults & Storage (4 SKUs)

| SKU | Hero | Interior | Seal Detail | Lifestyle | Packaging |
|-----|------|----------|-------------|-----------|-----------|
| sku-23 | ✅ | ✅ | O-ring | Pocket | ✅ |
| sku-24 | ✅ | ✅ (cigars) | Valve | Travel | ✅ |
| sku-25 | ✅ | ✅ | Thread | Belt loop | ✅ |
| sku-26 | ✅ | ✅ (slots) | Magnetic | Open/closed | ✅ |

### Category: Leather & Ritual (4 SKUs)

| SKU | Hero | Stitching | Material | Lifestyle | Packaging |
|-----|------|-----------|----------|-----------|-----------|
| sku-27 | ✅ | ✅ | Grain macro | Belt worn | ✅ |
| sku-28 | Bundle | Individual | Cedar grain | Lighting | Bundle box |
| sku-29 | Canister | Nozzle set | Label | Refilling | Multi-pack |
| sku-30 | Both sides | Edge | Relief | Display | Certificate |

---

## File Naming Convention

```
vanta-{sku-id}-{angle}-{variant}.{ext}

Examples:
vanta-sku-01-hero-black-3000.jpg
vanta-sku-01-side-black-3000.jpg
vanta-sku-01-top-black-3000.jpg
vanta-sku-01-macro-engraving-3000.jpg
vanta-sku-01-lifestyle-hand-2000.jpg
vanta-sku-01-packaging-box-2000.jpg
vanta-sku-01-360-frame-001-1500.jpg  (for 360° viewer)
```

**Variants**: `black`, `white`, `lifestyle`, `macro`, `packaging`, `360`

---

## Directory Structure

```
/public/images/
├── products/
│   ├── sku-01/
│   │   ├── hero/
│   │   │   ├── vanta-sku-01-hero-black-3000.webp
│   │   │   ├── vanta-sku-01-hero-black-3000.jpg
│   │   │   └── vanta-sku-01-hero-white-3000.webp
│   │   ├── detail/
│   │   ├── lifestyle/
│   │   ├── packaging/
│   │   └── engraving/
│   ├── sku-02/
│   └── ... (through sku-30)
├── hero/
│   ├── hero-lighter-3000.webp
│   └── hero-flame-animation.webm
├── category/
│   ├── lighters-hero.webp
│   ├── cutters-hero.webp
│   └── ...
└── ui/
    ├── bg-noise.svg
    ├── pattern-grid.svg
    └── icons/
```

---

## Responsive Image Strategy

### Breakpoints & Widths
| Breakpoint | Max Width | Formats |
|------------|-----------|---------|
| Mobile | 480px | WebP, AVIF fallback JPG |
| Tablet | 768px | WebP, AVIF fallback JPG |
| Desktop | 1200px | WebP, AVIF fallback JPG |
| 4K/Retina | 2400px | WebP, AVIF |

### Implementation (in HTML)
```html
<picture>
  <source type="image/avif" srcset="vanta-sku-01-hero-black-480.avif 480w, vanta-sku-01-hero-black-768.avif 768w, vanta-sku-01-hero-black-1200.avif 1200w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw">
  <source type="image/webp" srcset="vanta-sku-01-hero-black-480.webp 480w, vanta-sku-01-hero-black-768.webp 768w, vanta-sku-01-hero-black-1200.webp 1200w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw">
  <img src="vanta-sku-01-hero-black-1200.jpg" alt="VANTA Obsidian Dual Jet Lighter in matte obsidian finish" loading="lazy" width="400" height="500">
</picture>
```

---

## Integration with Current Codebase

### Option A: Replace SVG Fallbacks (Recommended)
Update `app.js` renderCatalog() to use `<picture>` elements instead of inline SVG:

```javascript
// In app.js, replace the product-visual section:
`<div class="product-visual">
   <picture>
     <source type="image/avif" srcset="/images/products/${p.id}/hero/vanta-${p.id}-hero-black-480.avif 480w, /images/products/${p.id}/hero/vanta-${p.id}-hero-black-768.avif 768w, /images/products/${p.id}/hero/vanta-${p.id}-hero-black-1200.avif 1200w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw">
     <source type="image/webp" srcset="/images/products/${p.id}/hero/vanta-${p.id}-hero-black-480.webp 480w, /images/products/${p.id}/hero/vanta-${p.id}-hero-black-768.webp 768w, /images/products/${p.id}/hero/vanta-${p.id}-hero-black-1200.webp 1200w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw">
     <img class="product-image" src="/images/products/${p.id}/hero/vanta-${p.id}-hero-black-1200.jpg" alt="${p.name} in ${p.finish} finish" loading="lazy" width="400" height="500" />
   </picture>
 </div>`
```

### Option B: Keep SVG as Fallback
Add `onerror` handler to swap to SVG if images fail:

```javascript
<img class="product-image" src="..." onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='block';" />
<svg class="product-svg-fallback" style="display:none;">...</svg>
```

---

## Budget Estimate

| Tier | 30 SKUs × 5 images = 150 images | Notes |
|------|--------------------------------|-------|
| **Adobe Stock (Team)** | ~$299/mo (750/mo) | Best value for consistent style |
| **Getty Custom** | ~$15,000-25,000 | Premium, exclusive rights |
| **Custom Shoot** | ~$8,000-15,000 | 1-day studio, 30 products, full control |
| **3D Render (Blender/Keyshot)** | ~$3,000-6,000 | Unlimited angles, perfect consistency |

**Recommendation**: Start with **Adobe Stock Team plan** for immediate launch, budget for **custom shoot** for Collection 002.

---

## Legal Checklist

- [ ] All images have commercial license (not editorial only)
- [ ] Model releases for any lifestyle shots with hands/people
- [ ] Property releases for recognizable locations
- [ ] No trademarked logos visible (remove brand markings in post)
- [ ] License covers: web, email, social, print, unlimited impressions
- [ ] License duration: perpetual or 5+ years
- [ ] Seat licenses for team members editing assets
- [ ] Attribution requirements documented (if any)

---

## Next Steps

1. **Week 1**: Subscribe to Adobe Stock Team, download 50 priority hero shots
2. **Week 2**: Shoot/render remaining 100 images (detail, lifestyle, packaging)
3. **Week 3**: Process through image optimization pipeline (Sharp/Squoosh)
4. **Week 4**: Integrate responsive `<picture>` elements, test performance
5. **Ongoing**: Build 360° viewers for flagship SKUs (sku-01, sku-02, sku-04, sku-17)
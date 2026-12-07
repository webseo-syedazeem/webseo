# Image Assets

## Homepage Hero Team

- **Path:** `public/images/home/hero-team.webp`
- **Current dimensions:** 1774 x 887 pixels (2:1 landscape)
- **Recommended source size:** At least 1600 x 800 pixels at a 2:1 aspect ratio
- **Crop and composition:** Keep the collaborating team and primary monitors in the center-right. Leave the left edge visually quiet so the responsive diagonal crop does not obscure faces or key screen content.
- **Visual direction:** Photorealistic two-person software team in a premium dark office: a standing male developer points toward a code and mobile-app monitor while a seated female developer reviews it in profile. Restrained cinematic orange lighting and an abstract illuminated office mark provide the brand mood without readable promotional text or watermarks.

## Homepage Featured Projects

- **Path:** `public/images/projects/school-management.webp`
  - **Dimensions:** 1200 x 750 pixels (8:5 landscape)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP (approximately 148 KB).
- **Path:** `public/images/projects/hospital-management.webp`
  - **Dimensions:** 1200 x 750 pixels (8:5 landscape)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP (approximately 176 KB).
- **Path:** `public/images/projects/ecommerce-store.webp`
  - **Dimensions:** 1200 x 750 pixels (8:5 landscape)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP (approximately 195 KB).

All three assets are illustrative project concepts. They use consistent laptop framing, dark office lighting, and card-ready composition without real client identities, results, or watermarks.

## Development-Only Testimonial Portraits

- **Path:** `public/images/testimonials/demo-client-01.webp`
  - **Dimensions:** 512 x 512 pixels (square)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP.
- **Path:** `public/images/testimonials/demo-client-02.webp`
  - **Dimensions:** 512 x 512 pixels (square)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP.
- **Path:** `public/images/testimonials/demo-client-03.webp`
  - **Dimensions:** 512 x 512 pixels (square)
  - **Generation status:** Generated with the built-in ImageGen tool and optimized to WebP.

These portraits depict fictional people and exist only to test the development testimonial slider. They are not verified customer photographs and must not be presented as real clients.

## Page Images (`public/images/pages`)

Every page image is mapped in `config/images.ts` and used in exactly one place. To replace an image, overwrite the file with the same name (WebP, about 1500 px wide, compressed).

| File | Used on |
| --- | --- |
| `services-hero.webp` | Services — hero |
| `solutions-hero.webp` | Solutions — hero |
| `industries-hero.webp` | Industries — hero |
| `portfolio-hero.webp` | Portfolio — hero |
| `about-hero.webp` | About — hero |
| `about-team.webp` | About — "Who We Are" section |
| `blog-hero.webp` | Blog — hero |
| `contact-hero.webp` | Contact — hero |
| `service-website-development.webp` | Website Development — hero |
| `service-custom-software.webp` | Custom Software Development — hero |
| `service-mobile-app.webp` | Mobile App Development — hero |
| `service-ai-automation.webp` | AI & Automation — hero |
| `service-ecommerce.webp` | E-Commerce Solutions — hero |
| `service-ui-ux.webp` | UI/UX Design — hero |
| `industry-education.webp` | Education — hero |
| `industry-healthcare.webp` | Healthcare — hero |
| `industry-retail.webp` | Retail & E-Commerce — hero |
| `industry-finance.webp` | Finance & Banking — hero |
| `industry-logistics.webp` | Logistics & Fleet — hero |
| `industry-manufacturing.webp` | Manufacturing — hero |
| `solution-finance-dashboard.webp` | Finance & Banking — "Our Solution" section |
| `solution-logistics-dashboard.webp` | Logistics & Fleet — "Our Solution" section |
| `solution-manufacturing-dashboard.webp` | Manufacturing — "Our Solution" section |

`public/images/og-default.jpg` (1200×630) is the default social share image.

`home/hero-team.webp` is used only on the home hero. The three `projects/*.webp` screenshots are used for project cards and the Education, Healthcare and Retail "Our Solution" sections.

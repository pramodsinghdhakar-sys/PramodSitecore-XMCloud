# Image Gallery Component

A responsive product grid component used to showcase product imagery in a clean, organized layout. Displays products in a grid format with images and captions. Ideal for product catalogs, workwear collections, and product listings.

## Features

- **Responsive grid layout**: Automatically adjusts from 1 to 4 columns based on screen size
- **Product cards**: Clean card design with square image containers and captions
- **Consistent spacing**: Uniform gaps and padding across all breakpoints
- **Image optimization**: Square aspect ratio with object-contain for product images
- **Gray background**: Subtle `#f5f5f5` background for product images
- **Typography**: Bold product names below each image
- **Flexible content**: Optional title heading above the grid
- **Accessibility**: Semantic HTML structure with proper heading hierarchy

## Props

The component accepts the following props through Sitecore fields:

### Optional Fields

- **title** (Single-Line Text): Optional heading displayed above the product grid
- **galleryImages** (Multilist - Gallery Image Item): Collection of product items to display
  - **image** (Image): Product image (square format recommended, e.g., 800x800px)
  - **caption** (Single-Line Text): Product name or description displayed below the image
  - **altText** (Single-Line Text): Accessible description for the image (not displayed visually)

## Usage

### Product Grid with Title

```tsx
<Default 
  fields={{
    data: {
      datasource: {
        title: {
          jsonValue: { value: 'BrightHorizons Pro Line HighVis Collection' }
        },
        galleryImages: {
          targetItems: [
            {
              image: {
                jsonValue: {
                  value: {
                    src: '/images/product-1.jpg',
                    alt: 'Orange high-visibility bermuda shorts',
                    width: '800',
                    height: '800'
                  }
                }
              },
              caption: {
                jsonValue: { value: 'BrightHorizons Pro Line HighVis: Bermuda' }
              }
            },
            // ... more products
          ]
        }
      }
    }
  }}
  rendering={{ componentName: 'ImageGallery' }}
/>
```

### Grid Without Title

```tsx
<Default 
  fields={{
    data: {
      datasource: {
        galleryImages: {
          targetItems: productItems
        }
      }
    }
  }}
  rendering={{ componentName: 'ImageGallery' }}
/>
```

## Styling

The component uses Tailwind CSS classes for styling:

### Container
- **Max width**: `max-w-[1400px]` centered with `mx-auto`
- **Padding**: Responsive padding (`py-12 px-5` → `md:py-16 md:px-10` → `lg:py-20 lg:px-15`)
- **Background**: White background

### Grid Layout
- **Columns**: 
  - Mobile: 1 column (`grid-cols-1`)
  - Small tablets: 2 columns (`sm:grid-cols-2`)
  - Large tablets: 3 columns (`lg:grid-cols-3`)
  - Desktop: 4 columns (`xl:grid-cols-4`)
- **Gap**: Responsive gaps (`gap-6` → `md:gap-8` → `lg:gap-10`)

### Product Cards
- **Image container**: Square aspect ratio with `aspect-square`
- **Background**: Light gray `bg-[#f5f5f5]`
- **Padding**: `p-6` inside image container
- **Border radius**: `rounded-lg`
- **Image fit**: `object-contain` to preserve product proportions

### Typography
- **Title**: Bold, responsive sizing (`text-[28px]` → `md:text-[32px]` → `lg:text-[36px]`)
- **Caption**: Bold, base to large sizing (`text-base` → `md:text-lg`)
- **Color**: Brand black `text-[#121212]`

## Responsive Behavior

### Mobile (< 640px)
- **1 column layout**: Products stack vertically
- **Full width cards**: Each product takes full container width
- **Optimized spacing**: Smaller gaps for mobile screens

### Small Tablets (640px - 1023px)
- **2 column layout**: Two products per row
- **Balanced grid**: Equal width columns with consistent spacing

### Large Tablets (1024px - 1279px)
- **3 column layout**: Three products per row
- **Increased gaps**: More breathing room between items

### Desktop (≥ 1280px)
- **4 column layout**: Four products per row
- **Maximum density**: Optimal use of screen real estate
- **Larger gaps**: Maximum spacing for visual clarity

## Accessibility

- Semantic HTML structure with headings and descriptive text
- Optional alt text support for improved screen reader experience
- Large touch targets and consistent spacing for mobile usability

## Data Attributes

- **data-component="ImageGallery"**: Identifies the component for testing/analytics

## Examples

See the Storybook stories for comprehensive examples:
- Default grid with collection title
- Grid without title
- Four-column featured grid
- Three-column selection grid
- Mobile list layout preview

## Integration Notes

- Follows the established component pattern in the codebase
- Uses Sitecore Content SDK for field handling
- Includes proper fallback for missing required fields
- Supports page editing mode in Sitecore
- Integrates with existing ImageWrapper component

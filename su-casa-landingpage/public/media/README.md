# Media Assets for SU-CASA Therapy Website

## Folder Structure

### `/images/`
Place stock photos and background images here. Recommended image types and naming:

**Hero Section:**
- `hero-family-playing.jpg` - Happy family with toddler playing
- `hero-child-development.jpg` - Child reaching developmental milestone

**Services Section:**
- `emotional-regulation.jpg` - Child being comforted, managing emotions
- `fine-motor-skills.jpg` - Child using hands for precise activities
- `sensory-integration.jpg` - Child exploring textures/sensory play
- `gross-motor-skills.jpg` - Child playing, jumping, or moving
- `feeding-therapy.jpg` - Happy mealtime scene
- `self-care-skills.jpg` - Child doing independent activities
- `handwriting-prep.jpg` - Child doing pre-writing activities

**About Section:**
- `carol-profile.jpg` - Professional headshot of Carol Gavilan, OTR/L
- `carol-with-child.jpg` - Carol working with a child in home setting
- `home-therapy-session.jpg` - Cozy home therapy environment

**Testimonials:**
- `happy-family-1.jpg` - Family testimonial background
- `happy-family-2.jpg` - Another family success story
- `happy-family-3.jpg` - Third family testimonial

**Background Images:**
- `warm-background-texture.jpg` - Subtle warm texture for sections
- `playful-pattern.jpg` - Child-friendly background pattern

### `/videos/` (optional)
For background videos if desired:
- `hero-background.mp4` - Subtle background video for hero section
- `therapy-session.mp4` - Short clip of therapy session

## Image Requirements

**Technical Specs:**
- Format: JPG, PNG, or WebP
- Resolution: Minimum 1920x1080 for backgrounds
- File size: Optimize to under 500KB each
- Alt text: Will be handled in components

**Style Guidelines:**
- Warm, natural lighting
- Diverse families and children
- Ages 0-3 focus
- Professional but approachable
- Authentic emotions and connections
- Soft, warm color tones that complement amber theme

## Usage in Components

Images will be referenced as:
```jsx
import Image from 'next/image'
<Image src="/media/images/hero-family-playing.jpg" alt="Description" />
```

## Copyright Notice

Ensure all stock images have proper licensing for commercial use.
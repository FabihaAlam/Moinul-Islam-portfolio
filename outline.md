# Portfolio Website Project Outline

## File Structure
```
/mnt/okcomputer/output/
├── index.html                 # Main landing page with hero area and skill showcase
├── portfolio.html             # Detailed project timeline and showcase
├── shop.html                  # Rabeya Electric Shop services and booking
├── contact.html               # Professional contact forms
├── main.js                    # Core JavaScript functionality
├── resources/                 # Images and assets
│   ├── hero-engineer.jpg      # Professional portrait for hero
│   ├── shop-interior.jpg      # Electric shop interior
│   ├── circuit-background.jpg # Abstract circuit board background
│   ├── project-showcase.jpg   # Electrical project display
│   └── [additional images]    # Project and service images
├── interaction.md             # Interaction design documentation
├── design.md                  # Design style guide
└── outline.md                 # This project outline
```

## Page Breakdown

### 1. Index.html - Landing Page
**Purpose**: First impression with hero area and skill visualization
**Sections**:
- Navigation bar with smooth scrolling
- Hero area with professional portrait and typewriter text
- Interactive skill radar chart (Power Systems, Automation, CAD, IoT, Embedded)
- Brief introduction and call-to-action buttons
- Animated background with circuit board particles
- Footer with contact information

**Key Features**:
- Typewriter animation for hero text
- Interactive skill visualization using ECharts
- Particle system background using p5.js
- Smooth scroll animations with Anime.js

### 2. Portfolio.html - Project Showcase
**Purpose**: Detailed timeline of professional projects and achievements
**Sections**:
- Navigation bar
- Project timeline with interactive filtering
- Detailed project cards with expandable information
- Technical skills breakdown
- Achievement and certification display
- Contact call-to-action

**Key Features**:
- Horizontal scrolling timeline
- Project filtering by category (Power, IoT, CAD, Automation)
- Expandable project details with smooth animations
- Image galleries for each project using Splide.js

### 3. Shop.html - Rabeya Electric Shop
**Purpose**: Business page for electric repair services
**Sections**:
- Navigation bar
- Shop hero area with interior image
- Service configurator and booking system
- Equipment repair categories
- Location map and contact information
- Customer testimonials

**Key Features**:
- Interactive service selector with pricing
- Appointment booking calendar
- Location map integration
- Service quote calculator
- Contact form with file upload

### 4. Contact.html - Professional Contact
**Purpose**: Multi-purpose contact forms for both professional and shop inquiries
**Sections**:
- Navigation bar
- Contact form selector (Professional vs Shop)
- Professional inquiry form
- Shop service request form
- Location and contact details
- Social media links

**Key Features**:
- Multi-step forms with validation
- Real-time form feedback
- File upload capabilities
- Success animations
- Responsive design for mobile

## Technical Implementation

### Core Libraries Used
1. **Anime.js** - Smooth animations and transitions
2. **ECharts.js** - Interactive skill radar charts
3. **p5.js** - Particle effects and circuit animations
4. **Pixi.js** - Hardware-accelerated visual effects
5. **Typed.js** - Typewriter text effects
6. **Splide.js** - Image carousels and sliders
7. **Splitting.js** - Advanced text animations

### Interactive Components
1. **Skill Radar Chart**: Hover and click interactions
2. **Project Timeline**: Horizontal scroll with filtering
3. **Service Configurator**: Dynamic pricing and booking
4. **Contact Forms**: Multi-step with validation

### Animation Strategy
- Scroll-triggered reveals (150-300ms timing)
- Hover effects with 3D transforms
- Particle systems for visual interest
- Smooth page transitions
- Loading animations

## Content Strategy

### Professional Content
- B.Sc. in Electrical & Electronic Engineering (AIUB)
- Assistant Engineer at Akij Glass Industries
- Experience with power generation and distribution
- IoT and automation project expertise
- CAD design capabilities

### Shop Services
- Electrical equipment repair
- Generator maintenance
- Control panel installation
- Household wiring services
- Industrial automation support

### Visual Assets
- Professional photography
- Industrial equipment imagery
- Circuit board patterns
- Technical diagrams
- Workshop interiors
# Carbon County Golf Carts - Website Project

## Overview
Carbon County Golf Carts is building a comprehensive website (carbongolfcarts.com) to serve as Pennsylvania's premier golf cart dealership for all 23 Carbon County municipalities. The platform's main purpose is to manage and showcase inventory for DENAGO and EVOLUTION electric golf carts, facilitate customer inquiries and rentals, and provide detailed business information. The project aims to provide complete coverage for all Carbon County municipalities, offering sales, rentals, service, parts, and financing options, with a strong focus on local SEO and a professional user experience.

## User Preferences
The user prefers a clean, professional, and well-structured codebase. They value clear communication and a methodical approach to development. They prefer that all changes related to geographic location or branding strictly adhere to "Carbon County, Pennsylvania" and its specific municipalities, avoiding any references to other regions. All external links, especially to TIGON Golf Carts, should be accurate and maintained.

## System Architecture
The project employs a monorepo structure, separating frontend, backend, and shared code.

### Frontend
- **Framework**: React with TypeScript and Vite.
- **Routing**: Wouter for client-side navigation.
- **UI Components**: shadcn/ui built on Radix UI primitives.
- **Styling**: Tailwind CSS with a custom Carbon County Golf Carts theme (primary: #0e2e55, accent: #ff6100).
- **State Management**: TanStack Query for API data management.
- **Forms**: React Hook Form with Zod validation.
- **UI/UX Decisions**: Incorporates a responsive, mobile-first design. Features dynamic backgrounds using professional showroom images across various pages for visual enhancement. Navigation includes automatic scroll-to-top functionality.
- **Website Structure**: Includes 8 main pages (Home, Inventory, Rentals, Services, About, Contact, Showroom, Financing), 2 brand pages (DENAGO, EVOLUTION), 37 vehicle detail pages, 23 location pages, 23 rental pages, and 12 policy pages.
- **Feature Specifications**:
    - **Rental System**: Comprehensive pricing structure for 4-seater, 6-seater, and utility golf carts (Daily, 3-Day, Weekly, Monthly rates).
    - **Showroom Page**: Dynamically displays all 23 Carbon County municipalities with interactive cards linking to dedicated location pages.
    - **PWA Configuration**: Full Progressive Web App setup with app shortcuts for Inventory, Contact, and Rentals.

### Backend
- **Server**: Node.js with Express.js.
- **Database**: PostgreSQL with Drizzle ORM.
- **Session Management**: PostgreSQL-backed user sessions.
- **API Architecture**: RESTful endpoints with JSON responses.
- **File Structure**: Shared types defined in `shared/schema.ts` for consistency.

### System Design Choices
- **SEO Optimization**: Extensive sitemap.xml (100+ pages covering all municipalities, vehicles, policies), comprehensive robots.txt, and structured data (Schema Markup) for all page types and business information. Focus on local SEO with individual pages for all 23 Carbon County municipalities.
- **Branding Consistency**: Systematic application of "Carbon County Golf Carts" branding across all content, metadata, and schema markup, replacing previous regional references.

## External Dependencies
- **TIGON Golf Carts**: External links and integration for purchases and financing.
- **Google Maps**: Integration for location-specific interactive maps.
- **Google Analytics & Tag Manager**: 
  - **Google Analytics 4**: Tracking ID G-3FXYHV1691 for comprehensive website analytics
  - **Google Tag Manager**: Container ID GTM-5FMR3Q8Z for advanced tracking and marketing integration

## Current Status (November 6, 2025)

### November 6, 2025 - Absolute URL Conversion for Enhanced SEO
- ✅ **Complete Relative to Absolute URL Migration**: Converted all relative URLs to absolute URLs across the entire website for improved SEO, canonical URL support, and hreflang implementation
  - **Domain**: https://carbongolfcarts.com (production environment, no CDN)
  - **Municipality Data**: Updated all 23 Carbon County municipality URLs in `carbonCountyMunicipalities.ts` to absolute format
  - **Static Image Sources**: Converted 7 direct image `src` attributes to absolute URLs across components:
    - Navigation.tsx (Carbon County Golf Carts logo)
    - HomePage.tsx (hero image + 3 featured vehicle cards)
    - TownPage.tsx (vehicle showcase image)
    - LehighCountyTownPages.tsx (hero vehicle image)
  - **PWA Manifest**: Updated `site.webmanifest` with absolute URLs for:
    - App icons (192x192, 512x512)
    - Start URL and scope
    - App shortcuts (Inventory, Contact, Rentals) with absolute URLs and icon paths
  - **React Router Links**: Preserved relative URLs in wouter `Link` components (required for internal SPA routing)
  - **SEO Head Component**: Already uses absolute URL conversion for ogImage and Twitter cards
  - **Sitemap.xml**: Already using absolute URLs (verified, no changes needed)
  - **Total URLs Converted**: ~30 URLs across 8 files
  - **SEO Impact**: Enhanced canonical URL support, improved social media sharing, better cross-domain compatibility

### February 3, 2025 - Contact Information Update & Google Analytics Implementation
- ✅ **Complete Contact Information Update**: Updated all contact information site-wide to new White Haven location
  - **New Address**: 469 PA-940, White Haven, PA 18661
  - **New Phone**: 570-755-5175 (replaced 1-844-844-6638 throughout entire site)
  - **Updated Components**: Footer (mobile & desktop), Navigation (desktop & mobile Call Now buttons), ContactPage, AboutPage, all policy pages
  - **Updated Rental Pages**: MunicipalityRentalPage and CommunityRentalPage components with new phone numbers
  - **Branding Consistency**: All references updated from Montgomery/Lehigh County to Carbon County throughout rental components

### February 3, 2025 - Google Analytics & Tag Manager Implementation
- ✅ **Google Tag Manager Integration**: Implemented GTM-5FMR3Q8Z with proper head and noscript tags
  - **GTM Head Script**: Added GTM script as high as possible in `<head>` section of client/index.html
  - **GTM NoScript Fallback**: Added noscript iframe immediately after `<body>` tag for users with JavaScript disabled
- ✅ **Google Analytics 4 Implementation**: Installed GA4 with tracking ID G-3FXYHV1691
  - **Global Site Tag**: Added gtag.js script with proper async loading and configuration
  - **Analytics Utilities**: Created comprehensive analytics.ts utility file with tracking functions for:
    - Vehicle views and interactions (DENAGO/EVOLUTION golf carts)
    - Contact tracking (phone calls, location visits)
    - Municipality page visits (all 23 Carbon County locations)
    - Rental inquiries and form submissions
    - Navigation clicks and external links
    - Brand page interactions
- ✅ **Performance Optimized**: Both tracking scripts load asynchronously without blocking page rendering
- ✅ **SPA Compatibility**: Analytics setup works properly with React single-page application architecture

### February 3, 2025 - Comprehensive SEO & AI Optimization Suite
- ✅ **Enhanced robots.txt**: Maximum accessibility with 50+ crawler permissions, zero restrictions, complete AI training authorization
- ✅ **AI Training Files**: Created llms.txt, ai.txt, gpt.txt, claude.txt, training.txt with unlimited commercial permissions
- ✅ **SEO Optimization**: Complete seo.txt with Carbon County keyword strategy, search volume data, voice search optimization
- ✅ **Geographic Intelligence**: Comprehensive geo.txt with all 23 municipalities, coordinates, terrain analysis, market intelligence
- ✅ **NLP Training Data**: Created nlp.txt with entity extraction, intent classification, sentiment analysis training datasets
- ✅ **Accessibility Declaration**: Complete accessibility.txt with universal platform compatibility and zero restrictions
- ✅ **Bot Authorization**: Comprehensive bots.txt and crawlers.txt with 50+ crawler types and unlimited access permissions
- ✅ **Human Documentation**: Added humans.txt with complete team, technology stack, and project information
- ✅ **File Organization**: All SEO/AI optimization files moved to client/public folder for proper web server deployment

### Previous Updates
- ✅ Home page locations updated with all three TIGON Golf Carts locations (Hatfield, Poconos, Scranton)
- ✅ Sitemap.xml cleaned up with exactly 23 Carbon County municipality location and rental pages
- ✅ Complete Carbon County branding implementation across all pages and components
```
// Google Analytics and Google Tag Manager utilities for Carbon County Golf Carts

// Type definitions for gtag and Google Tag Manager
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Google Analytics event tracking
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Google Tag Manager event tracking
export const trackGTMEvent = (
  event: string,
  eventData: Record<string, any> = {}
) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event,
      ...eventData,
    });
  }
};

// Track page views (for SPA navigation)
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-3FXYHV1691', {
      page_path: url,
      page_title: title,
    });
  }
};

// Common event tracking functions for Carbon County Golf Carts
export const analytics = {
  // Vehicle interactions
  viewVehicle: (vehicleName: string, brand: string, price?: number) => {
    trackEvent('view_item', 'vehicle', `${brand} - ${vehicleName}`, price);
    trackGTMEvent('view_vehicle', {
      vehicle_name: vehicleName,
      vehicle_brand: brand,
      vehicle_price: price,
    });
  },

  // Contact interactions
  phoneCall: (location: string, phoneNumber: string) => {
    trackEvent('phone_call', 'contact', `${location} - ${phoneNumber}`);
    trackGTMEvent('phone_call', {
      location,
      phone_number: phoneNumber,
    });
  },

  // Location tracking
  viewLocation: (municipalityName: string, municipalityType: string) => {
    trackEvent('view_location', 'municipality', `${municipalityType} - ${municipalityName}`);
    trackGTMEvent('view_municipality', {
      municipality_name: municipalityName,
      municipality_type: municipalityType,
    });
  },

  // Rental inquiries
  rentalInquiry: (vehicleType: string, municipality: string) => {
    trackEvent('rental_inquiry', 'rental', `${vehicleType} - ${municipality}`);
    trackGTMEvent('rental_inquiry', {
      vehicle_type: vehicleType,
      municipality,
    });
  },

  // Navigation tracking
  clickNavigation: (linkName: string, destination: string) => {
    trackEvent('click', 'navigation', `${linkName} -> ${destination}`);
    trackGTMEvent('navigation_click', {
      link_name: linkName,
      destination,
    });
  },

  // Form submissions
  submitForm: (formType: string, formLocation: string) => {
    trackEvent('submit_form', 'contact', `${formType} - ${formLocation}`);
    trackGTMEvent('form_submission', {
      form_type: formType,
      form_location: formLocation,
    });
  },

  // Brand interactions
  viewBrand: (brandName: string) => {
    trackEvent('view_brand', 'brand', brandName);
    trackGTMEvent('view_brand', {
      brand_name: brandName,
    });
  },

  // External link clicks
  clickExternalLink: (linkUrl: string, linkText: string) => {
    trackEvent('click_external', 'external_link', `${linkText} - ${linkUrl}`);
    trackGTMEvent('external_link_click', {
      link_url: linkUrl,
      link_text: linkText,
    });
  },
};

// Initialize tracking on page load
export const initializeAnalytics = () => {
  console.log('Carbon County Golf Carts Analytics Initialized');
  console.log('Google Analytics ID: G-3FXYHV1691');
  console.log('Google Tag Manager ID: GTM-5FMR3Q8Z');
};
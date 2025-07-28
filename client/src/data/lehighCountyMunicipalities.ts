

export interface Municipality {
  name: string;
  type: 'City' | 'Borough' | 'Township';
  slug: string;
  url: string;
  coordinates?: {
    latitude: string;
    longitude: string;
  };
}

export const LEHIGH_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Cities & Boroughs - Complete List
  { name: 'Alburtis', type: 'Borough', slug: 'alburtis-borough', url: '/alburtis-borough-golf-carts' },
  { name: 'Allentown', type: 'City', slug: 'allentown-city', url: '/allentown-city-golf-carts' },
  { name: 'Breinigsville', type: 'Borough', slug: 'breinigsville-area', url: '/breinigsville-area-golf-carts' },
  { name: 'Catasauqua', type: 'Borough', slug: 'catasauqua-borough', url: '/catasauqua-borough-golf-carts' },
  { name: 'Center Valley', type: 'Borough', slug: 'center-valley-area', url: '/center-valley-area-golf-carts' },
  { name: 'Coopersburg', type: 'Borough', slug: 'coopersburg-borough', url: '/coopersburg-borough-golf-carts' },
  { name: 'Coplay', type: 'Borough', slug: 'coplay-borough', url: '/coplay-borough-golf-carts' },
  { name: 'East Texas', type: 'Borough', slug: 'east-texas-area', url: '/east-texas-area-golf-carts' },
  { name: 'Emmaus', type: 'Borough', slug: 'emmaus-borough', url: '/emmaus-borough-golf-carts' },
  { name: 'Fogelsville', type: 'Borough', slug: 'fogelsville-area', url: '/fogelsville-area-golf-carts' },
  { name: 'Germansville', type: 'Borough', slug: 'germansville-area', url: '/germansville-area-golf-carts' },
  { name: 'Laurys Station', type: 'Borough', slug: 'laurys-station-area', url: '/laurys-station-area-golf-carts' },
  { name: 'Limeport', type: 'Borough', slug: 'limeport-area', url: '/limeport-area-golf-carts' },
  { name: 'Macungie', type: 'Borough', slug: 'macungie-borough', url: '/macungie-borough-golf-carts' },
  { name: 'Neffs', type: 'Borough', slug: 'neffs-area', url: '/neffs-area-golf-carts' },
  { name: 'New Tripoli', type: 'Borough', slug: 'new-tripoli-area', url: '/new-tripoli-area-golf-carts' },
  { name: 'Old Zionsville', type: 'Borough', slug: 'old-zionsville-area', url: '/old-zionsville-area-golf-carts' },
  { name: 'Orefield', type: 'Borough', slug: 'orefield-area', url: '/orefield-area-golf-carts' },
  { name: 'Schnecksville', type: 'Borough', slug: 'schnecksville-area', url: '/schnecksville-area-golf-carts' },
  { name: 'Slatedale', type: 'Borough', slug: 'slatedale-area', url: '/slatedale-area-golf-carts' },
  { name: 'Slatington', type: 'Borough', slug: 'slatington-borough', url: '/slatington-borough-golf-carts' },
  { name: 'Trexlertown', type: 'Borough', slug: 'trexlertown-area', url: '/trexlertown-area-golf-carts' },
  { name: 'Whitehall', type: 'Township', slug: 'whitehall-township', url: '/whitehall-township-golf-carts' },
  { name: 'Zionsville', type: 'Borough', slug: 'zionsville-area', url: '/zionsville-area-golf-carts' }
];

export default LEHIGH_COUNTY_MUNICIPALITIES;

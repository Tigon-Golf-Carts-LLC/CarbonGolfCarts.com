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

export const ATLANTIC_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Cities
  { name: 'Atlantic City', type: 'City', slug: 'atlantic-city', url: '/atlantic-city-golf-carts' },
  { name: 'Pleasantville', type: 'City', slug: 'pleasantville-city', url: '/pleasantville-city-golf-carts' },
  
  // Townships
  { name: 'Buena Vista', type: 'Township', slug: 'buena-vista-township', url: '/buena-vista-township-golf-carts' },
  { name: 'Egg Harbor', type: 'Township', slug: 'egg-harbor-township', url: '/egg-harbor-township-golf-carts' },
  { name: 'Galloway', type: 'Township', slug: 'galloway-township', url: '/galloway-township-golf-carts' },
  { name: 'Hamilton', type: 'Township', slug: 'hamilton-township', url: '/hamilton-township-golf-carts' },
  { name: 'Mullica', type: 'Township', slug: 'mullica-township', url: '/mullica-township-golf-carts' },
  { name: 'Somers Point', type: 'City', slug: 'somers-point-city', url: '/somers-point-city-golf-carts' },
  
  // Boroughs
  { name: 'Absecon', type: 'City', slug: 'absecon-city', url: '/absecon-city-golf-carts' },
  { name: 'Brigantine', type: 'City', slug: 'brigantine-city', url: '/brigantine-city-golf-carts' },
  { name: 'Corbin City', type: 'City', slug: 'corbin-city', url: '/corbin-city-golf-carts' },
  { name: 'Estell Manor', type: 'City', slug: 'estell-manor-city', url: '/estell-manor-city-golf-carts' },
  { name: 'Folsom', type: 'Borough', slug: 'folsom-borough', url: '/folsom-borough-golf-carts' },
  { name: 'Hammonton', type: 'Township', slug: 'hammonton-township', url: '/hammonton-township-golf-carts' },
  { name: 'Linwood', type: 'City', slug: 'linwood-city', url: '/linwood-city-golf-carts' },
  { name: 'Longport', type: 'Borough', slug: 'longport-borough', url: '/longport-borough-golf-carts' },
  { name: 'Margate City', type: 'City', slug: 'margate-city', url: '/margate-city-golf-carts' },
  { name: 'Northfield', type: 'City', slug: 'northfield-city', url: '/northfield-city-golf-carts' },
  { name: 'Port Republic', type: 'City', slug: 'port-republic-city', url: '/port-republic-city-golf-carts' },
  { name: 'Ventnor City', type: 'City', slug: 'ventnor-city', url: '/ventnor-city-golf-carts' },
  { name: 'Weymouth', type: 'Township', slug: 'weymouth-township', url: '/weymouth-township-golf-carts' },
  
  // Additional Communities
  { name: 'Buena', type: 'Borough', slug: 'buena-borough', url: '/buena-borough-golf-carts' },
  { name: 'Cologne', type: 'Borough', slug: 'cologne-area', url: '/cologne-area-golf-carts' },
  { name: 'Dorothy', type: 'Borough', slug: 'dorothy-area', url: '/dorothy-area-golf-carts' },
  { name: 'Elwood', type: 'Borough', slug: 'elwood-area', url: '/elwood-area-golf-carts' },
  { name: 'Mays Landing', type: 'Borough', slug: 'mays-landing-area', url: '/mays-landing-area-golf-carts' },
  { name: 'Newtonville', type: 'Borough', slug: 'newtonville-area', url: '/newtonville-area-golf-carts' },
  { name: 'Smithville', type: 'Borough', slug: 'smithville-area', url: '/smithville-area-golf-carts' }
];

export default ATLANTIC_COUNTY_MUNICIPALITIES;
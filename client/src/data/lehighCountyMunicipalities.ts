export interface Municipality {
  name: string;
  type: 'City' | 'Borough' | 'Township';
  slug: string;
  url: string;
}

export const LEHIGH_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Cities
  { name: 'Allentown', type: 'City', slug: 'allentown-city', url: '/allentown-city-golf-carts' },
  { name: 'Bethlehem', type: 'City', slug: 'bethlehem-city', url: '/bethlehem-city-golf-carts' },
  
  // Townships
  { name: 'Lower Macungie', type: 'Township', slug: 'lower-macungie-township', url: '/lower-macungie-township-golf-carts' },
  { name: 'South Whitehall', type: 'Township', slug: 'south-whitehall-township', url: '/south-whitehall-township-golf-carts' },
  { name: 'Upper Macungie', type: 'Township', slug: 'upper-macungie-township', url: '/upper-macungie-township-golf-carts' },
  { name: 'Whitehall', type: 'Township', slug: 'whitehall-township', url: '/whitehall-township-golf-carts' },
  { name: 'Salisbury', type: 'Township', slug: 'salisbury-township', url: '/salisbury-township-golf-carts' },
  { name: 'North Whitehall', type: 'Township', slug: 'north-whitehall-township', url: '/north-whitehall-township-golf-carts' },
  { name: 'Upper Saucon', type: 'Township', slug: 'upper-saucon-township', url: '/upper-saucon-township-golf-carts' },
  { name: 'Lower Milford', type: 'Township', slug: 'lower-milford-township', url: '/lower-milford-township-golf-carts' },
  { name: 'Lynn', type: 'Township', slug: 'lynn-township', url: '/lynn-township-golf-carts' },
  { name: 'Heidelberg', type: 'Township', slug: 'heidelberg-township', url: '/heidelberg-township-golf-carts' },
  { name: 'Washington', type: 'Township', slug: 'washington-township', url: '/washington-township-golf-carts' },
  { name: 'Weisenberg', type: 'Township', slug: 'weisenberg-township', url: '/weisenberg-township-golf-carts' },
  { name: 'Lowhill', type: 'Township', slug: 'lowhill-township', url: '/lowhill-township-golf-carts' },
  
  // Boroughs
  { name: 'Emmaus', type: 'Borough', slug: 'emmaus-borough', url: '/emmaus-borough-golf-carts' },
  { name: 'Macungie', type: 'Borough', slug: 'macungie-borough', url: '/macungie-borough-golf-carts' },
  { name: 'Catasauqua', type: 'Borough', slug: 'catasauqua-borough', url: '/catasauqua-borough-golf-carts' },
  { name: 'Coopersburg', type: 'Borough', slug: 'coopersburg-borough', url: '/coopersburg-borough-golf-carts' },
  { name: 'Fountain Hill', type: 'Borough', slug: 'fountain-hill-borough', url: '/fountain-hill-borough-golf-carts' },
  { name: 'Alburtis', type: 'Borough', slug: 'alburtis-borough', url: '/alburtis-borough-golf-carts' },
  { name: 'Slatington', type: 'Borough', slug: 'slatington-borough', url: '/slatington-borough-golf-carts' },
  { name: 'Coplay', type: 'Borough', slug: 'coplay-borough', url: '/coplay-borough-golf-carts' },
];

export default LEHIGH_COUNTY_MUNICIPALITIES;
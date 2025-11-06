export interface Municipality {
  name: string;
  type: 'City' | 'Borough' | 'Township';
  slug: string;
  url: string;
}

// Complete list of all Carbon County, Pennsylvania municipalities
export const CARBON_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Boroughs (9)
  { name: 'Beaver Meadows', type: 'Borough', slug: 'beaver-meadows-borough', url: 'https://carbongolfcarts.com/beaver-meadows-borough-golf-carts' },
  { name: 'East Side', type: 'Borough', slug: 'east-side-borough', url: 'https://carbongolfcarts.com/east-side-borough-golf-carts' },
  { name: 'Jim Thorpe', type: 'Borough', slug: 'jim-thorpe-borough', url: 'https://carbongolfcarts.com/jim-thorpe-borough-golf-carts' },
  { name: 'Lansford', type: 'Borough', slug: 'lansford-borough', url: 'https://carbongolfcarts.com/lansford-borough-golf-carts' },
  { name: 'Lehighton', type: 'Borough', slug: 'lehighton-borough', url: 'https://carbongolfcarts.com/lehighton-borough-golf-carts' },
  { name: 'Parryville', type: 'Borough', slug: 'parryville-borough', url: 'https://carbongolfcarts.com/parryville-borough-golf-carts' },
  { name: 'Summit Hill', type: 'Borough', slug: 'summit-hill-borough', url: 'https://carbongolfcarts.com/summit-hill-borough-golf-carts' },
  { name: 'Weatherly', type: 'Borough', slug: 'weatherly-borough', url: 'https://carbongolfcarts.com/weatherly-borough-golf-carts' },
  { name: 'Weissport', type: 'Borough', slug: 'weissport-borough', url: 'https://carbongolfcarts.com/weissport-borough-golf-carts' },

  // Townships (14)
  { name: 'East Penn', type: 'Township', slug: 'east-penn-township', url: 'https://carbongolfcarts.com/east-penn-township-golf-carts' },
  { name: 'Franklin', type: 'Township', slug: 'franklin-township', url: 'https://carbongolfcarts.com/franklin-township-golf-carts' },
  { name: 'Kidder', type: 'Township', slug: 'kidder-township', url: 'https://carbongolfcarts.com/kidder-township-golf-carts' },
  { name: 'Kline', type: 'Township', slug: 'kline-township', url: 'https://carbongolfcarts.com/kline-township-golf-carts' },
  { name: 'Lausanne', type: 'Township', slug: 'lausanne-township', url: 'https://carbongolfcarts.com/lausanne-township-golf-carts' },
  { name: 'Lehigh', type: 'Township', slug: 'lehigh-township', url: 'https://carbongolfcarts.com/lehigh-township-golf-carts' },
  { name: 'Lower Towamensing', type: 'Township', slug: 'lower-towamensing-township', url: 'https://carbongolfcarts.com/lower-towamensing-township-golf-carts' },
  { name: 'Mahoning', type: 'Township', slug: 'mahoning-township', url: 'https://carbongolfcarts.com/mahoning-township-golf-carts' },
  { name: 'Packer', type: 'Township', slug: 'packer-township', url: 'https://carbongolfcarts.com/packer-township-golf-carts' },
  { name: 'Penn Forest', type: 'Township', slug: 'penn-forest-township', url: 'https://carbongolfcarts.com/penn-forest-township-golf-carts' },
  { name: 'Towamensing', type: 'Township', slug: 'towamensing-township', url: 'https://carbongolfcarts.com/towamensing-township-golf-carts' },
  { name: 'Banks', type: 'Township', slug: 'banks-township', url: 'https://carbongolfcarts.com/banks-township-golf-carts' },
  { name: 'Nesquehoning', type: 'Township', slug: 'nesquehoning-township', url: 'https://carbongolfcarts.com/nesquehoning-township-golf-carts' },
  { name: 'Palmerton', type: 'Township', slug: 'palmerton-township', url: 'https://carbongolfcarts.com/palmerton-township-golf-carts' },
];

// Carbon County coordinates (center of county)
export const CARBON_COUNTY_COORDINATES = {
  latitude: 40.8473,
  longitude: -75.7413
};

// Carbon County basic information
export const CARBON_COUNTY_INFO = {
  name: 'Carbon County',
  state: 'Pennsylvania',
  totalMunicipalities: 23, // 9 boroughs + 14 townships (no cities in Carbon County)
  countySeat: 'Jim Thorpe',
  population: 64749, // 2020 census
  area: '384 square miles',
  founded: 1843,
  website: 'carboncountypa.gov'
};
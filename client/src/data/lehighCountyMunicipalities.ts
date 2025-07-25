// Lehigh County, Pennsylvania municipalities for golf cart services

export interface Municipality {
  name: string;
  slug: string;
  url: string;
  type: 'borough' | 'township' | 'city';
}

export const LEHIGH_COUNTY_MUNICIPALITIES: Municipality[] = [
  // City
  { name: "Allentown", slug: "allentown", url: "/towns/allentown", type: "city" },
  
  // Boroughs
  { name: "Alburtis", slug: "alburtis", url: "/towns/alburtis", type: "borough" },
  { name: "Catasauqua", slug: "catasauqua", url: "/towns/catasauqua", type: "borough" },
  { name: "Coopersburg", slug: "coopersburg", url: "/towns/coopersburg", type: "borough" },
  { name: "Coplay", slug: "coplay", url: "/towns/coplay", type: "borough" },
  { name: "Emmaus", slug: "emmaus", url: "/towns/emmaus", type: "borough" },
  { name: "Fountain Hill", slug: "fountain-hill", url: "/towns/fountain-hill", type: "borough" },
  { name: "Macungie", slug: "macungie", url: "/towns/macungie", type: "borough" },
  { name: "Slatington", slug: "slatington", url: "/towns/slatington", type: "borough" },
  
  // Townships
  { name: "Hanover Township", slug: "hanover-township", url: "/towns/hanover-township", type: "township" },
  { name: "Heidelberg Township", slug: "heidelberg-township", url: "/towns/heidelberg-township", type: "township" },
  { name: "Lehigh Township", slug: "lehigh-township", url: "/towns/lehigh-township", type: "township" },
  { name: "Lower Macungie Township", slug: "lower-macungie-township", url: "/towns/lower-macungie-township", type: "township" },
  { name: "Lower Milford Township", slug: "lower-milford-township", url: "/towns/lower-milford-township", type: "township" },
  { name: "Lynn Township", slug: "lynn-township", url: "/towns/lynn-township", type: "township" },
  { name: "North Whitehall Township", slug: "north-whitehall-township", url: "/towns/north-whitehall-township", type: "township" },
  { name: "Salisbury Township", slug: "salisbury-township", url: "/towns/salisbury-township", type: "township" },
  { name: "South Whitehall Township", slug: "south-whitehall-township", url: "/towns/south-whitehall-township", type: "township" },
  { name: "Upper Macungie Township", slug: "upper-macungie-township", url: "/towns/upper-macungie-township", type: "township" },
  { name: "Upper Milford Township", slug: "upper-milford-township", url: "/towns/upper-milford-township", type: "township" },
  { name: "Upper Saucon Township", slug: "upper-saucon-township", url: "/towns/upper-saucon-township", type: "township" },
  { name: "Washington Township", slug: "washington-township", url: "/towns/washington-township", type: "township" },
  { name: "Weisenberg Township", slug: "weisenberg-township", url: "/towns/weisenberg-township", type: "township" },
  { name: "Whitehall Township", slug: "whitehall-township", url: "/towns/whitehall-township", type: "township" },
];

export default LEHIGH_COUNTY_MUNICIPALITIES;
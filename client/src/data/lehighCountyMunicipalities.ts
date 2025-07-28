
// Lehigh County, Pennsylvania municipalities for golf cart services

export interface Municipality {
  name: string;
  slug: string;
  url: string;
  type: 'borough' | 'township' | 'city' | 'community';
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
  { name: "Macungie", slug: "macungie", url: "/towns/macungie", type: "borough" },
  { name: "Slatington", slug: "slatington", url: "/towns/slatington", type: "borough" },
  
  // Communities and other areas
  { name: "Breinigsville", slug: "breinigsville", url: "/towns/breinigsville", type: "community" },
  { name: "Center Valley", slug: "center-valley", url: "/towns/center-valley", type: "community" },
  { name: "East Texas", slug: "east-texas", url: "/towns/east-texas", type: "community" },
  { name: "Fogelsville", slug: "fogelsville", url: "/towns/fogelsville", type: "community" },
  { name: "Germansville", slug: "germansville", url: "/towns/germansville", type: "community" },
  { name: "Laurys Station", slug: "laurys-station", url: "/towns/laurys-station", type: "community" },
  { name: "Limeport", slug: "limeport", url: "/towns/limeport", type: "community" },
  { name: "Neffs", slug: "neffs", url: "/towns/neffs", type: "community" },
  { name: "New Tripoli", slug: "new-tripoli", url: "/towns/new-tripoli", type: "community" },
  { name: "Old Zionsville", slug: "old-zionsville", url: "/towns/old-zionsville", type: "community" },
  { name: "Orefield", slug: "orefield", url: "/towns/orefield", type: "community" },
  { name: "Schnecksville", slug: "schnecksville", url: "/towns/schnecksville", type: "community" },
  { name: "Slatedale", slug: "slatedale", url: "/towns/slatedale", type: "community" },
  { name: "Trexlertown", slug: "trexlertown", url: "/towns/trexlertown", type: "community" },
  { name: "Whitehall", slug: "whitehall", url: "/towns/whitehall", type: "township" },
];

export default LEHIGH_COUNTY_MUNICIPALITIES;

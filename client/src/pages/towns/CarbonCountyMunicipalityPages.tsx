import { CARBON_COUNTY_MUNICIPALITIES, type Municipality } from "@/data/carbonCountyMunicipalities";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Navigation, Car, DollarSign, ArrowRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SchemaMarkup from "@/components/SchemaMarkup";
import { useQuery } from "@tanstack/react-query";
// LocationSchema component not yet created, so commenting out for now
// import LocationSchema from "@/components/LocationSchema";

interface CarbonCountyMunicipalityPageProps {
  municipalitySlug: string;
}

export function CarbonCountyMunicipalityPage({ municipalitySlug }: CarbonCountyMunicipalityPageProps) {
  const municipality = CARBON_COUNTY_MUNICIPALITIES.find(m => m.slug === municipalitySlug);
  
  // Fetch featured vehicles for the section
  const { data: vehicles = [] } = useQuery({
    queryKey: ['/api/vehicles'],
    staleTime: 1000 * 60 * 5,
  });

  // Get 3 featured vehicles for display
  const featuredVehicles = (vehicles as any[]).slice(0, 3);
  
  if (!municipality) {
    return <div>Municipality not found</div>;
  }

  const pageTitle = `${municipality.name} ${municipality.type} Golf Carts | Carbon County Golf Carts`;
  const metaDescription = `Golf cart sales, rentals & service in ${municipality.name} ${municipality.type}, Carbon County, PA. EVOLUTION & DENAGO electric golf carts. Professional installation & maintenance.`;

  // Google Maps embed URL for the specific municipality
  const mapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d-75.7413!3d40.8473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${municipality.name.replace(' ', '%20')}%2C%20Carbon%20County%2C%20PA!5e0!3m2!1sen!2sus!4v1234567890`;

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead 
        title={pageTitle}
        description={metaDescription}
        keywords={`${municipality.name} golf carts, ${municipality.name} ${municipality.type} PA, Carbon County golf cart sales, electric golf carts ${municipality.name}`}
        canonicalUrl={`https://carbongolfcarts.com${municipality.url}`}
        ogImage="https://carbongolfcarts.com/assets/carbon-county-golf-carts-logo.png"
      />

      {/* LocationSchema component to be added later */}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-theme-primary to-blue-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 bg-theme-orange text-white">
              Carbon County Golf Carts
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Golf Carts in {municipality.name} {municipality.type}
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Premium electric golf carts, professional service, and expert maintenance 
              delivered directly to {municipality.name} {municipality.type}, Carbon County, Pennsylvania.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inventory">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  View Our Inventory
                </Button>
              </Link>
              <Link href={`/rentals/${municipality.slug.replace('-borough', '').replace('-township', '')}`}>
                <Button size="lg" variant="outline" className="text-gray-900 bg-white border-white hover:bg-gray-100">
                  Rental Services
                </Button>
              </Link>
              <a href="tel:1-844-844-6638">
                <Button size="lg" variant="outline" className="text-gray-900 bg-white border-white hover:bg-gray-100">
                  Call 1-844-844-6638
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Professional Golf Cart Services in {municipality.name} {municipality.type}
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Carbon County Golf Carts proudly serves {municipality.name} {municipality.type} with 
                  premium electric golf carts from leading manufacturers EVOLUTION and DENAGO. 
                  Our comprehensive services include sales, rentals, maintenance, and parts.
                </p>
                <p>
                  Whether you need a golf cart for recreational use, commercial applications, 
                  or community transportation in {municipality.name} {municipality.type}, 
                  our expert team provides personalized solutions tailored to your specific needs.
                </p>
                <p>
                  We deliver throughout Carbon County, Pennsylvania, ensuring residents of 
                  {municipality.name} {municipality.type} receive prompt, professional service 
                  and reliable golf cart solutions.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-theme-orange" />
                    Service Coverage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We provide complete golf cart services throughout Carbon County, including:
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• {municipality.name} {municipality.type}</li>
                    <li>• All Carbon County municipalities</li>
                    <li>• Surrounding Pennsylvania communities</li>
                    <li>• Regional delivery available</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-theme-orange" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-semibold">Phone: <a href="tel:1-844-844-6638" className="text-theme-orange hover:underline">1-844-844-6638</a></p>
                    <p className="text-gray-600">Email: info@CarbonCountyGolfCarts.com</p>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>Mon-Fri: 9AM-5PM, Sat: 9AM-5PM, Sun: Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-theme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Navigation className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Sales</h3>
                <p className="text-sm text-gray-600">New and certified pre-owned golf carts delivered to {municipality.name}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Rentals</h3>
                <p className="text-sm text-gray-600">Daily, weekly, and monthly rental options for {municipality.name} residents</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-theme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Service</h3>
                <p className="text-sm text-gray-600">Professional maintenance and repair services</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Delivery</h3>
                <p className="text-sm text-gray-600">Professional delivery throughout Carbon County</p>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inventory">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  View Our Inventory
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-gray-900 border-gray-900 hover:bg-gray-900 hover:text-white">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Golf Carts Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Golf Carts Available in {municipality.name}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our premium selection of electric golf carts perfect for {municipality.name} {municipality.type} residents and businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {featuredVehicles.map((vehicle: any) => (
              <Card key={vehicle.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  {vehicle.images && vehicle.images.length > 0 ? (
                    <img 
                      src={vehicle.images[0]} 
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Car className="w-16 h-16 text-gray-400" />
                  )}
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                      <p className="text-sm text-gray-600">{vehicle.brand}</p>
                    </div>
                    <Badge variant={vehicle.inStock ? "default" : "secondary"}>
                      {vehicle.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Seating:</span>
                      <span>{vehicle.specifications?.seatingCapacity || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Battery:</span>
                      <span>{vehicle.specifications?.batteryType || 'Electric'}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-theme-primary">
                      ${vehicle.price?.toLocaleString()}
                    </span>
                  </div>
                  <Link href={`/vehicle/${vehicle.id}`}>
                    <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/inventory">
              <Button size="lg" className="bg-theme-primary hover:bg-blue-800 text-white px-8 py-3">
                View All Vehicles
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Our Service Area: {municipality.name} {municipality.type}, Carbon County
          </h3>
          <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
            <iframe 
              src={mapsUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map of ${municipality.name} ${municipality.type}, Carbon County, PA`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// Generate all Carbon County municipality pages
export function BeaverMeadowsBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="beaver-meadows-borough" />;
}

export function EastSideBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="east-side-borough" />;
}

export function JimThorpeBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="jim-thorpe-borough" />;
}

export function LansfordBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="lansford-borough" />;
}

export function LehightonBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="lehighton-borough" />;
}

export function ParryvilleBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="parryville-borough" />;
}

export function SummitHillBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="summit-hill-borough" />;
}

export function WeatherlyBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="weatherly-borough" />;
}

export function WeissportBoroughPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="weissport-borough" />;
}

// Township Pages (14 total)
export function BanksTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="banks-township" />;
}

export function EastPennTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="east-penn-township" />;
}

export function FranklinTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="franklin-township" />;
}

export function KidderTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="kidder-township" />;
}

export function KlineTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="kline-township" />;
}

export function LausanneTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="lausanne-township" />;
}

export function LehighTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="lehigh-township" />;
}

export function LowerTowamensingTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="lower-towamensing-township" />;
}

export function MahoningTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="mahoning-township" />;
}

export function NesquehoningTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="nesquehoning-township" />;
}

export function PackerTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="packer-township" />;
}

export function PalmertonTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="palmerton-township" />;
}

export function PennForestTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="penn-forest-township" />;
}

export function TowamensingTownshipPage() {
  return <CarbonCountyMunicipalityPage municipalitySlug="towamensing-township" />;
}
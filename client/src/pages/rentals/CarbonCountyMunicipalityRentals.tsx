import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Phone, Calendar, DollarSign, Check } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SchemaMarkup from "@/components/SchemaMarkup";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

interface CarbonCountyMunicipalityRentalPageProps {
  municipalityName: string;
  pageUrl: string;
  zipCodes: string[];
  description: string;
  popularUses: string[];
}

export const CarbonCountyMunicipalityRentalPage = ({ 
  municipalityName, 
  pageUrl, 
  zipCodes, 
  description, 
  popularUses 
}: CarbonCountyMunicipalityRentalPageProps) => {
  const pageTitle = `Golf Cart Rentals in ${municipalityName}, Carbon County PA | Carbon County Golf Carts`;
  const metaDescription = `Premium golf cart rentals in ${municipalityName}, Carbon County, Pennsylvania. Daily, weekly & monthly rates. Street-legal carts with professional delivery. Book online today!`;

  return (
    <>
      <SEOHead 
        title={pageTitle}
        description={metaDescription}
        keywords={`golf cart rentals ${municipalityName}, ${municipalityName} PA golf cart rental, Carbon County golf cart rentals, electric golf cart rental PA`}
        canonicalUrl={`https://carbongolfcarts.com${pageUrl}`}
        ogImage="/attached_assets/a-photograph-of-a-modern-golf-cart-deale_OlTDU4v9StGOZo5AygNb9A_bbx-4nIbSSGW4LKOIV9o3w_1753383770677.png"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-theme-primary to-blue-800 text-white py-16 px-4 bg-cover bg-center bg-no-repeat" style={getHeroBackgroundStyle(`rental-${municipalityName.toLowerCase().replace(/\s+/g, '-')}`)}>
          <div className="max-w-7xl mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4 bg-theme-orange text-white">
                Premium Golf Cart Rentals
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Golf Cart Rentals in {municipalityName}
              </h1>
              <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
                Premium electric golf cart rentals delivered to {municipalityName}, Carbon County, PA. 
                Street-legal carts with full insurance and 24/7 support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:1-844-844-6638">
                  <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white px-8 py-3">
                    Book by Phone: 1-844-844-6638
                  </Button>
                </a>
                <Link to={`/towns/${municipalityName.toLowerCase().replace(/\s+/g, '-')}`}>
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
                    Learn About {municipalityName}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Plans Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {municipalityName} Golf Cart Rental Plans
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Choose the perfect rental duration for your needs in {municipalityName}. 
                All plans include professional delivery, pickup, and 24/7 customer support.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {/* Daily Rental */}
              <Card className="relative border-2 border-gray-200 hover:border-theme-orange transition-colors">
                <CardHeader className="text-center">
                  <Badge variant="secondary" className="mx-auto mb-2">Most Popular</Badge>
                  <CardTitle className="text-2xl">Daily Rental</CardTitle>
                  <div className="text-3xl font-bold text-theme-orange">$89<span className="text-lg text-gray-600">/day</span></div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Street-legal golf cart</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Professional delivery to {municipalityName}</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Full insurance coverage</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />24/7 emergency support</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Seats up to 4 passengers</li>
                  </ul>
                  <Button className="w-full mt-6 bg-theme-orange hover:bg-orange-600" asChild>
                    <a href="tel:1-844-844-6638">Book Daily Rental</a>
                  </Button>
                </CardContent>
              </Card>

              {/* Weekly Rental */}
              <Card className="relative border-2 border-theme-orange">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-theme-orange text-white">Best Value</Badge>
                </div>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Weekly Rental</CardTitle>
                  <div className="text-3xl font-bold text-theme-orange">$549<span className="text-lg text-gray-600">/week</span></div>
                  <p className="text-sm text-green-600">Save $74 vs daily rate</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />All daily rental features</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Extended battery life</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Priority customer support</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Free mid-week check</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Flexible return scheduling</li>
                  </ul>
                  <Button className="w-full mt-6 bg-theme-primary hover:bg-blue-700" asChild>
                    <a href="tel:1-844-844-6638">Book Weekly Rental</a>
                  </Button>
                </CardContent>
              </Card>

              {/* Monthly Rental */}
              <Card className="border-2 border-gray-200 hover:border-theme-primary transition-colors">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Monthly Rental</CardTitle>
                  <div className="text-3xl font-bold text-theme-primary">$1,899<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-sm text-green-600">Save $297 vs weekly rate</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />All weekly rental features</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Monthly maintenance included</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Dedicated account manager</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Upgrade options available</li>
                    <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" />Custom branding available</li>
                  </ul>
                  <Button variant="outline" className="w-full mt-6 border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white" asChild>
                    <a href="tel:1-844-844-6638">Book Monthly Rental</a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Why Choose Us Section */}
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Why Choose Our {municipalityName} Golf Cart Rentals?
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-theme-orange rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Free Delivery</h4>
                  <p className="text-sm text-gray-600">Complimentary delivery and pickup throughout {municipalityName}</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">24/7 Support</h4>
                  <p className="text-sm text-gray-600">Round-the-clock customer service and emergency assistance</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-theme-orange rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Flexible Terms</h4>
                  <p className="text-sm text-gray-600">Daily, weekly, and monthly options with easy booking</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Best Rates</h4>
                  <p className="text-sm text-gray-600">Competitive pricing with no hidden fees</p>
                </div>
              </div>
            </div>

            {/* Local Uses Section */}
            <div className="bg-white rounded-lg p-8 mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Popular Uses in {municipalityName}
              </h3>
              <p className="text-gray-600 mb-6 text-center max-w-3xl mx-auto">
                {description}
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {popularUses.map((use, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Check className="w-5 h-5 text-theme-orange mr-3 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{use}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Section */}
            <div className="text-center bg-theme-primary text-white rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Rent in {municipalityName}?</h3>
              <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
                Call us today to reserve your golf cart rental for {municipalityName}. 
                Our team will handle delivery, setup, and pickup at your convenience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:1-844-844-6638">
                  <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white px-8 py-3">
                    Call Now: 1-844-844-6638
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
                    Request Quote Online
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Borough Rental Pages
export const BeaverMeadowsRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Beaver Meadows"
    pageUrl="/rentals/beaver-meadows"
    zipCodes={["18216"]}
    description="Beaver Meadows' historic mining heritage and small-town charm make golf cart rentals ideal for community tours, local events, and convenient transportation around this tight-knit borough."
    popularUses={["Historic Tours", "Community Events", "Local Transportation", "Senior Mobility", "Recreation", "Shopping Trips"]}
  />
);

export const EastSideRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="East Side"
    pageUrl="/rentals/east-side"
    zipCodes={["18235"]}
    description="East Side's location near recreational facilities and residential areas makes golf cart rentals perfect for convenient local transportation and accessing outdoor recreation areas."
    popularUses={["Local Transportation", "Recreation Access", "Residential Mobility", "Community Events", "Shopping", "Senior Services"]}
  />
);

export const JimThorpeRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Jim Thorpe"
    pageUrl="/rentals/jim-thorpe"
    zipCodes={["18229"]}
    description="Jim Thorpe's status as the 'Switzerland of America' and popular tourist destination makes golf cart rentals perfect for exploring the historic downtown, accessing trails, and touring this beautiful Victorian town."
    popularUses={["Historic Tours", "Tourist Transportation", "Downtown Exploration", "Trail Access", "Event Transportation", "Sightseeing"]}
  />
);

export const LansfordRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Lansford"
    pageUrl="/rentals/lansford"
    zipCodes={["18232"]}
    description="Lansford's mining heritage and residential community make golf cart rentals ideal for local transportation, community events, and exploring the town's historic areas and nearby recreational facilities."
    popularUses={["Local Transportation", "Historic Areas", "Community Events", "Residential Mobility", "Recreation", "Senior Transportation"]}
  />
);

export const LehightonRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Lehighton"
    pageUrl="/rentals/lehighton"
    zipCodes={["18235"]}
    description="Lehighton's role as a regional hub and its proximity to outdoor recreation make golf cart rentals excellent for business transportation, accessing recreational areas, and convenient local mobility."
    popularUses={["Business Transportation", "Recreation Access", "Local Mobility", "Community Events", "Commercial Areas", "Trail Access"]}
  />
);



export const ParryvilleRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Parryville"
    pageUrl="/rentals/parryville"
    zipCodes={["18244"]}
    description="Parryville's small-town atmosphere and rural setting make golf cart rentals perfect for local transportation, accessing recreational areas, and enjoying the peaceful countryside."
    popularUses={["Local Transportation", "Rural Recreation", "Community Events", "Countryside Tours", "Senior Mobility", "Local Errands"]}
  />
);

export const SummitHillRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Summit Hill"
    pageUrl="/rentals/summit-hill"
    zipCodes={["18250"]}
    description="Summit Hill's elevated location and historic mining heritage make golf cart rentals excellent for exploring the town's historic areas, accessing scenic viewpoints, and convenient local transportation."
    popularUses={["Historic Tours", "Scenic Viewpoints", "Local Transportation", "Community Events", "Mining Heritage Tours", "Recreation"]}
  />
);

export const WeatherlyRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Weatherly"
    pageUrl="/rentals/weatherly"
    zipCodes={["18255"]}
    description="Weatherly's location in the Pocono Mountains region and access to outdoor recreation make golf cart rentals perfect for exploring mountain trails, accessing recreational facilities, and local transportation."
    popularUses={["Mountain Recreation", "Trail Access", "Local Transportation", "Outdoor Activities", "Scenic Tours", "Community Events"]}
  />
);

export const WeissportRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Weissport"
    pageUrl="/rentals/weissport"
    zipCodes={["18235"]}
    description="Weissport's canal heritage and riverside location make golf cart rentals ideal for accessing the Lehigh Canal towpath, exploring historic areas, and convenient local transportation."
    popularUses={["Canal Towpath Access", "Historic Tours", "River Recreation", "Local Transportation", "Trail Access", "Community Events"]}
  />
);

// Township Rental Pages
export const BanksRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Banks"
    pageUrl="/rentals/banks"
    zipCodes={["18254"]}
    description="Banks Township's rural character and outdoor recreation opportunities make golf cart rentals perfect for property management, accessing recreational areas, and rural transportation needs."
    popularUses={["Rural Property Management", "Recreation Access", "Outdoor Activities", "Property Maintenance", "Rural Transportation", "Land Management"]}
  />
);

export const EastPennRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="East Penn"
    pageUrl="/rentals/east-penn"
    zipCodes={["18235"]}
    description="East Penn Township's mix of residential and recreational areas makes golf cart rentals excellent for local transportation, accessing parks and trails, and convenient community mobility."
    popularUses={["Local Transportation", "Park Access", "Trail Transportation", "Residential Areas", "Community Events", "Recreation"]}
  />
);

export const FranklinRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Franklin"
    pageUrl="/rentals/franklin"
    zipCodes={["18235"]}
    description="Franklin Township's rural setting and recreational opportunities make golf cart rentals ideal for property management, accessing outdoor areas, and efficient rural transportation."
    popularUses={["Rural Property Tours", "Recreation Access", "Property Management", "Outdoor Activities", "Rural Transportation", "Land Maintenance"]}
  />
);

export const KidderRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Kidder"
    pageUrl="/rentals/kidder"
    zipCodes={["18642"]}
    description="Kidder Township's Pocono Mountain location and numerous recreational facilities make golf cart rentals perfect for accessing resort areas, lake properties, and mountain recreation."
    popularUses={["Resort Transportation", "Lake Access", "Mountain Recreation", "Vacation Properties", "Trail Access", "Outdoor Activities"]}
  />
);

export const LausanneRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Lausanne"
    pageUrl="/rentals/lausanne"
    zipCodes={["18255"]}
    description="Lausanne Township's mountain setting and outdoor recreation access make golf cart rentals excellent for exploring trails, accessing recreational areas, and mountain property transportation."
    popularUses={["Mountain Trails", "Recreation Access", "Property Transportation", "Outdoor Activities", "Trail Exploration", "Scenic Tours"]}
  />
);

export const LehighRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Lehigh"
    pageUrl="/rentals/lehigh"
    zipCodes={["18661"]}
    description="Lehigh Township's rural character and proximity to recreational areas make golf cart rentals perfect for property management, accessing outdoor recreation, and rural transportation needs."
    popularUses={["Rural Property Management", "Recreation Access", "Property Tours", "Outdoor Activities", "Rural Transportation", "Land Management"]}
  />
);

export const MahoningRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Mahoning"
    pageUrl="/rentals/mahoning"
    zipCodes={["18235"]}
    description="Mahoning Township's mix of residential and recreational areas makes golf cart rentals excellent for local transportation, accessing parks and outdoor facilities, and community mobility."
    popularUses={["Local Transportation", "Park Access", "Recreation Transportation", "Residential Areas", "Community Events", "Outdoor Access"]}
  />
);

export const PackerRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Packer"
    pageUrl="/rentals/packer"
    zipCodes={["18255"]}
    description="Packer Township's mountain setting and outdoor recreation opportunities make golf cart rentals ideal for accessing trails, exploring mountain areas, and recreational transportation."
    popularUses={["Mountain Trails", "Recreation Access", "Outdoor Exploration", "Trail Transportation", "Scenic Tours", "Mountain Activities"]}
  />
);

export const PennForestRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Penn Forest"
    pageUrl="/rentals/penn-forest"
    zipCodes={["18229"]}
    description="Penn Forest Township's extensive recreational areas and outdoor attractions make golf cart rentals perfect for accessing trails, parks, and recreational facilities throughout this large township."
    popularUses={["Trail Access", "Recreation Areas", "Park Transportation", "Outdoor Activities", "Scenic Tours", "Property Access"]}
  />
);

export const TowamensingRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Towamensing"
    pageUrl="/rentals/towamensing"
    zipCodes={["18235"]}
    description="Towamensing Township's rural character and recreational opportunities make golf cart rentals excellent for property management, accessing outdoor areas, and efficient rural transportation."
    popularUses={["Rural Property Management", "Recreation Access", "Property Tours", "Outdoor Activities", "Rural Transportation", "Land Maintenance"]}
  />
);

// Additional Township Rental Pages for the corrected 23 municipalities
export const KlineRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Kline"
    pageUrl="/rentals/kline"
    zipCodes={["18232"]}
    description="Kline Township's rural setting and recreational opportunities make golf cart rentals ideal for property management, accessing outdoor areas, and efficient rural transportation."
    popularUses={["Rural Property Management", "Recreation Access", "Property Tours", "Outdoor Activities", "Rural Transportation", "Land Maintenance"]}
  />
);

export const LowerTowamensingRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Lower Towamensing"
    pageUrl="/rentals/lower-towamensing"
    zipCodes={["18235"]}
    description="Lower Towamensing Township's mix of residential and recreational areas makes golf cart rentals excellent for local transportation, accessing parks and trails, and convenient community mobility."
    popularUses={["Local Transportation", "Park Access", "Trail Transportation", "Residential Areas", "Community Events", "Recreation"]}
  />
);

export const NesquehoningTownshipRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Nesquehoning Township"
    pageUrl="/rentals/nesquehoning-township"
    zipCodes={["18240"]}
    description="Nesquehoning Township's rural character and outdoor recreation access make golf cart rentals perfect for property management, accessing trails and parks, and rural transportation needs."
    popularUses={["Rural Property Management", "Trail Access", "Park Transportation", "Property Tours", "Community Events", "Recreation"]}
  />
);

export const PalmertonTownshipRentalPage = () => (
  <CarbonCountyMunicipalityRentalPage
    municipalityName="Palmerton Township"
    pageUrl="/rentals/palmerton-township"
    zipCodes={["18071"]}
    description="Palmerton Township's location near Blue Mountain and outdoor recreation areas makes golf cart rentals ideal for accessing trails, recreational facilities, and rural property management."
    popularUses={["Trail Access", "Blue Mountain Recreation", "Rural Property Management", "Outdoor Activities", "Property Tours", "Land Management"]}
  />
);
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Calendar, DollarSign, Truck } from "lucide-react";
import AllSchemas from "@/components/schema/AllSchemas";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

// Generic rental page component for Lehigh County municipalities
const LehighCountyMunicipalityRentalPage = ({ 
  municipalityName, 
  pageUrl,
  zipCodes,
  description,
  popularUses
}: {
  municipalityName: string;
  pageUrl: string;
  zipCodes: string[];
  description: string;
  popularUses: string[];
}) => {
  const pageTitle = `${municipalityName} Golf Cart Rentals | Lehigh County Golf Carts`;
  const metaDescription = `Golf cart rentals in ${municipalityName}, PA. Daily, weekly, monthly rates. Free delivery in Lehigh County. EVOLUTION & DENAGO electric golf carts available.`;

  const rentalPlans = [
    {
      duration: "Daily",
      price: "$89",
      description: "Perfect for events, golf rounds, or short-term needs",
      features: ["Free delivery & pickup", "Insurance included", "24/7 support"]
    },
    {
      duration: "Weekly", 
      price: "$399",
      description: "Ideal for extended stays or week-long events",
      features: ["30% savings vs daily", "Free delivery & pickup", "Priority support"]
    },
    {
      duration: "Monthly",
      price: "$999",
      description: "Best value for long-term transportation needs", 
      features: ["60% savings vs daily", "Free maintenance", "Replacement guarantee"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`${municipalityName} golf cart rental, Lehigh County golf cart rental, ${municipalityName} PA golf cart, daily golf cart rental, weekly golf cart rental, monthly golf cart rental`} />
        <link rel="canonical" href={`https://lehighgolfcarts.com${pageUrl}`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={`https://lehighgolfcarts.com${pageUrl}`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_OlTDU4v9StGOZo5AygNb9A_bbx-4nIbSSGW4LKOIV9o3w_1753383770677.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content="https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_OlTDU4v9StGOZo5AygNb9A_bbx-4nIbSSGW4LKOIV9o3w_1753383770677.png" />
        <meta name="twitter:site" content="@LehighCountyGolfCarts" />
        <meta name="geo.region" content="US-PA" />
        <meta name="geo.placename" content={`${municipalityName}, Pennsylvania`} />
        <meta name="geo.position" content="40.6023;-75.4714" />
        <meta name="ICBM" content="40.6023, -75.4714" />
      </Helmet>

      <AllSchemas 
        pageType="services"
        pageData={{
          title: pageTitle,
          description: metaDescription,
          url: `https://lehighgolfcarts.com${pageUrl}`,
          serviceName: "Golf Cart Rentals",
          serviceDescription: `Professional golf cart rental services in ${municipalityName}, Lehigh County, Pennsylvania`,
          serviceOffers: rentalPlans.map(plan => ({
            name: `${plan.duration} Rental`,
            price: plan.price,
            description: plan.description
          }))
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Hero Section */}
        <section 
          className="relative py-20 px-4 text-center text-white bg-cover bg-center bg-no-repeat"
          style={getHeroBackgroundStyle(pageUrl)}
        >
          <div className="container mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 mb-4 text-blue-200">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">Serving {municipalityName}, Pennsylvania</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {municipalityName} Golf Cart
              <span className="block text-orange-400">Rentals</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Premium EVOLUTION & DENAGO electric golf cart rentals for {municipalityName} residents and visitors. 
              Daily, weekly, and monthly rental options with free delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Rental
                </Button>
              </Link>
              <Link to="/inventory">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 text-lg font-semibold">
                  <Star className="mr-2 h-5 w-5" />
                  View Fleet
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Rental Plans */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                {municipalityName} Golf Cart Rental Plans
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the perfect rental duration for your needs. All plans include free delivery and pickup in {municipalityName}.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {rentalPlans.map((plan, index) => (
                <Card key={index} className={`relative ${index === 1 ? 'border-orange-500 border-2' : ''}`}>
                  {index === 1 && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-orange-500 text-white px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl text-blue-900">{plan.duration}</CardTitle>
                    <div className="text-4xl font-bold text-orange-500">{plan.price}</div>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-orange-500" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact">
                      <Button className="w-full mt-6 bg-blue-900 hover:bg-blue-800">
                        Select {plan.duration}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Uses */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                  Popular Rental Uses in {municipalityName}
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {popularUses.map((use, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm font-medium">{use}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Truck className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">Free Delivery</h3>
                        <p className="text-sm text-gray-600">Within {municipalityName} and surrounding areas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <DollarSign className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">Competitive Pricing</h3>
                        <p className="text-sm text-gray-600">Best rental rates in Lehigh County</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Clock className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">24/7 Support</h3>
                        <p className="text-sm text-gray-600">Round-the-clock assistance during your rental</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 bg-blue-900 text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Rent in {municipalityName}?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today to check availability and book your golf cart rental.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-orange-400" />
                <div className="text-left">
                  <div className="font-semibold">(610) 555-0123</div>
                  <div className="text-sm text-blue-200">Call now for instant quote</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-orange-400" />
                <div className="text-left">
                  <div className="font-semibold">info@lehighgolfcarts.com</div>
                  <div className="text-sm text-blue-200">Email us your requirements</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-3">
                  Book Online
                </Button>
              </Link>
              <Link to={`/towns/${municipalityName.toLowerCase().replace(/\s+/g, '-')}`}>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
                  Learn About {municipalityName}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Individual municipality rental pages
export const AlburtisRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Alburtis"
    pageUrl="/rentals/alburtis"
    zipCodes={["18011"]}
    description="Golf cart rentals in Alburtis are perfect for navigating this charming borough's residential neighborhoods, local parks, and community events. Our reliable electric golf carts provide convenient transportation for residents and visitors alike."
    popularUses={["Neighborhood Transportation", "Park Access", "Community Events", "Senior Transportation", "Local Errands", "Property Maintenance"]}
  />
);

export const AllentownRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Allentown"
    pageUrl="/rentals/allentown"
    zipCodes={["18101", "18102", "18103", "18104", "18105", "18106", "18109"]}
    description="As Lehigh County's largest city, Allentown offers numerous opportunities for golf cart rentals. From navigating large residential complexes to accessing multiple golf courses and recreational facilities throughout the city."
    popularUses={["Golf Course Transportation", "Large Property Navigation", "Event Transportation", "Campus Mobility", "Facility Management", "Tourist Transportation"]}
  />
);

export const BreinigsvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Breinigsville"
    pageUrl="/rentals/breinigsville"
    zipCodes={["18031"]}
    description="Breinigsville's growing suburban community benefits from golf cart rentals for new residential developments, community amenities, and easy access to local shopping and recreational facilities."
    popularUses={["New Development Tours", "Community Navigation", "Shopping Trips", "Recreational Access", "Property Viewing", "Neighborhood Events"]}
  />
);

export const CatasauquaRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Catasauqua"
    pageUrl="/rentals/catasauqua"
    zipCodes={["18032"]}
    description="Historic Catasauqua's compact layout makes it ideal for golf cart transportation. Perfect for exploring the historic downtown area, accessing the Lehigh River Trail, and navigating residential neighborhoods."
    popularUses={["Historic District Tours", "River Trail Access", "Downtown Shopping", "Residential Transportation", "Senior Mobility", "Event Access"]}
  />
);

export const CenterValleyRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Center Valley"
    pageUrl="/rentals/center-valley"
    zipCodes={["18034"]}
    description="Center Valley's upscale community and proximity to premium golf courses make it a popular destination for golf cart rentals. Ideal for accessing multiple golf clubs and navigating large residential properties."
    popularUses={["Premium Golf Transportation", "Luxury Property Tours", "Country Club Access", "University Campus", "Upscale Shopping", "Estate Management"]}
  />
);

export const CoopersburgRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Coopersburg"
    pageUrl="/rentals/coopersburg"
    zipCodes={["18036"]}
    description="Coopersburg's small-town charm and community-focused events create perfect opportunities for golf cart rentals. Great for local transportation and community event participation."
    popularUses={["Community Events", "Local Transportation", "Park Access", "Small Town Tours", "Senior Transportation", "Local Business Access"]}
  />
);

export const CoplayRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Coplay"
    pageUrl="/rentals/coplay"
    zipCodes={["18037"]}
    description="Coplay's historic borough setting and river access make golf cart rentals practical for both residential transportation and recreational activities along the Lehigh River."
    popularUses={["Historic Borough Tours", "River Access", "Residential Transportation", "Community Events", "Senior Mobility", "Local Errands"]}
  />
);

export const EastTexasRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="East Texas"
    pageUrl="/rentals/east-texas"
    zipCodes={["18046"]}
    description="East Texas's rural setting and agricultural properties make golf cart rentals ideal for property management, farm work, and accessing rural recreational areas."
    popularUses={["Rural Property Management", "Agricultural Use", "Property Tours", "Rural Recreation", "Farm Transportation", "Land Management"]}
  />
);

export const EmmausRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Emmaus"
    pageUrl="/rentals/emmaus"
    zipCodes={["18049"]}
    description="Known as 'The Borough of Parks,' Emmaus offers numerous opportunities for golf cart rentals to access its 20+ parks and recreational facilities, making transportation convenient for residents and visitors."
    popularUses={["Park Transportation", "Recreation Access", "Community Events", "Trail Access", "Senior Transportation", "Family Outings"]}
  />
);

export const FogelsvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Fogelsville"
    pageUrl="/rentals/fogelsville"
    zipCodes={["18051"]}
    description="Fogelsville's mix of residential and commercial areas creates ideal conditions for golf cart rentals, particularly for navigating shopping areas and residential communities."
    popularUses={["Shopping Center Access", "Residential Transportation", "Commercial Area Navigation", "Business Transportation", "Community Access", "Local Errands"]}
  />
);

export const GermansvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Germansville"
    pageUrl="/rentals/germansville"
    zipCodes={["18053"]}
    description="Germansville's rural countryside and agricultural setting make golf cart rentals perfect for property management, rural transportation, and enjoying the scenic rural environment."
    popularUses={["Rural Property Access", "Agricultural Transportation", "Scenic Tours", "Property Management", "Farm Work", "Country Living"]}
  />
);

export const LaurysStationRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Laurys Station"
    pageUrl="/rentals/laurys-station"
    zipCodes={["18059"]}
    description="Laurys Station's historic railroad heritage and rural character provide unique opportunities for golf cart rentals, perfect for exploring the area's history and accessing rural properties."
    popularUses={["Historic Tours", "Rural Transportation", "Property Access", "Community Events", "Heritage Exploration", "Country Property Management"]}
  />
);

export const LimeportRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Limeport"
    pageUrl="/rentals/limeport"
    zipCodes={["18060"]}
    description="Limeport's small community and historic lime industry heritage create opportunities for golf cart rentals for local transportation and exploring the area's industrial history."
    popularUses={["Historic Site Access", "Local Transportation", "Community Events", "Property Access", "Heritage Tours", "Rural Recreation"]}
  />
);

export const MacungieRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Macungie"
    pageUrl="/rentals/macungie"
    zipCodes={["18062"]}
    description="Historic Macungie, famous for Das Awkscht Fescht, offers excellent opportunities for golf cart rentals during festivals, historic downtown tours, and accessing local parks and facilities."
    popularUses={["Festival Transportation", "Historic Downtown Tours", "Event Access", "Park Transportation", "Community Events", "Heritage Tours"]}
  />
);

export const NeffsRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Neffs"
    pageUrl="/rentals/neffs"
    zipCodes={["18065"]}
    description="Neffs' rural agricultural setting makes golf cart rentals ideal for property management, farm work, and enjoying the peaceful countryside environment."
    popularUses={["Agricultural Transportation", "Rural Property Management", "Farm Work", "Country Recreation", "Property Access", "Rural Tours"]}
  />
);

export const NewTripoliRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="New Tripoli"
    pageUrl="/rentals/new-tripoli"
    zipCodes={["18066"]}
    description="New Tripoli's scenic rural beauty and outdoor recreation opportunities make golf cart rentals perfect for exploring the countryside and accessing recreational areas."
    popularUses={["Scenic Tours", "Rural Recreation", "Property Access", "Outdoor Activities", "Mountain Access", "Country Exploration"]}
  />
);

export const OldZionsvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Old Zionsville"
    pageUrl="/rentals/old-zionsville"
    zipCodes={["18068"]}
    description="Old Zionsville's historic village character and rural setting provide ideal conditions for golf cart rentals for both local transportation and heritage exploration."
    popularUses={["Historic Village Tours", "Rural Transportation", "Heritage Exploration", "Community Events", "Property Access", "Country Living"]}
  />
);

export const OrefieldRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Orefield"
    pageUrl="/rentals/orefield"
    zipCodes={["18069"]}
    description="Orefield's growing suburban community and modern residential developments create excellent opportunities for golf cart rentals for neighborhood transportation and community access."
    popularUses={["Suburban Transportation", "Neighborhood Access", "Community Navigation", "Residential Transport", "Local Shopping", "Development Tours"]}
  />
);

export const SchnecksvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Schnecksville"
    pageUrl="/rentals/schnecksville"
    zipCodes={["18078"]}
    description="Home to Lehigh Carbon Community College, Schnecksville offers opportunities for golf cart rentals for campus transportation, community access, and navigating the area's recreational facilities."
    popularUses={["Campus Transportation", "College Events", "Community Access", "Recreational Facilities", "Educational Tours", "Student Transportation"]}
  />
);

export const SlatedaleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Slatedale"
    pageUrl="/rentals/slatedale"
    zipCodes={["18079"]}
    description="Slatedale's historic slate industry heritage and rural setting make golf cart rentals perfect for exploring the area's industrial history and accessing rural properties."
    popularUses={["Historic Site Tours", "Rural Transportation", "Heritage Exploration", "Property Access", "Industrial History", "Country Recreation"]}
  />
);

export const SlatingtonRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Slatington"
    pageUrl="/rentals/slatington"
    zipCodes={["18080"]}
    description="Known as the 'Slate Capital of the World,' Slatington offers unique opportunities for golf cart rentals to explore its rich industrial heritage and historic downtown area."
    popularUses={["Historic Downtown Tours", "Heritage Exploration", "Industrial History", "Community Events", "Main Street Access", "Historic Site Visits"]}
  />
);

export const TrexlertownRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Trexlertown"
    pageUrl="/rentals/trexlertown"
    zipCodes={["18087"]}
    description="Famous for its bicycle racing velodrome, Trexlertown provides opportunities for golf cart rentals for sporting event transportation and accessing recreational facilities."
    popularUses={["Sporting Event Transport", "Velodrome Access", "Recreation Transportation", "Community Events", "Sports Facility Access", "Event Logistics"]}
  />
);

export const WhitehallRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Whitehall"
    pageUrl="/rentals/whitehall"
    zipCodes={["18052"]}
    description="As one of Lehigh County's largest townships, Whitehall offers extensive opportunities for golf cart rentals across its diverse neighborhoods, shopping centers, and recreational facilities."
    popularUses={["Large Township Navigation", "Shopping Center Access", "Golf Course Transportation", "Residential Communities", "Recreation Access", "Business Transportation"]}
  />
);

export const ZionsvilleRentalPage = () => (
  <LehighCountyMunicipalityRentalPage
    municipalityName="Zionsville"
    pageUrl="/rentals/zionsville"
    zipCodes={["18092"]}
    description="Zionsville's historic community character and small-town charm make golf cart rentals ideal for local transportation and community event participation."
    popularUses={["Historic Community Tours", "Local Transportation", "Community Events", "Heritage Exploration", "Small Town Navigation", "Residential Access"]}
  />
);
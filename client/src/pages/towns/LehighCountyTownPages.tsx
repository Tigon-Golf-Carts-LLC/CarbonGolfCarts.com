import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Users, Car, Wrench } from "lucide-react";
import AllSchemas from "@/components/schema/AllSchemas";

// Generic page component for Lehigh County municipalities
const LehighCountyMunicipalityPage = ({ 
  municipalityName, 
  pageUrl, 
  zipCodes, 
  population, 
  description,
  localLandmarks,
  golfCourses
}: {
  municipalityName: string;
  pageUrl: string;
  zipCodes: string[];
  population: string;
  description: string;
  localLandmarks: string[];
  golfCourses: string[];
}) => {
  const pageTitle = `${municipalityName} Golf Cart Sales & Rentals | Lehigh County Golf Carts`;
  const metaDescription = `Premium golf cart sales, rentals, and service in ${municipalityName}, PA. Serving Lehigh County with EVOLUTION, DENAGO electric golf carts. Free delivery available.`;
  const businessPhone = "1-844-844-6638";

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`${municipalityName} golf carts, Lehigh County golf cart sales, ${municipalityName} PA golf cart rental, electric golf carts ${municipalityName}, EVOLUTION golf carts, DENAGO golf carts`} />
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
        pageType="location"
        pageData={{
          title: `${municipalityName} Golf Cart Sales & Rentals | Lehigh County Golf Carts`,
          description: metaDescription,
          url: `https://lehighgolfcarts.com${pageUrl}`,
          locationName: municipalityName,
          locationType: "Municipality"
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Hero Section */}
        <section className="relative py-20 px-4 text-center bg-gradient-to-r from-blue-900 to-blue-700 text-white">
          <div className="container mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 mb-4 text-blue-200">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">Serving {municipalityName}, Pennsylvania</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {municipalityName} Golf Cart
              <span className="block text-orange-400">Sales & Rentals</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Premium EVOLUTION & DENAGO electric golf carts for {municipalityName} residents and businesses. 
              Professional service, competitive pricing, free local delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/inventory">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold">
                  <Car className="mr-2 h-5 w-5" />
                  View Inventory
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 text-lg font-semibold">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Municipal Information */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-2xl text-blue-900">About {municipalityName}</CardTitle>
                    <CardDescription className="text-lg">Golf Cart Services in Lehigh County, PA</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-gray-700 leading-relaxed">
                      {description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                          <MapPin className="h-5 w-5 mr-2 text-orange-500" />
                          Local Information
                        </h3>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div><strong>Population:</strong> {population}</div>
                          <div><strong>ZIP Codes:</strong> {zipCodes.join(", ")}</div>
                          <div><strong>County:</strong> Lehigh County</div>
                          <div><strong>State:</strong> Pennsylvania</div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                          <Clock className="h-5 w-5 mr-2 text-orange-500" />
                          Service Hours
                        </h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                          <div>Saturday: 9:00 AM - 5:00 PM</div>
                          <div>Sunday: 10:00 AM - 4:00 PM</div>
                        </div>
                      </div>
                    </div>

                    {localLandmarks.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-blue-900 mb-3">Local Landmarks & Attractions</h3>
                        <div className="flex flex-wrap gap-2">
                          {localLandmarks.map((landmark, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {landmark}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {golfCourses.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-blue-900 mb-3">Local Golf Courses</h3>
                        <div className="flex flex-wrap gap-2">
                          {golfCourses.map((course, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Services Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl text-blue-900">Our Services</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Car className="h-5 w-5 text-orange-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Golf Cart Sales</h4>
                        <p className="text-xs text-gray-600">New & used EVOLUTION and DENAGO models</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-orange-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Rental Services</h4>
                        <p className="text-xs text-gray-600">Daily, weekly, and monthly rentals</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Wrench className="h-5 w-5 text-orange-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">Service & Repair</h4>
                        <p className="text-xs text-gray-600">Professional maintenance and repairs</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl text-blue-900">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-orange-500" />
                      <div>
                        <p className="font-semibold text-sm">(610) 555-0123</p>
                        <p className="text-xs text-gray-600">Call for immediate assistance</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-orange-500" />
                      <div>
                        <p className="font-semibold text-sm">info@lehighgolfcarts.com</p>
                        <p className="text-xs text-gray-600">Email us your questions</p>
                      </div>
                    </div>
                    <a href={`tel:${businessPhone}`}>
                      <Button className="w-full bg-blue-900 hover:bg-blue-800">
                        Call {businessPhone}
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-blue-900 text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience {municipalityName}'s Premier Golf Cart Service?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Join hundreds of satisfied customers across Lehigh County who trust us for their golf cart needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/inventory">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-3">
                  Browse Inventory
                </Button>
              </Link>
              <Link to={`/rentals/${municipalityName.toLowerCase().replace(/\s+/g, '-')}`}>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
                  View Rentals
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Individual municipality pages
export const AlburtisPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Alburtis"
    pageUrl="/towns/alburtis"
    zipCodes={["18011"]}
    population="2,596"
    description="Alburtis is a charming borough in Lehigh County, Pennsylvania, known for its close-knit community and suburban charm. Our golf cart services serve both residential customers and local businesses, providing reliable transportation solutions for this growing community."
    localLandmarks={["Alburtis Community Park", "Lock Ridge Trail", "Lehigh County Historical Society"]}
    golfCourses={["Olde Homestead Golf Club", "Rolling Green Golf Course"]}
  />
);

export const AllentownPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Allentown"
    pageUrl="/towns/allentown"
    zipCodes={["18101", "18102", "18103", "18104", "18105", "18106", "18109"]}
    population="125,845"
    description="As the largest city in Lehigh County and third-largest in Pennsylvania, Allentown is a major economic hub with diverse neighborhoods and extensive recreational facilities. Our golf cart services cater to the city's numerous golf courses, residential communities, and commercial establishments."
    localLandmarks={["PPL Center", "Allentown Art Museum", "Coca-Cola Park", "Cedar Creek Parkway", "West Park"]}
    golfCourses={["Allentown Municipal Golf Course", "Woodstone Country Club", "Whitetail Golf Club"]}
  />
);

export const BreinigsvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Breinigsville"
    pageUrl="/towns/breinigsville"
    zipCodes={["18031"]}
    population="7,495"
    description="Breinigsville is a rapidly growing community in Lehigh County, featuring new residential developments and modern amenities. Our golf cart services support the area's expanding suburban lifestyle and recreational needs."
    localLandmarks={["Breinigsville Park", "Upper Macungie Township Building", "Lehigh Valley Mall"]}
    golfCourses={["Bear Creek Golf Club", "Shepherd Hills Golf Club"]}
  />
);

export const CatasauquaPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Catasauqua"
    pageUrl="/towns/catasauqua"
    zipCodes={["18032"]}
    population="6,518"
    description="Historic Catasauqua, known as 'The Cement City,' is a borough rich in industrial heritage along the Lehigh River. Our golf cart services serve both the historic downtown area and surrounding residential neighborhoods."
    localLandmarks={["Catasauqua Park & Pool", "Historic Downtown Catasauqua", "Lehigh River Trail", "George Taylor House"]}
    golfCourses={["Northampton Country Club", "Green Pond Country Club"]}
  />
);

export const CenterValleyPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Center Valley"
    pageUrl="/towns/center-valley"
    zipCodes={["18034"]}
    population="8,500"
    description="Center Valley is an upscale unincorporated community known for its excellent schools, shopping centers, and proximity to DeSales University. Our premium golf cart services cater to the area's affluent residential communities and recreational facilities."
    localLandmarks={["DeSales University", "Center Valley Club", "Promenade Shops", "Saucon Valley Country Club"]}
    golfCourses={["Saucon Valley Country Club", "Bethlehem Golf Club", "Green Pond Country Club"]}
  />
);

export const CoopersburgPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Coopersburg"
    pageUrl="/towns/coopersburg"
    zipCodes={["18036"]}
    population="2,447"
    description="Coopersburg is a small borough in southern Lehigh County, offering small-town charm with modern conveniences. Our golf cart services support the community's recreational activities and local businesses."
    localLandmarks={["Coopersburg Borough Park", "Coopersburg Community Day", "Liberty Bell Museum Replica"]}
    golfCourses={["Limekiln Golf Club", "Shepherd Hills Golf Club"]}
  />
);

export const CoplayPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Coplay"
    pageUrl="/towns/coplay"
    zipCodes={["18037"]}
    population="3,348"
    description="Coplay is a historic borough known for its cement manufacturing heritage and close community ties. Our golf cart services serve residential areas and support local recreational activities along the Lehigh River."
    localLandmarks={["Coplay Cement Company Kilns", "Coplay Borough Park", "Lehigh River Trail"]}
    golfCourses={["Northampton Country Club", "Green Pond Country Club"]}
  />
);

export const EastTexasPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="East Texas"
    pageUrl="/towns/east-texas"
    zipCodes={["18046"]}
    population="1,200"
    description="East Texas is a small rural community in Lehigh County, characterized by agricultural lands and residential properties. Our golf cart services provide convenient transportation for rural properties and recreational use."
    localLandmarks={["East Texas Fire Company", "Local Farmlands", "Rural Heritage Sites"]}
    golfCourses={["Center Valley Club", "Brookside Country Club"]}
  />
);

export const EmmausPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Emmaus"
    pageUrl="/towns/emmaus"
    zipCodes={["18049"]}
    population="11,652"
    description="Emmaus is a vibrant borough known as 'The Borough of Parks' with over 20 parks and recreational facilities. Our golf cart services support the community's active lifestyle and numerous outdoor activities."
    localLandmarks={["Emmaus Community Park", "Kemmerer Park", "East Penn School District", "Emmaus Theatre"]}
    golfCourses={["Whitetail Golf Club", "Steel Club"]}
  />
);

export const FogelsvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Fogelsville"
    pageUrl="/towns/fogelsville"
    zipCodes={["18051"]}
    population="3,500"
    description="Fogelsville is an unincorporated community in Lehigh County, featuring a mix of residential and commercial development. Our golf cart services cater to both residential customers and local businesses in this growing area."
    localLandmarks={["Fogelsville Hotel", "Route 100 Corridor", "Local Shopping Centers"]}
    golfCourses={["Olde Homestead Golf Club", "Iron Lakes Country Club"]}
  />
);

export const GermansvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Germansville"
    pageUrl="/towns/germansville"
    zipCodes={["18053"]}
    population="850"
    description="Germansville is a small rural community in northern Lehigh County, surrounded by scenic countryside and agricultural lands. Our golf cart services provide practical transportation solutions for rural properties and recreational activities."
    localLandmarks={["Germansville Fire Company", "Rural Countryside", "Historic Farmsteads"]}
    golfCourses={["Bucknell Golf Club", "Woodstone Country Club"]}
  />
);

export const LaurysStationPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Laurys Station"
    pageUrl="/towns/laurys-station"
    zipCodes={["18059"]}
    population="1,100"
    description="Laurys Station is a historic railroad community in Lehigh County, maintaining its rural character while offering modern amenities. Our golf cart services support both residential needs and recreational activities in this charming area."
    localLandmarks={["Historic Railroad Heritage", "Laurys Station Fire Company", "Scenic Rural Roads"]}
    golfCourses={["Center Valley Club", "Woodstone Country Club"]}
  />
);

export const LimeportPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Limeport"
    pageUrl="/towns/limeport"
    zipCodes={["18060"]}
    population="650"
    description="Limeport is a small unincorporated community known for its historic lime industry heritage and rural setting. Our golf cart services provide convenient transportation for residents and support local recreational activities."
    localLandmarks={["Historic Lime Quarries", "Limeport Stadium", "Rural Heritage Sites"]}
    golfCourses={["Green Pond Country Club", "Northampton Country Club"]}
  />
);

export const MacungiePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Macungie"
    pageUrl="/towns/macungie"
    zipCodes={["18062"]}
    population="3,257"
    description="Macungie is a historic borough in Lehigh County, famous for its annual Das Awkscht Fescht and well-preserved Victorian architecture. Our golf cart services serve both the historic downtown area and surrounding residential neighborhoods."
    localLandmarks={["Macungie Memorial Park", "Historic Main Street", "Das Awkscht Fescht Grounds", "Macungie Institute"]}
    golfCourses={["Olde Homestead Golf Club", "Bear Creek Golf Club"]}
  />
);

export const NeffsPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Neffs"
    pageUrl="/towns/neffs"
    zipCodes={["18065"]}
    population="900"
    description="Neffs is a small rural community in Lehigh County, characterized by its agricultural heritage and scenic countryside. Our golf cart services provide practical transportation solutions for rural properties and recreational use."
    localLandmarks={["Neffs Fire Company", "Agricultural Lands", "Historic Rural Roads"]}
    golfCourses={["Center Valley Club", "Woodstone Country Club"]}
  />
);

export const NewTripoliPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="New Tripoli"
    pageUrl="/towns/new-tripoli"
    zipCodes={["18066"]}
    population="2,800"
    description="New Tripoli is a charming rural community in Lehigh County, known for its scenic beauty and outdoor recreation opportunities. Our golf cart services support residential customers and recreational activities in this picturesque area."
    localLandmarks={["New Tripoli Fire Company", "Scenic Mountain Views", "Rural Heritage Trail"]}
    golfCourses={["Woodstone Country Club", "Bucknell Golf Club"]}
  />
);

export const OldZionsvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Old Zionsville"
    pageUrl="/towns/old-zionsville"
    zipCodes={["18068"]}
    population="1,200"
    description="Old Zionsville is a historic community in Lehigh County, maintaining its rural character and agricultural roots. Our golf cart services provide convenient transportation for residents and support local recreational activities."
    localLandmarks={["Historic Village Center", "Old Zionsville Fire Company", "Rural Heritage Sites"]}
    golfCourses={["Green Pond Country Club", "Northampton Country Club"]}
  />
);

export const OrefieldPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Orefield"
    pageUrl="/towns/orefield"
    zipCodes={["18069"]}
    population="6,500"
    description="Orefield is a growing unincorporated community in Lehigh County, featuring modern residential developments and convenient access to major highways. Our golf cart services cater to the area's suburban lifestyle and recreational needs."
    localLandmarks={["Orefield Middle School", "Route 309 Corridor", "Residential Communities"]}
    golfCourses={["Whitetail Golf Club", "Steel Club"]}
  />
);

export const SchnecksvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Schnecksville"
    pageUrl="/towns/schnecksville"
    zipCodes={["18078"]}
    population="8,200"
    description="Schnecksville is a vibrant community in Lehigh County, home to Lehigh Carbon Community College and various recreational facilities. Our golf cart services support both residential and educational institution needs."
    localLandmarks={["Lehigh Carbon Community College", "Trexler Memorial Park", "Schnecksville Fire Company"]}
    golfCourses={["Woodstone Country Club", "Steel Club"]}
  />
);

export const SlatedalePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Slatedale"
    pageUrl="/towns/slatedale"
    zipCodes={["18079"]}
    population="2,100"
    description="Slatedale is a historic community in Lehigh County, known for its slate industry heritage and rural setting. Our golf cart services provide practical transportation solutions for residents and support recreational activities."
    localLandmarks={["Historic Slate Quarries", "Slatedale Fire Company", "Rural Heritage Trail"]}
    golfCourses={["Bucknell Golf Club", "Woodstone Country Club"]}
  />
);

export const SlatingtonPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Slatington"
    pageUrl="/towns/slatington"
    zipCodes={["18080"]}
    population="4,232"
    description="Slatington is the 'Slate Capital of the World,' a historic borough with a rich industrial heritage. Our golf cart services serve both the historic downtown area and surrounding residential neighborhoods."
    localLandmarks={["Slatington Main Street", "Historic Slate Works", "Slatington Community Park", "Memorial Park"]}
    golfCourses={["Bucknell Golf Club", "Mountain Manor Inn & Golf Club"]}
  />
);

export const TrexlertownPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Trexlertown"
    pageUrl="/towns/trexlertown"
    zipCodes={["18087"]}
    population="2,500"
    description="Trexlertown is a small community in Lehigh County, known for its bicycle racing velodrome and suburban residential areas. Our golf cart services cater to the community's recreational activities and residential needs."
    localLandmarks={["Trexlertown Velodrome", "Trexler Memorial Park", "Lehigh Valley Velodrome"]}
    golfCourses={["Steel Club", "Whitetail Golf Club"]}
  />
);

export const WhitehallPage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Whitehall"
    pageUrl="/towns/whitehall"
    zipCodes={["18052"]}
    population="27,436"
    description="Whitehall is one of the largest townships in Lehigh County, featuring diverse neighborhoods, excellent schools, and numerous recreational facilities. Our comprehensive golf cart services serve both residential communities and commercial establishments throughout this growing township."
    localLandmarks={["Whitehall Township Building", "Mickley Run Golf Club", "Lehigh Valley Mall", "Cedar Creek Parkway"]}
    golfCourses={["Mickley Run Golf Club", "Woodstone Country Club", "Whitetail Golf Club"]}
  />
);

export const ZionsvillePage = () => (
  <LehighCountyMunicipalityPage
    municipalityName="Zionsville"
    pageUrl="/towns/zionsville"
    zipCodes={["18092"]}
    population="1,800"
    description="Zionsville is a historic community in Lehigh County, maintaining its small-town charm while offering access to modern amenities. Our golf cart services support residential customers and local recreational activities."
    localLandmarks={["Historic Village Center", "Zionsville Fire Company", "Rural Heritage Sites"]}
    golfCourses={["Green Pond Country Club", "Northampton Country Club"]}
  />
);
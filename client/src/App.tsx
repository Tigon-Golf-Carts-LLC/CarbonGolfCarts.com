import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import useScrollToTop from "@/hooks/useScrollToTop";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import InventoryPage from "@/pages/InventoryPage";
import RentalsPage from "@/pages/RentalsPage";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import DenagoPage from "@/pages/DenagoPage";
import EvolutionPage from "@/pages/EvolutionPage";
import VehicleDetailPage from "@/pages/VehicleDetailPage";
import ContactPage from "@/pages/ContactPage";
import ThankYouPage from "@/pages/ThankYouPage";
import ShowroomPage from "@/pages/ShowroomPage";
import NotFound from "@/pages/not-found";
import NewInventoryPage from "@/pages/NewInventoryPage";
import NewServicesPage from "@/pages/NewServicesPage";
import NewAboutPage from "@/pages/NewAboutPage";
import EcoImpactPage from "@/pages/EcoImpactPage";

import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";

// Policy Pages
import TermsConditionsPage from "@/pages/policies/TermsConditionsPage";
import ReturnPolicyPage from "@/pages/policies/ReturnPolicyPage";
import DeliveryPolicyPage from "@/pages/policies/DeliveryPolicyPage";
import RentalPolicyPage from "@/pages/policies/RentalPolicyPage";
import StoragePolicyPage from "@/pages/policies/StoragePolicyPage";
import PublishingPolicyPage from "@/pages/policies/PublishingPolicyPage";
import FeedbackPolicyPage from "@/pages/policies/FeedbackPolicyPage";
import CorrectionsPolicyPage from "@/pages/policies/CorrectionsPolicyPage";
import DiversityPolicyPage from "@/pages/policies/DiversityPolicyPage";
import EthicsPolicyPage from "@/pages/policies/EthicsPolicyPage";
import StaffingReportPage from "@/pages/policies/StaffingReportPage";

// Carbon County Municipality Pages (9 Boroughs + 14 Townships = 23 Total)
import {
  BeaverMeadowsBoroughPage, EastSideBoroughPage, JimThorpeBoroughPage, LansfordBoroughPage,
  LehightonBoroughPage, ParryvilleBoroughPage, SummitHillBoroughPage, WeatherlyBoroughPage,
  WeissportBoroughPage, BanksTownshipPage, EastPennTownshipPage, FranklinTownshipPage,
  KidderTownshipPage, KlineTownshipPage, LausanneTownshipPage, LehighTownshipPage,
  LowerTowamensingTownshipPage, MahoningTownshipPage, NesquehoningTownshipPage, PackerTownshipPage,
  PalmertonTownshipPage, PennForestTownshipPage, TowamensingTownshipPage
} from "@/pages/towns/CarbonCountyMunicipalityPages";

// Carbon County Rental Pages (23 Total)
import {
  BeaverMeadowsRentalPage, EastSideRentalPage, JimThorpeRentalPage, LansfordRentalPage,
  LehightonRentalPage, ParryvilleRentalPage, SummitHillRentalPage, WeatherlyRentalPage,
  WeissportRentalPage, BanksRentalPage, EastPennRentalPage, FranklinRentalPage,
  KidderRentalPage, KlineRentalPage, LausanneRentalPage, LehighRentalPage,
  LowerTowamensingRentalPage, MahoningRentalPage, NesquehoningTownshipRentalPage, PackerRentalPage,
  PalmertonTownshipRentalPage, PennForestRentalPage, TowamensingRentalPage
} from "@/pages/rentals/CarbonCountyMunicipalityRentals";

// Note: Individual vehicle detail pages removed - using dynamic VehicleDetailPage instead

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  return res.json();
};

queryClient.setQueryDefaults(['get'], { queryFn: ({ queryKey }) => fetcher(queryKey[0] as string) });

export default function App() {
  useScrollToTop();

  return (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/inventory" component={NewInventoryPage} />
            <Route path="/rentals" component={RentalsPage} />
            <Route path="/services" component={NewServicesPage} />
            <Route path="/about" component={NewAboutPage} />
            <Route path="/denago" component={DenagoPage} />
            <Route path="/evolution" component={EvolutionPage} />
            <Route path="/vehicle/:id" component={VehicleDetailPage} />
            <Route path="/vehicles/:id" component={VehicleDetailPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/thank-you" component={ThankYouPage} />
            <Route path="/showroom" component={ShowroomPage} />
            <Route path="/eco-impact" component={EcoImpactPage} />
            <Route path="/privacy" component={PrivacyPolicyPage} />
            <Route path="/terms" component={TermsOfServicePage} />

            {/* Policy Pages */}
            <Route path="/policies/terms-conditions" component={TermsConditionsPage} />
            <Route path="/policies/return-policy" component={ReturnPolicyPage} />
            <Route path="/policies/delivery-policy" component={DeliveryPolicyPage} />
            <Route path="/policies/rental-policy" component={RentalPolicyPage} />
            <Route path="/policies/storage-policy" component={StoragePolicyPage} />
            <Route path="/policies/publishing-policy" component={PublishingPolicyPage} />
            <Route path="/policies/feedback-policy" component={FeedbackPolicyPage} />
            <Route path="/policies/corrections-policy" component={CorrectionsPolicyPage} />
            <Route path="/policies/diversity-policy" component={DiversityPolicyPage} />
            <Route path="/policies/ethics-policy" component={EthicsPolicyPage} />
            <Route path="/policies/staffing-report" component={StaffingReportPage} />

            {/* Carbon County Municipality Pages - Boroughs (9) */}
            <Route path="/towns/beaver-meadows" component={BeaverMeadowsBoroughPage} />
            <Route path="/towns/beaver-meadows-borough" component={BeaverMeadowsBoroughPage} />
            <Route path="/towns/east-side" component={EastSideBoroughPage} />
            <Route path="/towns/east-side-borough" component={EastSideBoroughPage} />
            <Route path="/towns/jim-thorpe" component={JimThorpeBoroughPage} />
            <Route path="/towns/jim-thorpe-borough" component={JimThorpeBoroughPage} />
            <Route path="/towns/lansford" component={LansfordBoroughPage} />
            <Route path="/towns/lansford-borough" component={LansfordBoroughPage} />
            <Route path="/towns/lehighton" component={LehightonBoroughPage} />
            <Route path="/towns/lehighton-borough" component={LehightonBoroughPage} />
            <Route path="/towns/parryville" component={ParryvilleBoroughPage} />
            <Route path="/towns/parryville-borough" component={ParryvilleBoroughPage} />
            <Route path="/towns/summit-hill" component={SummitHillBoroughPage} />
            <Route path="/towns/summit-hill-borough" component={SummitHillBoroughPage} />
            <Route path="/towns/weatherly" component={WeatherlyBoroughPage} />
            <Route path="/towns/weatherly-borough" component={WeatherlyBoroughPage} />
            <Route path="/towns/weissport" component={WeissportBoroughPage} />
            <Route path="/towns/weissport-borough" component={WeissportBoroughPage} />
            
            {/* Carbon County Municipality Pages - Townships (14) */}
            <Route path="/towns/banks" component={BanksTownshipPage} />
            <Route path="/towns/banks-township" component={BanksTownshipPage} />
            <Route path="/towns/east-penn" component={EastPennTownshipPage} />
            <Route path="/towns/east-penn-township" component={EastPennTownshipPage} />
            <Route path="/towns/franklin" component={FranklinTownshipPage} />
            <Route path="/towns/franklin-township" component={FranklinTownshipPage} />
            <Route path="/towns/kidder" component={KidderTownshipPage} />
            <Route path="/towns/kidder-township" component={KidderTownshipPage} />
            <Route path="/towns/kline" component={KlineTownshipPage} />
            <Route path="/towns/kline-township" component={KlineTownshipPage} />
            <Route path="/towns/lausanne" component={LausanneTownshipPage} />
            <Route path="/towns/lausanne-township" component={LausanneTownshipPage} />
            <Route path="/towns/lehigh" component={LehighTownshipPage} />
            <Route path="/towns/lehigh-township" component={LehighTownshipPage} />
            <Route path="/towns/lower-towamensing" component={LowerTowamensingTownshipPage} />
            <Route path="/towns/lower-towamensing-township" component={LowerTowamensingTownshipPage} />
            <Route path="/towns/mahoning" component={MahoningTownshipPage} />
            <Route path="/towns/mahoning-township" component={MahoningTownshipPage} />
            <Route path="/towns/nesquehoning" component={NesquehoningTownshipPage} />
            <Route path="/towns/nesquehoning-township" component={NesquehoningTownshipPage} />
            <Route path="/towns/packer" component={PackerTownshipPage} />
            <Route path="/towns/packer-township" component={PackerTownshipPage} />
            <Route path="/towns/palmerton" component={PalmertonTownshipPage} />
            <Route path="/towns/palmerton-township" component={PalmertonTownshipPage} />
            <Route path="/towns/penn-forest" component={PennForestTownshipPage} />
            <Route path="/towns/penn-forest-township" component={PennForestTownshipPage} />
            <Route path="/towns/towamensing" component={TowamensingTownshipPage} />
            <Route path="/towns/towamensing-township" component={TowamensingTownshipPage} />

            {/* SEO-friendly URL routes for Carbon County municipalities */}
            <Route path="/beaver-meadows-borough-golf-carts" component={BeaverMeadowsBoroughPage} />
            <Route path="/east-side-borough-golf-carts" component={EastSideBoroughPage} />
            <Route path="/jim-thorpe-borough-golf-carts" component={JimThorpeBoroughPage} />
            <Route path="/lansford-borough-golf-carts" component={LansfordBoroughPage} />
            <Route path="/lehighton-borough-golf-carts" component={LehightonBoroughPage} />
            <Route path="/parryville-borough-golf-carts" component={ParryvilleBoroughPage} />
            <Route path="/summit-hill-borough-golf-carts" component={SummitHillBoroughPage} />
            <Route path="/weatherly-borough-golf-carts" component={WeatherlyBoroughPage} />
            <Route path="/weissport-borough-golf-carts" component={WeissportBoroughPage} />
            <Route path="/banks-township-golf-carts" component={BanksTownshipPage} />
            <Route path="/east-penn-township-golf-carts" component={EastPennTownshipPage} />
            <Route path="/franklin-township-golf-carts" component={FranklinTownshipPage} />
            <Route path="/kidder-township-golf-carts" component={KidderTownshipPage} />
            <Route path="/kline-township-golf-carts" component={KlineTownshipPage} />
            <Route path="/lausanne-township-golf-carts" component={LausanneTownshipPage} />
            <Route path="/lehigh-township-golf-carts" component={LehighTownshipPage} />
            <Route path="/lower-towamensing-township-golf-carts" component={LowerTowamensingTownshipPage} />
            <Route path="/mahoning-township-golf-carts" component={MahoningTownshipPage} />
            <Route path="/nesquehoning-township-golf-carts" component={NesquehoningTownshipPage} />
            <Route path="/packer-township-golf-carts" component={PackerTownshipPage} />
            <Route path="/palmerton-township-golf-carts" component={PalmertonTownshipPage} />
            <Route path="/penn-forest-township-golf-carts" component={PennForestTownshipPage} />
            <Route path="/towamensing-township-golf-carts" component={TowamensingTownshipPage} />

            {/* Carbon County Municipality Rental Pages (23 Total) */}
            <Route path="/rentals/beaver-meadows" component={BeaverMeadowsRentalPage} />
            <Route path="/rentals/east-side" component={EastSideRentalPage} />
            <Route path="/rentals/jim-thorpe" component={JimThorpeRentalPage} />
            <Route path="/rentals/lansford" component={LansfordRentalPage} />
            <Route path="/rentals/lehighton" component={LehightonRentalPage} />
            <Route path="/rentals/parryville" component={ParryvilleRentalPage} />
            <Route path="/rentals/summit-hill" component={SummitHillRentalPage} />
            <Route path="/rentals/weatherly" component={WeatherlyRentalPage} />
            <Route path="/rentals/weissport" component={WeissportRentalPage} />
            <Route path="/rentals/banks" component={BanksRentalPage} />
            <Route path="/rentals/east-penn" component={EastPennRentalPage} />
            <Route path="/rentals/franklin" component={FranklinRentalPage} />
            <Route path="/rentals/kidder" component={KidderRentalPage} />
            <Route path="/rentals/kline" component={KlineRentalPage} />
            <Route path="/rentals/lausanne" component={LausanneRentalPage} />
            <Route path="/rentals/lehigh" component={LehighRentalPage} />
            <Route path="/rentals/lower-towamensing" component={LowerTowamensingRentalPage} />
            <Route path="/rentals/mahoning" component={MahoningRentalPage} />
            <Route path="/rentals/nesquehoning-township" component={NesquehoningTownshipRentalPage} />
            <Route path="/rentals/packer" component={PackerRentalPage} />
            <Route path="/rentals/palmerton-township" component={PalmertonTownshipRentalPage} />
            <Route path="/rentals/penn-forest" component={PennForestRentalPage} />
            <Route path="/rentals/towamensing" component={TowamensingRentalPage} />

            {/* All vehicle detail pages handled by dynamic VehicleDetailPage component */}

            {/* 404 Page */}
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  </HelmetProvider>
  );
}
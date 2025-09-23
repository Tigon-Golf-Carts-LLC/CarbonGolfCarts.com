import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger6PlusImage from "@assets/EVOLUTIOND5RANGER6PLUS_1751893159004_1753135350619.jpg";

export default function EvolutionD5Ranger6PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 6 PLUS"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$11,595"
      image={evolutionD5Ranger6PlusImage}
      seoTitle="EVOLUTION D5 RANGER 6 PLUS"
      seoDescription="Premium EVOLUTION D5 RANGER 6 PLUS electric golf cart in Carbon County PA with extended 6-passenger seating and premium comfort features. Call 570-755-5175."
      seoKeywords="EVOLUTION D5 RANGER 6 PLUS, 6-seat golf cart, extended seating, Atlantic County, New Jersey"
      canonicalUrl="https://carbongolfcarts.com/vehicles/evolution-d5-ranger-6-plus"
      seats="6"
      range="40 miles"
      topSpeed="25 mph"
      driveType="Rear-Wheel Drive"
      features={[
        "Extended 6-Passenger Seating",
        "Premium Comfort Features",
        "Enhanced Performance",
        "Superior Build Quality",
        "Advanced Electrical System",
        "Comfortable Interior",
        "Reliable Operation",
        "Quality Craftsmanship"
      ]}
      description="Extended 6-passenger seating with premium comfort and enhanced features. The EVOLUTION D5 RANGER 6 PLUS provides spacious family transportation with reliable performance for Carbon County adventures."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/6-plus/"
    />
  );
}
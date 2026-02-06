import CityMap from "@/components/city/CityMap";

export const metadata = {
  title: "City Map | Vampire Kansas City",
  description:
    "Explore districts, enter scenes, and discover the city map for Vampire Kansas City.",
};

export default function CityPage() {
  return (
    <main className="city-map-page font-ui">
      <CityMap />
    </main>
  );
}

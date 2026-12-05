import { Catalog } from "@/features/catalogo/components/Catalog";

export default function AretesPage() {
  return (
    <Catalog
      productType="Aretes"
      showSeasons={false}
      showGripFilter={false}
      showPriceFilter={false}
    />
  );
}

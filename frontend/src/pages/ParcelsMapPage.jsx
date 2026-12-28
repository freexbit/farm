// src/pages/ParcelsMapPage.jsx
import { cardStyle } from "../components/layout/styles";
import { ParcelGrid } from "../components/map/ParcelGrid";

export function ParcelsMapPage({ plots = [], selectedPlot, onSelectPlot }) {
  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 12px", fontSize: 17, fontWeight: 700, textAlign: "center" }}>
        필지 위성 지도 및 생육 분석 (NDVI)
      </h2>
      <ParcelGrid
        parcels={plots}
        selectedParcel={selectedPlot}
        onSelectParcel={onSelectPlot}
      />
    </section>
  );
}
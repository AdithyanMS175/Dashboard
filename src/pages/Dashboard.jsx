import { useState } from "react";
import useGeoData from "../hooks/useGeoData";
import DataTable from "../components/DataTable/DataTable";
import MapView from "../components/MapView/MapView";

export default function Dashboard() {
  const data = useGeoData();
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div style={{ height: "100vh",width:"100%", display: "flex", flexDirection: "column" }}>
      
     
      <header
        style={{
          padding: "12px 20px",
          background: "#1e293b",
          color: "white",
          fontSize: "18px",
          fontWeight: "bold"
        }}
      >
        Geo Data Dashboard
      </header>

     
      <div style={{ flex: 1, display: "flex" }}>
        
      
        <div style={{ width: "55%", borderRight: "1px solid #ddd" }}>
          <DataTable
            data={data}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        
        <div style={{ width: "45%" }}>
          <MapView
            data={data}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

      </div>
    </div>
  );
}

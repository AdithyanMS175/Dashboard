import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const normalIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41]
});

const selectedIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  iconSize: [25, 41]
});

export default function MapView({ data, selectedId, onSelect }) {
  return (
    <MapContainer
      center={[10.0, 76.3]}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {data.map((item) => (
        <Marker
          key={item.id}
          position={[item.latitude, item.longitude]}
          icon={item.id === selectedId ? selectedIcon : normalIcon}
          eventHandlers={{
            click: () => onSelect(item.id)
          }}
        >
          <Popup>{item.projectName}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

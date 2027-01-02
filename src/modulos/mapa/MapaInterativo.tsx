import { divIcon, type LatLngTuple } from "leaflet";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Ponto } from "@/paginas/Mapa";

const icone = divIcon({
  className: "rounded-full border-4 border-white bg-azul shadow-md",
  iconSize: [28, 28],
});
export default function MapaInterativo({
  pontos,
  selecionar,
  falhar,
}: {
  pontos: Ponto[];
  selecionar: (ponto: Ponto) => void;
  falhar: () => void;
}) {
  const limites: LatLngTuple[] = pontos.map((p) => [p.latitude, p.longitude]);
  return (
    <MapContainer
      className="z-0 h-[45dvh] min-h-64 rounded-2xl"
      bounds={limites}
      boundsOptions={{ maxZoom: 16, padding: [30, 30] }}
      scrollWheelZoom={false}
      zoomAnimation={false}
      fadeAnimation={false}
      markerZoomAnimation={false}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        eventHandlers={{ tileerror: falhar }}
      />
      {pontos.map((p) => (
        <Marker
          key={p.id}
          icon={icone}
          title={"Chamado #" + p.id + " · " + p.categoria}
          position={[p.latitude, p.longitude]}
          eventHandlers={{
            click: () => selecionar(p),
            keydown: (e) => {
              if (
                e.originalEvent.key === "Enter" ||
                e.originalEvent.key === " "
              ) {
                e.originalEvent.preventDefault();
                selecionar(p);
              }
            },
          }}
        />
      ))}
    </MapContainer>
  );
}

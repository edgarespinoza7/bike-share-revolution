import { getBikeNetworks } from "@/lib/api";
import Map from "@/components/map/Map";
import { MapInteractionProvider } from "@/context/MapInteractionContext";
import { Network } from "@/lib/types";
import { Suspense } from "react";
import Loading from "./loading";

export default async function MapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const networks: Network[] = await getBikeNetworks();

  return (
    <MapInteractionProvider>
      <Suspense fallback={<Loading />}>
        <div className="flex h-[calc(100dvh-3.5rem)] flex-col md:flex-row">
          {/* Sidebar */}
          <div className="order-2 md:order-1 w-full md:w-[550px] h-[60vh] md:h-full overflow-hidden">
            <div className="h-full">{children}</div>
          </div>

          {/* Map */}
          <div className="order-1 md:order-2 w-full h-[40vh] md:h-full md:flex-1">
            <Map networks={networks} />
          </div>
        </div>
      </Suspense>
    </MapInteractionProvider>
  );
}

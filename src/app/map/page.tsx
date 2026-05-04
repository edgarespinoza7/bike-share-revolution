import { getBikeNetworks } from "@/lib/api";
import NetworkList from "@/components/sidebar/NetworkList";
import { Network } from "@/lib/types";

export default async function MapPage() {
  const networks: Network[] = await getBikeNetworks();
  return <NetworkList networks={networks} />;
}

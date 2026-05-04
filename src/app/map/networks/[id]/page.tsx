import { Button } from "@/components/ui/button";
import Link from "next/link";
import NetworkDetailDisplay from "@/components/sidebar/NetworkDetailDisplay";
import { getNetworkDetailsById } from "@/lib/api";
import type { Station } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function NetworkDetailPage({ params }: Props) {
  const { id } = await params;

  if (!id) {
    return (
      <div className="p-4">
        <p>Invalid network ID provided.</p>
        <Button asChild variant="link">
          <Link href="/map">Back to list</Link>
        </Button>
      </div>
    );
  }

  const networkDetails = await getNetworkDetailsById(id);

  if (!networkDetails) {
    return (
      <div className="p-4">
        <p>Network not found or failed to load.</p>
        <Button asChild variant="link">
          <Link href="/map">Back to list</Link>
        </Button>
      </div>
    );
  }

  const stations: Station[] = networkDetails.stations || [];

  return (
    <NetworkDetailDisplay networkDetails={networkDetails} stations={stations} />
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Network Details - ${id}`,
  };
}

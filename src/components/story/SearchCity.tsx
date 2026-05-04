"use client";

import { useEffect, useState } from "react";
import { getNetworkDetailsById } from "@/lib/api";
import {
  Bike,
  ParkingCircle,
  Check,
  ChevronsUpDown,
  ArrowDown,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { Network } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchCity({ networks }: { networks: Network[] }) {
  const [open, setOpen] = useState(false);
  const [selectedNetworkId, setSelectedNetworkId] = useState("bicing");
  const [network, setNetwork] = useState<Network | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      const data = await getNetworkDetailsById(selectedNetworkId);
      setNetwork(data);
      setIsLoading(false);
    };
    fetchDetails();
  }, [selectedNetworkId]);

  const stations = network?.stations ?? [];

  const totalFree = stations.reduce((sum, s) => sum + (s.free_bikes ?? 0), 0);
  const totalEmpty = stations.reduce((sum, s) => sum + (s.empty_slots ?? 0), 0);
  const activeStations = stations.filter(
    (s) => (s.free_bikes ?? 0) > 0 || (s.empty_slots ?? 0) > 0,
  ).length;


  const uniqueCities = networks
    .reduce((acc: Network[], current) => {
      const cityExists = acc.find(
        (n) =>
          n.location.city.toLowerCase() === current.location.city.toLowerCase(),
      );
      if (!cityExists) {
        acc.push(current);
      }
      return acc;
    }, [])
    .sort((a, b) => a.location.city.localeCompare(b.location.city));

  const selectedNetwork = networks.find((n) => n.id === selectedNetworkId);

  return (
    <section className="bg-primary text-white flex flex-col items-center justify-center py-24 px-8 min-h-[80vh]">
      <div className="max-w-3xl w-full">
        <motion.p
          className="text-sm uppercase tracking-widest text-white/40 mb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          LOCAL DATA
        </motion.p>
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Your City, Right Now
        </motion.h2>
        <motion.p
          className="text-xl text-white/70 mb-12 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Search your favorite city and see what is happening now.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white h-16 rounded-2xl px-6 text-lg font-medium transition-all"
              >
                {selectedNetwork ? (
                  <span className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-orange-300" />
                    {selectedNetwork.location.city}
                  </span>
                ) : (
                  "Select city..."
                )}
                <ChevronsUpDown className="ml-2 h-5 w-5 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-[--radix-popover-trigger-width] p-0 bg-white border-accent shadow-2xl overflow-hidden"
              align="start"
            >
              <Command className="bg-white">
                <CommandInput
                  placeholder="Search by city name..."
                  className="h-12 text-primary"
                />
                <CommandList className="max-h-72 scrollbar-hide">
                  <CommandEmpty>No city found.</CommandEmpty>
                  <CommandGroup>
                    {uniqueCities.map((n) => (
                      <CommandItem
                        key={n.id}
                        value={n.location.city}
                        onSelect={() => {
                          setSelectedNetworkId(n.id);
                          setOpen(false);
                        }}
                        className="text-primary hover:bg-accent cursor-pointer py-3 px-4 flex items-center justify-between group"
                      >
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {n.location.city}
                        </span>
                        <Check
                          className={cn(
                            "h-4 w-4 text-primary transition-opacity",
                            selectedNetworkId === n.id
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-[300px] flex flex-col items-center justify-center gap-4 text-white/30"
            >
              <div className="animate-spin rounded-full h-10 w-10 border-2 border-white/10 border-t-orange-300"></div>
              <p className="text-sm tracking-widest uppercase">
                Fetching live data...
              </p>
            </motion.div>
          ) : network ? (
            <motion.div
              key={selectedNetworkId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* City label */}
              <div className="flex items-center gap-2 text-white/50 mb-8">
                <MapPin className="h-4 w-4 shrink-0" />
                <span className="text-sm uppercase tracking-widest">
                  {network.location.city} · {network.name} · Live data
                </span>
              </div>

              {/* Live stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-sm">
                  <Bike
                    className="h-6 w-6 mx-auto mb-4 text-orange-300"
                    strokeWidth={1.5}
                  />
                  <p className="text-4xl md:text-5xl font-bold tabular-nums">
                    {totalFree.toLocaleString()}
                  </p>
                  <p className="text-white/40 text-sm mt-2 uppercase tracking-wider">
                    bikes available
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-sm">
                  <ParkingCircle
                    className="h-6 w-6 mx-auto mb-4 text-orange-300"
                    strokeWidth={1.5}
                  />
                  <p className="text-4xl md:text-5xl font-bold tabular-nums">
                    {totalEmpty.toLocaleString()}
                  </p>
                  <p className="text-white/40 text-sm mt-2 uppercase tracking-wider">
                    empty docks
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-sm">
                  <MapPin
                    className="h-6 w-6 mx-auto mb-4 text-orange-300"
                    strokeWidth={1.5}
                  />
                  <p className="text-4xl md:text-5xl font-bold tabular-nums">
                    {activeStations}
                  </p>
                  <p className="text-white/40 text-sm mt-2 uppercase tracking-wider">
                    active stations
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-12 mb-16 text-center text-white/40"
            >
              <p>Live data temporarily unavailable for this network.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <div className="flex flex-col items-center gap-6 pt-12 border-t border-white/10">
          <p className="text-white/40 text-base italic">
            Every city has a story like this one.
          </p>
          <motion.div
            className="flex flex-col items-center gap-4 text-white/40 mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] font-medium">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-5 w-5 text-orange-300/50" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

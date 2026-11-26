import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Database,
  Layers,
  Plug,
  Server,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  server: Server,
  plug: Plug,
  brain: BrainCircuit,
  sparkles: Sparkles,
  layers: Layers,
  database: Database,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div id="services-heading">
          <SectionHeader
            eyebrow="SERVICES"
            title="MY SERVICES"
            subtitle="Backend engineering, intelligent APIs, and applied AI solutions tailored for reliability and real-world scale."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="flex"
              >
                <GlassCard className="group flex w-full flex-col items-center p-6 text-center sm:p-7">
                  {/* Glowing Circular Icon Badge */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-neon-pink to-neon-red text-white shadow-neon-md transition duration-300 group-hover:scale-110 group-hover:shadow-neon-lg">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-bold text-white">{service.title}</h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-rose-200/75">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-neon-pink/25 bg-maroon-800/70 px-3 py-1 font-mono text-[11px] text-rose-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

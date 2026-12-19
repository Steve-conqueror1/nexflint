export const services = [
  {
    slug: "freight-cargo",
    name: "Freight and Cargo Transportation",
    description:
      "Road transport for full and part loads: goods, equipment and materials moved between towns, depots, factories and the port.",
    audience:
      "Manufacturers, distributors, traders and contractors moving goods in volume.",
  },
  {
    slug: "local-regional",
    name: "Local and Regional Transportation",
    description:
      "Moves within your town or county, and longer runs across Kenya. Regular routes or one-off trips, planned around your schedule.",
    audience:
      "Businesses with regular delivery routes, and individuals moving goods between towns.",
  },
  {
    slug: "supply-chain",
    name: "Supply Chain and Logistics Management",
    description:
      "We plan and coordinate how your goods move from supplier to customer: pickups, storage, deliveries and the paperwork in between, with one point of contact.",
    audience:
      "Growing businesses that want one partner to coordinate their logistics.",
  },
  {
    slug: "cargo-handling",
    name: "Cargo Handling and Distribution",
    description:
      "Loading, offloading, sorting and dispatching goods, including splitting one shipment across several drop-off points.",
    audience:
      "Wholesalers, retailers and suppliers delivering to many customers or branches.",
  },
  {
    slug: "warehousing",
    name: "Warehousing and Storage",
    description:
      "Storage for goods between arrival and delivery, short term or longer, kept ready to dispatch when you need them.",
    audience:
      "Importers holding stock, seasonal businesses and anyone short of space.",
  },
  {
    slug: "business-deliveries",
    name: "Commercial and Business Deliveries",
    description:
      "Scheduled and one-off deliveries of stock, equipment and supplies to shops, offices and work sites.",
    audience:
      "Shops, offices, contractors and suppliers who need goods delivered to their door.",
  },
  {
    slug: "import-export",
    name: "Import and Export Logistics Support",
    description:
      "Getting imports from the port to your premises, and exports from your premises to the port, with coordination on documents and clearance along the way.",
    audience:
      "Importers and exporters, including first-time importers who want guidance.",
  },
].map((service) => ({
  ...service,
  image: `/images/service-photos/${service.slug}.jpg`,
}));

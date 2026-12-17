type Provider = { slug: string; scope: string; source: string };
type Comparison = {
  path: string;
  title: string;
  introduction: string;
  providers: readonly Provider[];
  quoteDetails: readonly string[];
};

export const koperComparisons = {
  lcl: {
    path: "/services/sea/koper-lcl",
    title: "LCL Shipping via Koper",
    introduction: "Compare freight forwarders that publish less-than-container-load services through Koper. Use their local consolidation, warehousing and onward delivery capabilities to choose whom to ask for a quote.",
    providers: [
      {
        slug: "europacific",
        scope: "Asia-to-Koper LCL with deconsolidation at Cargo CFS. The company publishes onward groupage delivery to destinations including Czechia and Slovakia.",
        source: "https://www.europacific.com/en/services/lcl-from-asia-via-koper",
      },
      {
        slug: "intereuropa",
        scope: "Operates a Koper LCL hub for import and export groupage. Ask the local team about the origin warehouse and delivery after deconsolidation.",
        source: "https://www.intereuropa.si/en/services/seaferight/containers",
      },
      {
        slug: "seg-koper",
        scope: "Offers LCL consolidation and container loading and unloading. Its bonded warehouse near the port can support cargo handling and storage.",
        source: "https://seg.si/services/warehousing/",
      },
      {
        slug: "tpg-express",
        scope: "Publishes Koper LCL consolidation, deconsolidation and inland distribution. Ask whether the local charges and final delivery are included.",
        source: "https://expressglobal.com/global-presence/tpg-express-slovenia",
      },
    ],
    quoteDetails: [
      "Give the pickup location, destination postcode and cargo-ready date.",
      "List the piece count, package dimensions, gross weight and any handling requirements.",
      "Ask for separate ocean, consolidation, destination handling, customs and inland charges.",
    ],
  },
  inland: {
    path: "/services/sea/koper-central-europe",
    title: "Koper to Central Europe Freight",
    introduction: "Compare onward delivery from the Port of Koper. The providers below publish road delivery, intermodal services or rail connections to Central Europe.",
    providers: [
      {
        slug: "europacific",
        scope: "Publishes Koper onward delivery to Czechia and Slovakia, including groupage or dedicated road delivery for Slovak LCL shipments.",
        source: "https://www.europacific.com/en/lanes/asia-to-slovakia-via-koper",
      },
      {
        slug: "rail-cargo-logistics",
        scope: "Rail Cargo Group publishes a direct Koper–Sládkovičovo rail service, with onward connections to terminals in Czechia, Poland and Hungary.",
        source: "https://www.railcargo.com/en/network/transfer/sladkovicovo-koper",
      },
      {
        slug: "seg-koper",
        scope: "Publishes intermodal options to and from Koper for Prague, Bratislava, Wrocław, Vienna and Budapest. Ask which terminal and local delivery leg the quote includes.",
        source: "https://seg.si/services/land-transport/",
      },
      {
        slug: "tpg-express",
        scope: "Lists inland distribution from its Koper operation and coverage for Czechia, Slovakia and southern Poland. Confirm the delivery postcode and shipment mode with the local team.",
        source: "https://expressglobal.com/global-presence/tpg-express-slovenia",
      },
    ],
    quoteDetails: [
      "Provide the discharge terminal, container or package details and the delivery postcode.",
      "Ask whether the quote ends at an inland terminal or includes delivery to the consignee.",
      "Confirm customs and transit responsibilities, terminal handling and any empty-container return.",
    ],
  },
  customs: {
    path: "/services/customs/koper",
    title: "Koper Customs Brokers",
    introduction: "Use the providers’ published customs services to compare which office handles your shipment, what it can arrange locally and how the cargo moves after clearance.",
    providers: [
      {
        slug: "alfa-sp",
        scope: "Publishes import, export and transit clearance at both Koper and Brnik. Ask which office will handle your shipment.",
        source: "https://alfasp.eu/en/customs-clearance-koper-brnik/",
      },
      {
        slug: "europacific",
        scope: "Publishes import, export and transit clearance through its Koper operation, alongside freight and local handling.",
        source: "https://www.europacific.com/en/services/customs",
      },
      {
        slug: "mediasped",
        scope: "Publishes customs brokerage in Koper for import, export and transit. Ask about document preparation and who coordinates the onward leg.",
        source: "https://mediasped.com/en/customs-brokerage-koper/",
      },
      {
        slug: "rcm-koper",
        scope: "The Koper branch publishes import, export and transit brokerage, port documentation and container handling.",
        source: "https://www.rcm.si/en/Where-to-find-us/Koper-branch",
      },
    ],
    quoteDetails: [],
  },
} as const satisfies Record<string, Comparison>;

export type KoperComparison = (typeof koperComparisons)[keyof typeof koperComparisons];

export const koperComparisonPaths = [
  koperComparisons.lcl.path,
  koperComparisons.inland.path,
] as const;

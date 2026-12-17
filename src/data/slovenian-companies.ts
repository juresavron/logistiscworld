import { companySchema, type Company } from "../domain/company";

// Owner-supplied listings with scoped official-source checks. See listingNote per record.
export const slovenianCompanies: Company[] = [
  {
    "id": "si-schenker",
    "slug": "schenker",
    "name": "DSV Contract Logistics d.d.",
    "legalName": "DSV Contract Logistics, logistične storitve, d.d.",
    "summary": "Contract logistics at the DSV company in Ljubljana–Črnuče, formerly Schenker.",
    "description": "",
    "types": [
      "Warehouse operator"
    ],
    "offices": [
      {
        "city": "Ljubljana–Črnuče",
        "country": "SI",
        "primary": true,
        "address": "Brnčičeva ulica 51",
        "postalCode": "1231",
        "phone": "+38615885700"
      }
    ],
    "services": [
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.dsv.com/en/countries/slovenia",
    "email": "",
    "phone": "+38615885700",
    "whatsapp": "",
    "sourceUrl": "https://www.varstvo-konkurence.si/ostali-dokumenti/arhiv-odlocb/odlocba728/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "DSV",
    "isSample": false,
    "serviceDetails": [
      "Contract logistics"
    ],
    "listingNote": "The Slovenian competition authority and the company register record DSV Contract Logistics at the former Schenker address. Confirm the local handling scope and contact the appropriate DSV office before booking.",
    "additionalSources": [
      "https://www.bizi.si/DSV-CONTRACT-LOGISTICS-D-D/maticno-podjetje/",
      "https://www.dsv.com/en/countries/slovenia"
    ],
    "aliases": [
      "Schenker",
      "DB Schenker",
      "Schenker mednarodna špedicija"
    ],
    "relatedSlugs": [
      "dsv-transport",
      "dsv-air-sea"
    ]
  },
  {
    "id": "si-dsv-transport",
    "slug": "dsv-transport",
    "name": "DSV Road d.o.o.",
    "legalName": "DSV Road, transportna dejavnost, d.o.o.",
    "summary": "Road freight and groupage through the DSV Road office in Kranj, formerly DSV Transport.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Kranj",
        "country": "SI",
        "primary": true,
        "address": "Struževo 90",
        "postalCode": "4000",
        "phone": "+38645021100",
        "email": "info@si.dsv.com"
      }
    ],
    "services": [
      "road",
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.dsv.com/en/countries/slovenia",
    "email": "info@si.dsv.com",
    "phone": "+38645021100",
    "whatsapp": "",
    "sourceUrl": "https://www.varstvo-konkurence.si/ostali-dokumenti/arhiv-odlocb/odlocba728/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "DSV",
    "isSample": false,
    "serviceDetails": [
      "Full and part truckloads and groupage",
      "Road transport across Europe"
    ],
    "listingNote": "Slovenian public company records identify the Kranj entity as DSV Road. Contact the separate DSV Air & Sea entity for air and sea enquiries.",
    "additionalSources": [
      "https://www.bizi.si/DSV-ROAD-D-O-O/maticno-podjetje/",
      "https://www.dsv.com/en/countries/slovenia"
    ],
    "aliases": [
      "DSV Transport",
      "DSV Transport d.o.o."
    ],
    "relatedSlugs": [
      "dsv-air-sea",
      "schenker"
    ]
  },
  {
    "id": "si-rail-cargo-logistics",
    "slug": "rail-cargo-logistics",
    "name": "Rail Cargo Logistics d.o.o.",
    "legalName": "Rail Cargo Logistics d.o.o.",
    "summary": "Rail and intermodal freight forwarding in Ljubljana, connecting rail, road and Adriatic port services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Ljubljana",
        "country": "SI",
        "primary": true,
        "address": "Letališka cesta 35",
        "postalCode": "1000",
        "phone": "+38615868755",
        "email": "railway.rcl.si@railcargo.com",
        "fax": "+38615245531"
      }
    ],
    "services": [
      "rail",
      "road",
      "sea",
      "warehouse",
      "customs",
      "forwarding"
    ],
    "coverage": [
      {
        "service": "rail",
        "countries": [
          "HU",
          "SK",
          "CZ",
          "PL"
        ]
      }
    ],
    "capabilities": [],
    "website": "https://www.railcargo.com/sl/podjetje/mednarodno/slovenija/prisotnost",
    "email": "railway.rcl.si@railcargo.com",
    "phone": "+38615868755",
    "whatsapp": "",
    "sourceUrl": "https://www.railcargo.com/en/company/international/slovenia/subsidiaries",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "RC",
    "isSample": false,
    "serviceDetails": [
      "Rail and intermodal forwarding via Koper",
      "Rail Cargo Group publishes Budapest–Koper and Sládkovičovo–Koper services.",
      "The Slovak service has onward connections serving Czechia, Poland and Hungary."
    ],
    "listingNote": "The routes are published Rail Cargo Group network services. Czechia and Poland are onward connections on the Slovakia route. Confirm terminal handover with the booking desk.",
    "additionalSources": [
      "https://www.railcargo.com/en/network/transfer/budapest-koper",
      "https://www.railcargo.com/en/network/transfer/sladkovicovo-koper"
    ]
  },
  {
    "id": "si-spedicija-stori",
    "slug": "spedicija-stori",
    "name": "Špedicija Stori",
    "legalName": "Stori d.o.o.",
    "summary": "Customs clearance and freight forwarding with offices in Ljubljana and at Brnik airport.",
    "description": "",
    "types": [
      "Freight forwarder",
      "Customs broker"
    ],
    "offices": [
      {
        "city": "Ljubljana",
        "country": "SI",
        "primary": true,
        "address": "Letališka cesta 16",
        "postalCode": "1122",
        "phone": "+38615209270",
        "email": "ales.koncilja@stori.si",
        "fax": "+38615851103"
      },
      {
        "city": "Brnik",
        "country": "SI",
        "primary": false,
        "address": "Letališče Jožeta Pučnika",
        "postalCode": "4210",
        "phone": "+38642365590",
        "email": "stori@siol.net",
        "fax": "+38642061713"
      }
    ],
    "services": [
      "customs",
      "air",
      "road",
      "sea",
      "rail",
      "warehouse",
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.stori.si/",
    "email": "ales.koncilja@stori.si",
    "phone": "+38615209270",
    "whatsapp": "",
    "sourceUrl": "https://www.stori.si/sl/o-nas/osebna-izkaznica/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "ST",
    "isSample": false,
    "serviceDetails": [
      "Customs services and logistics support",
      "Time-critical express delivery",
      "Air and road freight",
      "Warehousing, repacking and transshipment",
      "Customs enquiries at Ljubljana and Brnik"
    ],
    "listingNote": "Office locations and phone numbers were checked against Stori’s contact page. Branch emails, fax numbers and detailed service information were supplied by the directory owner. Both offices belong to this single company profile.",
    "additionalSources": [
      "https://www.stori.si/en/contacts/",
      "https://www.stori.si/sl/"
    ]
  },
  {
    "id": "si-gebrueder-weiss",
    "slug": "gebrueder-weiss",
    "name": "Gebrüder Weiss d.o.o.",
    "legalName": "Gebrüder Weiss d.o.o.",
    "summary": "Road, air and sea freight with contract logistics, warehousing and fulfilment in Ljubljana.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Ljubljana–Šentvid",
        "country": "SI",
        "primary": true,
        "address": "Celovška cesta 490",
        "postalCode": "1210",
        "phone": "+38612351600",
        "email": "gw.slovenia@gw-world.com",
        "fax": "+38612351770"
      },
      {
        "city": "Ljubljana",
        "country": "SI",
        "primary": false,
        "address": "Leskoškova cesta 2",
        "postalCode": "1000",
        "phone": "+38612351723",
        "email": "airsea.ljubljana@gw-world.com",
        "fax": "+38612351776"
      }
    ],
    "services": [
      "road",
      "air",
      "sea",
      "warehouse",
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [
      "E-commerce fulfilment"
    ],
    "website": "https://www.gw-world.com/si/",
    "email": "gw.slovenia@gw-world.com",
    "phone": "+38612351600",
    "whatsapp": "",
    "sourceUrl": "https://www.gw-world.com/company/locations/slovenia/ljubljana",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "GW",
    "isSample": false,
    "serviceDetails": [
      "Groupage, part-load and full-load transport",
      "Air and sea freight",
      "Project cargo and breakbulk",
      "Parcel services",
      "Warehousing and order fulfilment"
    ],
    "listingNote": "The Slovenia location material distinguishes the Ljubljana office from the air and sea terminal. Ask the relevant office about its service scope for your shipment.",
    "additionalSources": [
      "https://www.gw-world.com/company/locations/slovenia/air-sea-terminal-ljubljana",
      "https://www.gw-world.com/si/impresum"
    ]
  },
  {
    "id": "si-preza",
    "slug": "preza",
    "name": "Preza d.o.o.",
    "legalName": "Preza d.o.o.",
    "summary": "Truck washing, tank and silo cleaning, and commercial vehicle parking in Domžale.",
    "description": "",
    "types": [
      "Vehicle service provider"
    ],
    "offices": [
      {
        "city": "Domžale",
        "country": "SI",
        "primary": true,
        "address": "Krumperška ulica 19",
        "postalCode": "1230",
        "phone": "+38615231246",
        "email": "office@preza.si"
      }
    ],
    "services": [
      "vehicle-services"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://preza.si/",
    "email": "office@preza.si",
    "phone": "+38615231246",
    "whatsapp": "",
    "sourceUrl": "https://preza.si/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "PR",
    "isSample": false,
    "serviceDetails": [
      "Truck washing",
      "Internal tank and silo cleaning",
      "Truck parking"
    ],
    "listingNote": "The company website confirms vehicle cleaning and parking. Freight transport and warehousing require separate confirmation.",
    "additionalSources": [],
    "aliases": [
      "Preza špedicija in transport"
    ]
  },
  {
    "id": "si-starin-transport",
    "slug": "starin-transport",
    "name": "Transport Starin d.o.o.",
    "legalName": "Transport Starin d.o.o.",
    "summary": "Road transport, groupage and ADR cargo, with freight forwarding and warehousing in Domžale.",
    "description": "",
    "types": [
      "Carrier",
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Domžale",
        "country": "SI",
        "primary": true,
        "address": "Študljanska cesta 104",
        "postalCode": "1230",
        "phone": "+38631319499",
        "email": "miha@starin-transport.si"
      }
    ],
    "services": [
      "road",
      "warehouse",
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [
      "Dangerous goods"
    ],
    "website": "https://starin-transport.si/",
    "email": "miha@starin-transport.si",
    "phone": "+38631319499",
    "whatsapp": "",
    "sourceUrl": "https://starin-transport.si/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "ST",
    "isSample": false,
    "serviceDetails": [
      "Road transport in Slovenia, Germany and Croatia",
      "Groupage shipments",
      "ADR dangerous goods transport",
      "Warehousing and freight forwarding"
    ],
    "listingNote": "The company website confirms the current Domžale office and road transport services. Confirm destination and service availability directly with Starin before booking.",
    "additionalSources": []
  },
  {
    "id": "si-maurice-ward-logistika",
    "slug": "maurice-ward-logistika",
    "name": "Maurice Ward Logistika d.o.o.",
    "legalName": "Maurice Ward Logistika d.o.o.",
    "summary": "Freight forwarding, warehousing and customs services from Maurice Ward’s Slovenian office in Šenčur.",
    "description": "",
    "types": [
      "Freight forwarder",
      "Warehouse operator"
    ],
    "offices": [
      {
        "city": "Šenčur",
        "country": "SI",
        "primary": true,
        "address": "Poslovna cona A12",
        "postalCode": "4208",
        "phone": "+38659013725",
        "email": "slovenia@mauriceward.com"
      }
    ],
    "services": [
      "forwarding",
      "air",
      "sea",
      "warehouse",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.mauriceward.com/local-finder/sencur/",
    "email": "slovenia@mauriceward.com",
    "phone": "+38659013725",
    "whatsapp": "",
    "sourceUrl": "https://www.mauriceward.com/local-finder/sencur/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "MW",
    "isSample": false,
    "serviceDetails": [
      "Global freight forwarding",
      "Warehousing",
      "Logistics and customs services",
      "Šenčur air and sea operations and departmental contacts"
    ],
    "listingNote": "The official Šenčur location page confirms the address, phone and email. The company website describes its freight forwarding, warehousing and customs services. Ask the local team to confirm shipment-specific availability and destinations.",
    "additionalSources": [
      "https://www.mauriceward.com/"
    ]
  },
  {
    "id": "si-mediasped",
    "slug": "mediasped",
    "name": "Mediašped d.o.o.",
    "legalName": "Mediašped d.o.o.",
    "summary": "Freight forwarding from Koper, with sea, road, air and intermodal transport, customs clearance and warehousing.",
    "description": "Mediašped is a freight forwarder based in Koper, Slovenia. Its published services include sea and container freight, road, air, rail and intermodal transport, customs clearance and warehousing. Contact the team with your origin, destination, cargo specifications and timing to discuss a shipment-specific proposal. The company must confirm route availability, equipment, schedule and quotation details for each enquiry.",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ferrarska ulica 30",
        "postalCode": "6000",
        "phone": "+38641728712",
        "email": "info@mediasped.com"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "air",
      "rail",
      "customs",
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://mediasped.com/en/",
    "email": "info@mediasped.com",
    "phone": "+38641728712",
    "whatsapp": "",
    "sourceUrl": "https://mediasped.com/en/freight-forwarding-koper/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "MD",
    "isSample": false,
    "serviceDetails": [
      "Sea and container transport",
      "Road and air freight",
      "Rail and intermodal transport",
      "Customs clearance and warehousing"
    ],
    "listingNote": "Contact details and service categories were checked against Mediašped’s official website. Mediašped is affiliated with the directory operator. Its listing uses the same presentation and ordering as other companies.",
    "additionalSources": [
      "https://mediasped.com/en/customs-brokerage-koper/",
      "https://mediasped.com/en/container-transport-koper/"
    ],
    "featured": false
  },
  {
    "id": "si-alpha-polaris",
    "slug": "alpha-polaris",
    "name": "Alpha Polaris d.o.o.",
    "legalName": "Alpha Polaris d.o.o.",
    "summary": "Shipping agency and freight forwarding in Koper, handling container shipments, inland transport and port coordination.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ferrarska ulica 14",
        "postalCode": "6000",
        "phone": "+38641671604",
        "email": "info@apkp.si"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "warehouse",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://alpha-polaris.si/request-a-quote/",
    "email": "info@apkp.si",
    "phone": "+38641671604",
    "whatsapp": "",
    "sourceUrl": "https://alpha-polaris.si/contact/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "AP",
    "isSample": false,
    "serviceDetails": [
      "FCL and LCL sea freight",
      "Shipping agency and port coordination",
      "Inland transport, customs support and storage",
      "Full and shared container shipments (FCL / LCL)",
      "Forwarding and shipping agency for livestock and sensitive cargo"
    ],
    "listingNote": "Address, mobile and email are published on the official contact page. Service categories follow the company’s own description.",
    "additionalSources": [
      "https://alpha-polaris.si/company/",
      "https://alpha-polaris.si/"
    ],
    "featured": false
  },
  {
    "id": "si-abc-logistika",
    "slug": "abc-logistika",
    "name": "ABC Logistika d.o.o.",
    "legalName": "ABC Logistika d.o.o.",
    "summary": "Sea freight, customs clearance, and bonded cargo handling and storage from ABC Logistika’s Koper office.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ferrarska ulica 14",
        "postalCode": "6000",
        "phone": "+38659072761",
        "email": "info@abcl.eu"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "customs",
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://abcl.eu/",
    "email": "info@abcl.eu",
    "phone": "+38659072761",
    "whatsapp": "",
    "sourceUrl": "https://abcl.eu/transport/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "AL",
    "isSample": false,
    "serviceDetails": [
      "Sea freight and port forwarding",
      "Customs clearance",
      "Bonded cargo handling and storage"
    ],
    "listingNote": "Company service pages document sea freight, customs and cargo handling. Confirm whether the same Slovenian company can arrange air freight for your shipment.",
    "additionalSources": [
      "https://abcl.eu/cargo-handling/",
      "https://abcl.eu/contact-us/"
    ],
    "featured": false
  },
  {
    "id": "si-cargomind",
    "slug": "cargomind",
    "name": "Cargomind (SI) d.o.o.",
    "legalName": "Cargomind (SI) d.o.o.",
    "summary": "Ocean freight from the Koper office, with air freight handled by Cargomind’s team at Ljubljana airport.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 7",
        "postalCode": "6000",
        "phone": "+38652927600"
      },
      {
        "city": "Brnik",
        "country": "SI",
        "primary": false,
        "address": "Zgornji Brnik 130o",
        "postalCode": "4210",
        "phone": "+38642927500"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "air"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.cargomind.com/en/locations/slovenia",
    "email": "",
    "phone": "+38652927600",
    "whatsapp": "",
    "sourceUrl": "https://www.cargomind.com/en/locations/slovenia",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "C(",
    "isSample": false,
    "serviceDetails": [
      "Koper ocean export: kop-ocean-export@cargomind.com",
      "Koper ocean import: kop-ocean-import@cargomind.com",
      "Brnik air export: lju-air-export@cargomind.com",
      "Brnik air import: lju-air-import@cargomind.com"
    ],
    "listingNote": "Cargomind’s Slovenia page lists the ocean desk in Koper and the air freight desk at Brnik, with separate import and export contacts.",
    "additionalSources": [],
    "featured": false
  },
  {
    "id": "si-asr-logistic-transport",
    "slug": "asr-logistic-transport",
    "name": "ASR Logistic and Transport d.o.o.",
    "legalName": "ASR Logistic and Transport d.o.o.",
    "summary": "Koper branch of ASR, offering freight forwarding with road, air, sea and warehousing services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 5C",
        "postalCode": "6000",
        "phone": "+38670494468",
        "email": "slovenia@asrlogistic.com"
      },
      {
        "city": "Zgornja Polskava",
        "country": "SI",
        "primary": false,
        "address": "Šolska ulica",
        "postalCode": "2314",
        "phone": "+38670494468",
        "email": "slovenia@asrlogistic.com"
      }
    ],
    "services": [
      "forwarding",
      "road",
      "air",
      "sea",
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.asrlogistic.com/slovenia/",
    "email": "slovenia@asrlogistic.com",
    "phone": "+38670494468",
    "whatsapp": "",
    "sourceUrl": "https://www.asrlogistic.com/slovenia/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "AL",
    "isSample": false,
    "serviceDetails": [
      "Road, air and sea freight",
      "Warehousing and door-to-door shipping"
    ],
    "listingNote": "The official Slovenia page publishes both branch addresses and their shared contact. Confirm local availability of individual modes with the Slovenia team.",
    "additionalSources": [
      "https://www.asrlogistic.com/"
    ],
    "featured": false
  },
  {
    "id": "si-ilg-adriatik",
    "slug": "ilg-adriatik",
    "name": "ILG Adriatik d.o.o.",
    "legalName": "ILG Adriatik d.o.o.",
    "summary": "International freight forwarding in Koper, with ocean, air and project cargo services through the ILG network.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 7",
        "postalCode": "6000",
        "phone": "+38682058434",
        "email": "info@si.ilg-group.com"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "air"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://ilg-group.com/en/contactsSloveniaEn.html",
    "email": "info@si.ilg-group.com",
    "phone": "+38682058434",
    "whatsapp": "",
    "sourceUrl": "https://www.ilg-group.com/en/contactsSloveniaEn.html",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "IA",
    "isSample": false,
    "serviceDetails": [
      "Ocean freight: FCL and LCL",
      "Air freight",
      "Project cargo"
    ],
    "listingNote": "The company’s Slovenia page confirms the Koper address, email and corrected phone. Confirm detailed freight coverage with the local team.",
    "additionalSources": [],
    "featured": false
  },
  {
    "id": "si-trade-logistics",
    "slug": "trade-logistics",
    "name": "Trade Logistics d.o.o.",
    "legalName": "Trade Logistics d.o.o.",
    "summary": "Maritime transport logistics and freight forwarding in Koper. Contact the local team for shipment-specific services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ferrarska ulica 30",
        "postalCode": "6000",
        "phone": "+38656142041",
        "email": "mgt-koper@trade-logistics.com"
      }
    ],
    "services": [
      "forwarding",
      "sea"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "",
    "email": "mgt-koper@trade-logistics.com",
    "phone": "+38656142041",
    "whatsapp": "",
    "sourceUrl": "https://www.luka-kp.si/storitve-in-terminali/imenik-pristaniske-skupnosti/?IDsk=1&t=1",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "TL",
    "isSample": false,
    "serviceDetails": [
      "Maritime transport logistics"
    ],
    "listingNote": "The Koper port community directory publishes the company contact. Confirm individual sea services and destinations with the company. Its own website remains unverified.",
    "additionalSources": [],
    "featured": false
  },
  {
    "id": "si-for-trans",
    "slug": "for-trans",
    "name": "FOR TRANS d.o.o.",
    "legalName": "FOR TRANS d.o.o.",
    "summary": "Freight forwarding in Koper, arranging road, sea, air and rail transport and customs services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 5B",
        "postalCode": "6000",
        "phone": "+38656625320",
        "email": "ops@fortrans.si"
      }
    ],
    "services": [
      "forwarding",
      "road",
      "sea",
      "air",
      "rail",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.fortrans.si/",
    "email": "ops@fortrans.si",
    "phone": "+38656625320",
    "whatsapp": "",
    "sourceUrl": "https://www.fortrans.si/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "FT",
    "isSample": false,
    "serviceDetails": [
      "Road, sea, air and rail freight",
      "Customs representation",
      "Sales: sales@fortrans.si",
      "Operations: ops@fortrans.si"
    ],
    "listingNote": "Company address, operations phone and email are published on the official website. Sales enquiries can also use sales@fortrans.si or +386 5 662 53 21.",
    "additionalSources": [
      "https://www.fortrans.si/en/about",
      "https://www.fortrans.si/carinsko-posredovanje"
    ],
    "featured": false
  },
  {
    "id": "si-transocean-shipping",
    "slug": "transocean-shipping",
    "name": "TransOcean Shipping d.o.o.",
    "legalName": "TransOcean Shipping d.o.o.",
    "summary": "Shipping agency and transport logistics in Koper, with a local contact for maritime freight enquiries.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Cesta Zore Perello – Godina 2",
        "postalCode": "6000",
        "phone": "+38659025881",
        "email": "tos.koper@transocean-shipping.com"
      }
    ],
    "services": [
      "forwarding",
      "sea"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.transocean-shipping.com/company",
    "email": "tos.koper@transocean-shipping.com",
    "phone": "+38659025881",
    "whatsapp": "",
    "sourceUrl": "https://www.transocean-shipping.com/company",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "TS",
    "isSample": false,
    "serviceDetails": [
      "Shipping agency",
      "Maritime freight coordination"
    ],
    "listingNote": "The company’s locations page publishes the Koper office and its freight contact. Confirm specific sea services and inland destinations with the Slovenia team.",
    "additionalSources": [],
    "featured": false
  },
  {
    "id": "si-fms-logistika",
    "slug": "fms-logistika",
    "name": "FMS Logistika d.o.o.",
    "legalName": "FMS Logistika d.o.o.",
    "summary": "Freight forwarding in Koper through the Fr. Meyer’s Sohn network. Contact the local office to discuss cargo and destinations.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 5",
        "postalCode": "6000",
        "phone": "+38656116165",
        "email": "koper@fms-logistics.com"
      },
      {
        "city": "Ljubljana",
        "country": "SI",
        "primary": false,
        "address": "Šmartinska cesta 53",
        "postalCode": "1000",
        "phone": "+38615136150",
        "email": "ljubljana@fms-logistics.com"
      }
    ],
    "services": [
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.fms-logistics.com/en/contact/",
    "email": "koper@fms-logistics.com",
    "phone": "+38656116165",
    "whatsapp": "",
    "sourceUrl": "https://www.fms-logistics.com/en/contact/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "FL",
    "isSample": false,
    "serviceDetails": [
      "Freight forwarding"
    ],
    "listingNote": "Fr. Meyer’s Sohn publishes both the Koper and Ljubljana offices. Confirm the shipment and service scope with the office handling the enquiry.",
    "additionalSources": [],
    "featured": false,
    "aliases": [
      "Fr. Meyer’s Sohn",
      "Fr. Meyers Sohn",
      "FMS"
    ]
  },
  {
    "id": "si-frikus-spedicija",
    "slug": "frikus-spedicija",
    "name": "Frikus špedicija d.o.o.",
    "legalName": "Frikus špedicija d.o.o.",
    "summary": "Transport and freight logistics from Frikus’s Koper office, with vehicle and general cargo transport services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Sermin 75C",
        "postalCode": "6000",
        "phone": "+38656393145",
        "email": "office@frikus.si"
      }
    ],
    "services": [
      "forwarding",
      "road"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.frikus.com/en/",
    "email": "office@frikus.si",
    "phone": "+38656393145",
    "whatsapp": "",
    "sourceUrl": "https://www.frikus.com/en/contact",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "FŠ",
    "isSample": false,
    "serviceDetails": [
      "Koper road fleet with flatbeds, car transporters and tankers"
    ],
    "listingNote": "FRIKUS publishes its Koper office and local vehicle types. Confirm route availability with the local team.",
    "additionalSources": [
      "https://www.frikus.com/en/about-frikus"
    ],
    "featured": false
  },
  {
    "id": "si-acl-international",
    "slug": "acl-international",
    "name": "ACL INTERNATIONAL d.o.o.",
    "legalName": "ACL INTERNATIONAL d.o.o.",
    "summary": "Road, sea and air freight forwarding in Koper, with customs brokerage, warehousing and supply-chain support.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 7",
        "postalCode": "6000",
        "phone": "+38659015597",
        "email": "info@acl-international.si"
      }
    ],
    "services": [
      "forwarding",
      "road",
      "sea",
      "air",
      "customs",
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://acl-international.si/",
    "email": "info@acl-international.si",
    "phone": "+38659015597",
    "whatsapp": "",
    "sourceUrl": "https://acl-international.si/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "AI",
    "isSample": false,
    "serviceDetails": [
      "Road, sea and air transport",
      "Customs brokerage",
      "Warehousing and supply-chain management",
      "Koper office and headquarters in Kozina"
    ],
    "listingNote": "The company lists its Koper contact office at Ankaranska cesta 7 and its headquarters in Kozina, along with road, air and sea logistics services.",
    "additionalSources": [],
    "featured": false
  },
  {
    "id": "si-dhl-global-forwarding",
    "slug": "dhl-global-forwarding",
    "name": "DHL Global Forwarding",
    "legalName": "DHL Global Forwarding",
    "summary": "Slovenian DHL Global Forwarding contact listed for Kranj, with air, ocean and other forwarding services available through the national network.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Kranj",
        "country": "SI",
        "primary": true,
        "phone": "+38630603552",
        "email": "si.info.logistika@dhl.com",
        "address": "Šuceva 23c",
        "postalCode": "4000"
      }
    ],
    "services": [
      "forwarding",
      "air",
      "sea",
      "road",
      "rail",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.dhl.com/si-en/home/global-forwarding.html",
    "email": "si.info.logistika@dhl.com",
    "phone": "+38630603552",
    "whatsapp": "",
    "sourceUrl": "https://www.dhl.com/si-en/home/global-forwarding.html",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "DG",
    "isSample": false,
    "serviceDetails": [
      "Air and ocean freight",
      "Road and multimodal transport",
      "Customs services"
    ],
    "listingNote": "The Port of Koper community directory associates this phone and email with Kranj. Contact DHL Slovenia to confirm the office or team that handles a Koper shipment.",
    "additionalSources": [
      "https://www.luka-kp.si/en/services-terminals/port-community-contacts/"
    ],
    "featured": false
  },
  {
    "id": "si-2hm-logistics",
    "slug": "2hm-logistics",
    "name": "Neele-Vat Logistics d.o.o.",
    "legalName": "Neele-Vat Logistics, mednarodna špedicija in transport, d.o.o.",
    "summary": "Freight forwarding from the Neele-Vat office in Koper, formerly 2HM Logistics.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Cesta Marežganskega upora 2",
        "postalCode": "6000",
        "phone": "+38656393111",
        "email": "sales.si@neelevat.com"
      }
    ],
    "services": [
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.neelevat.com/locations/",
    "email": "sales.si@neelevat.com",
    "phone": "+38656393111",
    "whatsapp": "",
    "sourceUrl": "https://www.neelevat.com/locations/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "NV",
    "isSample": false,
    "serviceDetails": [
      "Freight forwarding"
    ],
    "listingNote": "Neele-Vat and the Slovenian shipping agents association publish the Koper office details. The profile keeps the former 2HM name for searches.",
    "additionalSources": [
      "https://zppas.eu/members/"
    ],
    "featured": false,
    "aliases": [
      "2HM Logistics",
      "2HM"
    ]
  },
  {
    "id": "si-pgs-koper",
    "slug": "pgs-koper",
    "name": "PGS Koper d.o.o.",
    "legalName": "PGS Koper d.o.o.",
    "summary": "Pacorini Group’s Koper logistics company, specialising in commodity handling, warehousing and transport coordination.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Vojkovo nabrežje 32",
        "postalCode": "6000",
        "phone": "+38656104000",
        "email": "info@pacorini.si"
      }
    ],
    "services": [
      "forwarding",
      "warehouse"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.pacorini.si/",
    "email": "info@pacorini.si",
    "phone": "+38656104000",
    "whatsapp": "",
    "sourceUrl": "https://www.pacorini.si/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "PK",
    "isSample": false,
    "serviceDetails": [
      "Commodity handling and warehousing",
      "Logistics coordination through the Port of Koper",
      "Bonded commodity warehousing in Sežana",
      "Coffee, metals and polymers handling"
    ],
    "listingNote": "The published Sežana facility handles bonded commodity warehousing. Use the Koper company contact to confirm cargo acceptance and warehouse availability.",
    "additionalSources": [
      "https://www.pacorini.si/services/warehousing/",
      "https://www.luka-kp.si/en/services-terminals/port-community-contacts/"
    ],
    "featured": false
  },
  {
    "id": "si-dsv-air-sea",
    "slug": "dsv-air-sea",
    "name": "DSV Air & Sea d.o.o.",
    "legalName": "DSV Air & Sea d.o.o.",
    "summary": "DSV’s air and sea freight listing in Koper, with a local contact for international forwarding enquiries.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "phone": "+38656635844",
        "email": "info.air-sea@si.dsv.com"
      }
    ],
    "services": [
      "forwarding",
      "air",
      "sea"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.dsv.com/en/countries/slovenia",
    "email": "info.air-sea@si.dsv.com",
    "phone": "+38656635844",
    "whatsapp": "",
    "sourceUrl": "https://www.luka-kp.si/storitve-in-terminali/imenik-pristaniske-skupnosti/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "DA",
    "isSample": false,
    "serviceDetails": [
      "Air freight",
      "Sea freight"
    ],
    "listingNote": "The port directory publishes this Koper Air & Sea contact. The registered and port-listed addresses differ. Confirm the operational address directly before visiting. DSV Road and DSV Contract Logistics are separate Slovenian entities.",
    "additionalSources": [
      "https://www.dsv.com/en/countries/slovenia",
      "https://www.bizi.si/DSV-AIR-SEA-D-O-O/maticno-podjetje/"
    ],
    "featured": false,
    "relatedSlugs": [
      "dsv-transport",
      "schenker"
    ]
  },
  {
    "id": "si-europacific",
    "slug": "europacific",
    "name": "Europacific d.o.o.",
    "legalName": "Europacific d.o.o.",
    "summary": "Koper freight forwarder arranging sea, road, rail and air shipments, with customs and warehousing services.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 5",
        "postalCode": "6000",
        "phone": "+38656626380",
        "email": "info@europacific.com"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "rail",
      "air",
      "customs",
      "warehouse"
    ],
    "coverage": [
      {
        "service": "sea",
        "countries": [
          "SI",
          "CZ",
          "SK",
          "AT",
          "HU",
          "DE"
        ]
      },
      {
        "service": "road",
        "countries": [
          "AT",
          "HU",
          "SK",
          "DE"
        ]
      },
      {
        "service": "forwarding",
        "countries": [
          "SI",
          "CZ",
          "SK",
          "AT",
          "HU",
          "DE"
        ]
      }
    ],
    "capabilities": [],
    "website": "https://www.europacific.com/",
    "email": "info@europacific.com",
    "phone": "+38656626380",
    "whatsapp": "",
    "sourceUrl": "https://www.europacific.com/en/contact",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "ED",
    "isSample": false,
    "serviceDetails": [
      "FCL containers and LCL groupage",
      "Road FTL / LTL and rail transport",
      "Air freight",
      "Customs clearance and warehousing",
      "Asia–Koper FCL and LCL forwarding with inland delivery to Czechia and Slovakia",
      "Contact Koper for ocean freight and customs. Contact Domžale for air freight."
    ],
    "listingNote": "Coverage reflects the company’s published Koper forwarding and road offers. The ocean entries include inland delivery after sea transport. Confirm the handover and cargo acceptance with the Koper team.",
    "additionalSources": [
      "https://www.europacific.com/en/lanes/asia-to-czechia-via-koper",
      "https://www.europacific.com/en/lanes/asia-to-slovakia-via-koper",
      "https://www.europacific.com/en/services/lcl-from-asia-via-koper",
      "https://www.europacific.com/en/services/road-transport"
    ],
    "featured": false
  },
  {
    "id": "si-seg-koper",
    "slug": "seg-koper",
    "name": "SEG Koper d.o.o.",
    "legalName": "SEG Koper d.o.o.",
    "summary": "Neutral Koper freight forwarder offering FCL and LCL shipping, customs clearance and inland logistics.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 7b",
        "postalCode": "6000",
        "phone": "+38659337361"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "rail",
      "air",
      "customs",
      "warehouse"
    ],
    "coverage": [
      {
        "service": "forwarding",
        "countries": [
          "SI",
          "AT",
          "DE",
          "IT",
          "HU",
          "CZ",
          "SK",
          "PL",
          "HR"
        ]
      },
      {
        "service": "sea",
        "countries": [
          "SI",
          "AT",
          "DE",
          "IT",
          "HU",
          "CZ",
          "SK",
          "PL",
          "HR"
        ]
      },
      {
        "service": "rail",
        "countries": [
          "AT",
          "DE",
          "HU",
          "CZ",
          "SK",
          "PL"
        ]
      },
      {
        "service": "road",
        "countries": [
          "AT",
          "DE",
          "HU",
          "CZ",
          "SK",
          "PL"
        ]
      }
    ],
    "capabilities": [],
    "website": "https://seg.si/company/",
    "email": "",
    "phone": "+38659337361",
    "whatsapp": "",
    "sourceUrl": "https://seg.si/company/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "SEG",
    "isSample": false,
    "serviceDetails": [
      "FCL and LCL shipping via Koper",
      "Rail and road connections to Prague, Bratislava and Wrocław",
      "Bonded warehousing near Koper"
    ],
    "listingNote": "SEG publishes Central European coverage and named road and rail hubs. Compare the final trucking and handling scope with the company.",
    "additionalSources": [
      "https://seg.si/",
      "https://seg.si/services/land-transport/"
    ]
  },
  {
    "id": "si-tpg-express",
    "slug": "tpg-express",
    "name": "TPG Express d.o.o.",
    "legalName": "TPG Express d.o.o.",
    "summary": "Forwarding and consolidation at Koper, with FCL, LCL, customs and inland distribution across Central Europe.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Vojkovo nabrežje 30a",
        "postalCode": "6000"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "air",
      "customs",
      "warehouse"
    ],
    "coverage": [
      {
        "service": "forwarding",
        "countries": [
          "SI",
          "AT",
          "HU",
          "DE",
          "IT",
          "HR",
          "CZ",
          "SK",
          "PL"
        ]
      },
      {
        "service": "sea",
        "countries": [
          "SI",
          "AT",
          "HU",
          "DE",
          "IT",
          "HR",
          "CZ",
          "SK",
          "PL"
        ]
      }
    ],
    "capabilities": [],
    "website": "https://expressglobal.com/global-presence/tpg-express-slovenia",
    "email": "",
    "phone": "",
    "whatsapp": "",
    "sourceUrl": "https://expressglobal.com/global-presence/tpg-express-slovenia",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "TPG",
    "isSample": false,
    "serviceDetails": [
      "Koper FCL and LCL consolidation",
      "Inland routes to Czechia, Slovakia and southern Poland",
      "Customs brokerage and warehousing"
    ],
    "listingNote": "The local office publishes Koper services to Czechia, Slovakia and southern Poland. German and Italian coverage also has regional scope.",
    "additionalSources": [
      "https://tpg-express.com/global-presence"
    ]
  },
  {
    "id": "si-intereuropa",
    "slug": "intereuropa",
    "name": "Intereuropa d.d.",
    "legalName": "Intereuropa d.d.",
    "summary": "Koper-based logistics provider offering ocean freight, port forwarding and customs clearance.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "rail",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.intereuropa.si/en/services/seaferight",
    "email": "",
    "phone": "",
    "whatsapp": "",
    "sourceUrl": "https://www.intereuropa.si/en/services/seaferight",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "IE",
    "isSample": false,
    "serviceDetails": [
      "FCL and LCL containers through Koper",
      "Port forwarding and customs clearance",
      "Onward inland transport"
    ],
    "listingNote": "Intereuropa publishes a Koper ocean freight operation, including container services and onward intermodal coordination.",
    "additionalSources": [
      "https://www.intereuropa.si/en/services/seaferight/containers"
    ]
  },
  {
    "id": "si-alfa-sp",
    "slug": "alfa-sp",
    "name": "ALFA SP d.o.o.",
    "legalName": "ALFA SP d.o.o.",
    "summary": "Freight forwarding and customs support through Koper port and Ljubljana Airport.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true
      },
      {
        "city": "Brnik",
        "country": "SI",
        "primary": false,
        "address": "Zgornji Brnik 130a",
        "postalCode": "4210"
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "road",
      "air",
      "customs"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://alfasp.eu/en/freight-forwarder-koper/",
    "email": "",
    "phone": "",
    "whatsapp": "",
    "sourceUrl": "https://alfasp.eu/en/freight-forwarder-koper/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "ASP",
    "isSample": false,
    "serviceDetails": [
      "Sea freight FCL and LCL",
      "Air freight and customs support at Brnik"
    ],
    "listingNote": "The official company pages distinguish Koper sea freight and the Brnik air and customs office.",
    "additionalSources": [
      "https://alfasp.eu/en/kontakt/"
    ]
  },
  {
    "id": "si-rcm-koper",
    "slug": "rcm-koper",
    "name": "RCM d.o.o.",
    "legalName": "RCM d.o.o.",
    "summary": "Port customs brokerage, transit documentation and cargo handling through RCM’s Koper branch.",
    "description": "",
    "types": [
      "Customs broker",
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true,
        "address": "Ankaranska cesta 7b",
        "postalCode": "6000",
        "phone": "+38656638032"
      }
    ],
    "services": [
      "customs",
      "forwarding"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.rcm.si/en/Where-to-find-us/Koper-branch",
    "email": "",
    "phone": "+38656638032",
    "whatsapp": "",
    "sourceUrl": "https://www.rcm.si/en/Where-to-find-us/Koper-branch",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "RCM",
    "isSample": false,
    "serviceDetails": [
      "Import, export and transit brokerage",
      "Container stuffing and stripping at Koper"
    ],
    "listingNote": "The operator publishes its local customs office and the services it handles in Koper.",
    "additionalSources": []
  },
  {
    "id": "si-cargo-partner",
    "slug": "cargo-partner",
    "name": "cargo-partner d.o.o.",
    "legalName": "cargo-partner d.o.o.",
    "summary": "International freight forwarding from the cargo-partner branch in Koper.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true
      }
    ],
    "services": [
      "forwarding",
      "sea"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://www.cargo-partner.com/sl/lokacije/koper",
    "email": "",
    "phone": "",
    "whatsapp": "",
    "sourceUrl": "https://www.cargo-partner.com/sl/lokacije/koper",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "CP",
    "isSample": false,
    "serviceDetails": [],
    "listingNote": "The company’s location finder identifies its Koper office. Confirm the scope of local handling when requesting a quote.",
    "additionalSources": []
  },
  {
    "id": "si-fersped",
    "slug": "fersped",
    "name": "Fersped d.o.o.",
    "legalName": "Fersped d.o.o.",
    "summary": "Slovenian freight forwarder with a published office in Koper and an air freight contact at Ljubljana Airport.",
    "description": "",
    "types": [
      "Freight forwarder"
    ],
    "offices": [
      {
        "city": "Koper",
        "country": "SI",
        "primary": true
      },
      {
        "city": "Brnik",
        "country": "SI",
        "primary": false
      }
    ],
    "services": [
      "forwarding",
      "sea",
      "air"
    ],
    "coverage": [],
    "capabilities": [],
    "website": "https://fersped.si/en/contact/",
    "email": "",
    "phone": "",
    "whatsapp": "",
    "sourceUrl": "https://fersped.si/en/contact/",
    "checkedAt": "2026-12-17",
    "tone": "blue",
    "initials": "FS",
    "isSample": false,
    "serviceDetails": [],
    "listingNote": "Confirm which Fersped office handles your shipment. The operator publishes its Koper office and Ljubljana Airport lists the air freight contact.",
    "additionalSources": [
      "https://b2b.lju-airport.si/en/cargo/partners/freight-forwarders/"
    ]
  }
].map(record => companySchema.parse(record));

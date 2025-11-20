// Tata Commercial Vehicles Data
export interface Vehicle {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  images: string[];
  description: string;
  price?: string;
  specs: {
    engine?: string;
    power?: string;
    torque?: string;
    transmission?: string;
    fuelType?: string;
    mileage?: string;
    seating?: string;
    payload?: string;
    length?: string;
    width?: string;
    height?: string;
    wheelbase?: string;
    fuelTank?: string;
    cargoVolume?: string;
    gvw?: string;
    maxSpeed?: string;
    groundClearance?: string;
    loadBody?: string;
    minTcr?: string;
    steering?: string;
    brakes?: string;
    suspensionFront?: string;
    suspensionRear?: string;
    tyres?: string;
    warranty?: string;
    gradeability?: string;
    frontTrack?: string;
    rearTrack?: string;
  };
  features: string[];
  variants?: string[];
  size?: 'small' | 'large' | 'medium';
  popular?: boolean;
  catalog?: string;
}

// All Tata Commercial Vehicles (excluding Massey Ferguson tractors)
export const tataVehicles: Vehicle[] = [
  {
    id: 1,
    name: "Ace EV 1000",
    category: "ev",
    subcategory: "Ace EV 1000",
    images: [
      "/images/tata/EV/Ace _EV_1000/1.png",
      "/images/tata/EV/Ace _EV_1000/2.png",
      "/images/tata/EV/Ace _EV_1000/3.png"
    ],
    description: "Electric-powered mini-truck for sustainable urban last-mile delivery solutions.",
    size: "small",
    specs: {},
    features: [
      "Zero Emissions",
      "Electric Powertrain",
      "Eco-Friendly"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace EV 1000/Ace EV 1000 - Brochure.pdf"
  },
  {
    id: 3,
    name: "ACE CNG 2.0 (Bi-Fuel)",
    category: "ace",
    subcategory: "ACE CNG 2.0(Bi-Fuel)",
    images: [
      "/images/tata/tata_ace/ACE CNG 2.0(Bi-Fuel)/1.png",
      "/images/tata/tata_ace/ACE CNG 2.0(Bi-Fuel)/2.png",
      "/images/tata/tata_ace/ACE CNG 2.0(Bi-Fuel)/3.png"
    ],
    description: "Dual-fuel CNG and petrol mini-truck for cost-effective urban transportation.",
    size: "small",
    specs: {},
    features: [
      "CNG/Petrol Dual Fuel",
      "Cost Effective",
      "Eco-Friendly"
    ],
    popular: false,
    catalog: "/catalogs/tata/ACE CNG 2.0/ACE CNG 2.0 - Brochure.pdf"
  },
  {
    id: 4,
    name: "Ace Diesel",
    category: "ace",
    subcategory: "Ace Diesel",
    images: [
      "/images/tata/tata_ace/Ace Diesel/1.png",
      "/images/tata/tata_ace/Ace Diesel/2.png",
      "/images/tata/tata_ace/Ace Diesel/3.png"
    ],
    description: "Reliable diesel-powered mini-truck for heavy-duty urban transportation.",
    size: "small",
    specs: {},
    features: [
      "Diesel Engine",
      "High Torque",
      "Fuel Efficient"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace Diesel/Ace Diesel - Brochure.pdf"
  },
  {
    id: 6,
    name: "Ace Gold CNG",
    category: "ace",
    subcategory: "Ace Gold CNG",
    images: [
      "/images/tata/tata_ace/Ace Gold CNG/1.png"
    ],
    description: "Premium CNG-powered mini-truck with enhanced features.",
    size: "small",
    specs: {},
    features: [
      "CNG Powered",
      "Premium Features",
      "Cost Effective"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace Gold CNG/Ace Gold CNG - Brochure.pdf"
  },
  {
    id: 7,
    name: "Ace Gold CNG Plus",
    category: "ace",
    subcategory: "Ace Gold CNG Plus",
    images: [
      "/images/tata/tata_ace/Ace Gold CNG Plus/1.png",
      "/images/tata/tata_ace/Ace Gold CNG Plus/2.png",
      "/images/tata/tata_ace/Ace Gold CNG Plus/3.png",
      "/images/tata/tata_ace/Ace Gold CNG Plus/4.png",
      "/images/tata/tata_ace/Ace Gold CNG Plus/5.png"
    ],
    description: "Premium CNG mini-truck with advanced features and dual power modes.",
    size: "small",
    popular: true,
    specs: {
      engine: "4 Stroke, Turbocharged InterCooled, Direct Injection Common Rail Diesel engine",
      power: "POWER Mode - 16.2 kW (22PS) @ 3600 rpm ; CITY Mode – 12.8 kW (17PS) @ 3600 rpm",
      torque: "POWER Mode - 55 Nm @ 2000 – 2600 rpm ; CITY Mode - 40 Nm @ 2000 – 2600 rpm",
      transmission: "GBS G65-5/6.31",
      fuelType: "CNG",
      maxSpeed: "65 kmph",
      payload: "900 kg",
      seating: "D+1",
      length: "3800 mm",
      width: "1500 mm",
      height: "1845 mm",
      wheelbase: "2100 mm",
      groundClearance: "160 mm",
      gvw: "1815 kg"
    },
    features: [
      "Dual Power Modes",
      "CNG Powered",
      "Turbocharged Engine",
      "Premium Features"
    ]
  },
  {
    id: 8,
    name: "Ace Gold Diesel",
    category: "ace",
    subcategory: "Ace Gold Diesel",
    images: [
      "/images/tata/tata_ace/Ace Gold Diesel/1.png",
      "/images/tata/tata_ace/Ace Gold Diesel/2.png",
      "/images/tata/tata_ace/Ace Gold Diesel/3.png"
    ],
    description: "Premium diesel mini-truck with enhanced performance and reliability.",
    size: "small",
    specs: {},
    features: [
      "Diesel Engine",
      "Premium Features",
      "High Performance"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace Gold Diesel/Ace Gold Diesel - Brochure.pdf"
  },
  {
    id: 9,
    name: "Ace Gold Petrol",
    category: "ace",
    subcategory: "Ace Gold Petrol",
    images: [
      "/images/tata/tata_ace/Ace Gold Petrol/1.png",
      "/images/tata/tata_ace/Ace Gold Petrol/2.png",
      "/images/tata/tata_ace/Ace Gold Petrol/3.png"
    ],
    description: "Premium petrol mini-truck with smooth performance and efficiency.",
    size: "small",
    specs: {},
    features: [
      "Petrol Engine",
      "Premium Features",
      "Smooth Performance"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace Gold Petrol/Ace Gold Petrol - Brochure.pdf"
  },
  {
    id: 10,
    name: "Ace Gold Plus",
    category: "ace",
    subcategory: "Ace Gold Plus",
    images: [
      "/images/tata/tata_ace/Ace Gold Plus/1.png",
      "/images/tata/tata_ace/Ace Gold Plus/2.png",
      "/images/tata/tata_ace/Ace Gold Plus/3.png",
      "/images/tata/tata_ace/Ace Gold Plus/4.png",
      "/images/tata/tata_ace/Ace Gold Plus/5.png"
    ],
    description: "Powerful and reliable compact truck designed for urban transportation with dual power modes.",
    size: "small",
    popular: true,
    specs: {
      engine: "4 Stroke, Turbocharged InterCooled, Direct Injection Common Rail Diesel engine",
      power: "POWER Mode - 16.2 kW (22PS) @ 3600 rpm ; CITY Mode – 12.8 kW (17PS) @ 3600 rpm",
      torque: "POWER Mode - 55 Nm @ 2000 – 2600 rpm ; CITY Mode - 40 Nm @ 2000 – 2600 rpm",
      transmission: "GBS G65-5/6.31",
      fuelType: "Diesel",
      maxSpeed: "65 kmph",
      payload: "900 kg",
      seating: "D+1",
      length: "3800 mm",
      width: "1500 mm",
      height: "1845 mm",
      wheelbase: "2100 mm",
      groundClearance: "160 mm",
      gvw: "1815 kg"
    },
    features: [
      "Dual Power Modes (POWER & CITY)",
      "Turbocharged Diesel Engine",
      "Manual Steering System"
    ],
    catalog: "/catalogs/tata/Ace Gold Plus/Ace Gold Plus - Brochure.pdf"
  },
  {
    id: 11,
    name: "Ace HT+",
    category: "ace",
    subcategory: "Ace HT+",
    images: [
      "/images/tata/tata_ace/Ace HT+/1.png",
      "/images/tata/tata_ace/Ace HT+/2.png",
      "/images/tata/tata_ace/Ace HT+/3.png"
    ],
    description: "High-torque variant of Ace mini-truck for enhanced performance.",
    size: "small",
    specs: {},
    features: [
      "High Torque",
      "Enhanced Performance",
      "Reliable"
    ],
    popular: false,
    catalog: "/catalogs/tata/Ace HT+/Ace HT+ - Brochure.pdf"
  },
  {
    id: 12,
    name: "Ace Pro Bi-fuel",
    category: "ace",
    subcategory: "Ace Pro Bi-fuel",
    images: [
      "/images/tata/tata_ace/Ace Pro Bi-fuel/1.png",
      "/images/tata/tata_ace/Ace Pro Bi-fuel/2.png",
      "/images/tata/tata_ace/Ace Pro Bi-fuel/3.png",
      "/images/tata/tata_ace/Ace Pro Bi-fuel/4.png",
      "/images/tata/tata_ace/Ace Pro Bi-fuel/5.png"
    ],
    description: "Versatile bi-fuel mini-truck with CNG capability, perfect for cost-effective urban transportation.",
    size: "small",
    popular: true,
    specs: {
      engine: "Bi-fuel Engine (CNG Mode)",
      power: "19 kW (25 hp) @ 4000 rpm (CNG mode)",
      torque: "51 Nm @ 2500 rpm (CNG Mode)",
      transmission: "TA-59 with drive shafts",
      fuelType: "CNG/Petrol",
      maxSpeed: "55 kmph",
      payload: "750 kg",
      seating: "Driver + 1",
      length: "3560 mm",
      width: "1497 mm",
      height: "1820 mm (Unladen)",
      wheelbase: "1800 mm",
      groundClearance: "170 mm (Minimum in Laden condition)",
      gvw: "1535 kg"
    },
    features: [
      "CNG/Petrol Dual Fuel",
      "Mechanical Steering",
      "Disc Brakes (Front)"
    ],
    catalog: "/catalogs/tata/Ace Pro Bi-fuel/Ace Pro Bi-fuel - Brochure.pdf"
  },
  {
    id: 13,
    name: "Ace Pro Petrol",
    category: "ace",
    subcategory: "ace_pro_petrol",
    images: [
      "/images/tata/tata_ace/ace_pro_petrol/ace_patrol1.png",
      "/images/tata/tata_ace/ace_pro_petrol/Group 51_0.png",
      "/images/tata/tata_ace/ace_pro_petrol/Group 52.png",
      "/images/tata/tata_ace/ace_pro_petrol/Group 53.png",
      "/images/tata/tata_ace/ace_pro_petrol/tata-ace-pro-small-img_0.png"
    ],
    description: "India's most trusted petrol mini-truck designed for urban last-mile delivery solutions.",
    size: "small",
    popular: true,
    specs: {
      engine: "Petrol Engine",
      power: "22 kW (30 hp) @ 4000 rpm",
      torque: "55 Nm @ 1750-2750 rpm",
      transmission: "TA-59 with drive shafts",
      fuelType: "Petrol",
      maxSpeed: "55 km/h",
      payload: "750 kg",
      seating: "D+1",
      length: "3560 mm",
      width: "1497 mm",
      height: "1820 mm (Unladen)",
      wheelbase: "1800 mm",
      groundClearance: "170 mm (Minimum in Laden condition)",
      gvw: "1460 kg"
    },
    features: [
      "Mechanical Steering (Rack & Pinion)",
      "Disc Brakes (Front)",
      "Drum Brakes (Rear)"
    ],
    catalog: "/catalogs/tata/Ace Pro Petrol/Ace Pro Petrol - Brochure.pdf"
  },
  {
    id: 14,
    name: "Intra V10",
    category: "intra",
    subcategory: "Intra V10",
    images: [
      "/images/tata/tata_intra/Intra V10/1.png",
      "/images/tata/tata_intra/Intra V10/2.png",
      "/images/tata/tata_intra/Intra V10/3.png"
    ],
    description: "Compact pickup truck perfect for small businesses and urban transportation.",
    size: "medium",
    specs: {},
    features: [
      "Compact Design",
      "Versatile",
      "Urban Friendly"
    ],
    popular: false,
    catalog: "/catalogs/tata/Intra V10/Intra V10 - Brochure.pdf"
  },
  {
    id: 15,
    name: "Intra V20",
    category: "intra",
    subcategory: "Intra V20",
    images: [
      "/images/tata/tata_intra/Intra V20/1.png",
      "/images/tata/tata_intra/Intra V20/2.png",
      "/images/tata/tata_intra/Intra V20/3.png"
    ],
    description: "Mid-size pickup truck with enhanced payload capacity.",
    size: "medium",
    specs: {},
    features: [
      "Enhanced Payload",
      "Reliable",
      "Fuel Efficient"
    ],
    popular: false,
    catalog: "/catalogs/tata/Intra V20/Intra V20 - Brochure.pdf"
  },
  {
    id: 16,
    name: "Intra V20 Gold",
    category: "intra",
    subcategory: "Intra V20 Gold",
    images: [
      "/images/tata/tata_intra/Intra V20 Gold/1.png",
      "/images/tata/tata_intra/Intra V20 Gold/2.png",
      "/images/tata/tata_intra/Intra V20 Gold/3.png"
    ],
    description: "Premium variant of Intra V20 with advanced features and better performance.",
    size: "medium",
    specs: {},
    features: [
      "Premium Features",
      "Enhanced Performance",
      "Advanced Technology"
    ],
    popular: false,
    catalog: "/catalogs/tata/Intra V20 Gold/Intra V20 Gold - Brochure.pdf"
  },
  {
    id: 17,
    name: "Intra V30 Gold",
    category: "intra",
    subcategory: "Intra V30 Gold",
    images: [
      "/images/tata/tata_intra/Intra V30 Gold/1.png",
      "/images/tata/tata_intra/Intra V30 Gold/2.png",
      "/images/tata/tata_intra/Intra V30 Gold/3.png"
    ],
    description: "Premium pickup truck with superior payload capacity and performance.",
    size: "medium",
    popular: true,
    specs: {},
    features: [
      "Superior Payload",
      "Premium Features",
      "High Performance"
    ],
    catalog: "/catalogs/tata/Intra V30 Gold/Intra V30 Gold - Brochure.pdf"
  },
  {
    id: 18,
    name: "Intra V50 Gold",
    category: "intra",
    subcategory: "Intra V50 Gold",
    images: [
      "/images/tata/tata_intra/Intra V50 Gold/1.png",
      "/images/tata/tata_intra/Intra V50 Gold/2.png",
      "/images/tata/tata_intra/Intra V50 Gold/3.png"
    ],
    description: "Large pickup truck designed for heavy-duty commercial applications.",
    size: "large",
    specs: {},
    features: [
      "Heavy Duty",
      "Large Payload",
      "Commercial Grade"
    ],
    popular: false,
    catalog: "/catalogs/tata/Intra V50 Gold/Intra V50 Gold - Brochure.pdf"
  },
  {
    id: 19,
    name: "Intra V70 Gold",
    category: "intra",
    subcategory: "Intra V70 Gold",
    images: [
      "/images/tata/tata_intra/Intra V70 Gold/1.png",
      "/images/tata/tata_intra/Intra V70 Gold/2.png",
      "/images/tata/tata_intra/Intra V70 Gold/3.png",
      "/images/tata/tata_intra/Intra V70 Gold/4.png"
    ],
    description: "Premium large pickup truck with maximum payload capacity and advanced features.",
    size: "large",
    specs: {},
    features: [
      "Maximum Payload",
      "Premium Features",
      "Advanced Technology"
    ],
    popular: false,
    catalog: "/catalogs/tata/Intra V70 Gold/Intra V70 Gold - Brochure.pdf"
  },
  {
    id: 20,
    name: "Winger Cargo",
    category: "yodha",
    subcategory: "Winger cargo",
    images: [
      "/images/tata/tata_yodha/Winger cargo/1.png"
    ],
    description: "Versatile cargo van for commercial transportation needs.",
    size: "large",
    specs: {},
    features: [
      "Cargo Van",
      "Spacious",
      "Commercial Use"
    ],
    popular: false,
    catalog: "/catalogs/tata/Winger Cargo/Winger Cargo - Brochure.pdf"
  },
  {
    id: 21,
    name: "Yodha 1200",
    category: "yodha",
    subcategory: "Yodha 1200",
    images: [
      "/images/tata/tata_yodha/Yodha_1200/1.png"
    ],
    description: "Compact pickup truck with 1200 kg payload capacity.",
    size: "small",
    specs: {},
    features: [
      "Compact Design",
      "1200 kg Payload",
      "Versatile"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha 1200/Yodha 1200 - Brochure.pdf"
  },
  {
    id: 22,
    name: "Yodha 1700",
    category: "yodha",
    subcategory: "Yodha 1700",
    images: [
      "/images/tata/tata_yodha/Yodha_1700/1.png"
    ],
    description: "Mid-size pickup truck with 1700 kg payload capacity.",
    size: "medium",
    specs: {},
    features: [
      "1700 kg Payload",
      "Reliable",
      "Fuel Efficient"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha 1700/Yodha 1700 - Brochure.pdf"
  },
  {
    id: 23,
    name: "Yodha 2.0",
    category: "yodha",
    subcategory: "Yodha 2.0",
    images: [
      "/images/tata/tata_yodha/Yodha_2.0/1.png",
      "/images/tata/tata_yodha/Yodha_2.0/2.png",
      "/images/tata/tata_yodha/Yodha_2.0/3.png"
    ],
    description: "Next-generation pickup truck with enhanced features and performance.",
    size: "medium",
    popular: true,
    specs: {},
    features: [
      "Next Generation",
      "Enhanced Features",
      "Superior Performance"
    ],
    catalog: "/catalogs/tata/Yodha 2.0/Yodha 2.0 - Brochure.pdf"
  },
  {
    id: 24,
    name: "Yodha CNG",
    category: "yodha",
    subcategory: "Yodha CNG",
    images: [
      "/images/tata/tata_yodha/Yodha CNG/1.png",
      "/images/tata/tata_yodha/Yodha CNG/2.png",
      "/images/tata/tata_yodha/Yodha CNG/3.png",
      "/images/tata/tata_yodha/Yodha CNG/4.png"
    ],
    description: "CNG-powered pickup truck for cost-effective and eco-friendly transportation.",
    size: "medium",
    specs: {},
    features: [
      "CNG Powered",
      "Cost Effective",
      "Eco-Friendly"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha CNG/Yodha CNG - Brochure.pdf"
  },
  {
    id: 25,
    name: "Yodha Crew Cab",
    category: "yodha",
    subcategory: "Yodha Crew Cab",
    images: [
      "/images/tata/tata_yodha/Yodha Crew Cab/1.png",
      "/images/tata/tata_yodha/Yodha Crew Cab/2.png",
      "/images/tata/tata_yodha/Yodha Crew Cab/3.png"
    ],
    description: "Spacious crew cab pickup truck with comfortable seating for passengers.",
    size: "medium",
    specs: {},
    features: [
      "Crew Cab",
      "Spacious Interior",
      "Comfortable Seating"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Crew Cab/Yodha Crew Cab 4x2 & 4x4 - Brochure.pdf"
  },
  {
    id: 26,
    name: "Yodha Crew Cab 4x2",
    category: "yodha",
    subcategory: "Yodha Crew Cab 4x2",
    images: [
      "/images/tata/tata_yodha/Yodha Crew Cab 4x2/1.png"
    ],
    description: "Two-wheel drive crew cab pickup truck for urban and highway use.",
    size: "medium",
    specs: {},
    features: [
      "4x2 Drive",
      "Crew Cab",
      "Urban Friendly"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Crew Cab 4x2/Yodha Crew Cab 4x2 - Brochure.pdf"
  },
  {
    id: 27,
    name: "Yodha Crew Cab 4x4",
    category: "yodha",
    subcategory: "Yodha Crew Cab 4x4",
    images: [
      "/images/tata/tata_yodha/Yodha Crew Cab 4x4/1.png",
      "/images/tata/tata_yodha/Yodha Crew Cab 4x4/2.png",
      "/images/tata/tata_yodha/Yodha Crew Cab 4x4/3.png",
      "/images/tata/tata_yodha/Yodha Crew Cab 4x4/4.png",
      "/images/tata/tata_yodha/Yodha Crew Cab 4x4/5.png"
    ],
    description: "Four-wheel drive crew cab pickup truck for off-road and challenging terrains.",
    size: "medium",
    specs: {},
    features: [
      "4x4 Drive",
      "Off-Road Capable",
      "Crew Cab"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Crew Cab 4x4/Yodha Crew Cab 4x4 - Brochure.pdf"
  },
  {
    id: 28,
    name: "Yodha Ex Crew Cab",
    category: "yodha",
    subcategory: "Yodha Ex Crew Cab",
    images: [
      "/images/tata/tata_yodha/Yodha Ex Crew Cab/1.png"
    ],
    description: "Extended crew cab pickup truck with additional space and comfort.",
    size: "medium",
    specs: {},
    features: [
      "Extended Cab",
      "Extra Space",
      "Comfortable"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Ex Crew Cab/Yodha Ex Crew Cab - Brochure.pdf"
  },
  {
    id: 29,
    name: "Yodha Ex Single Cab",
    category: "yodha",
    subcategory: "Yodha Ex Single Cab",
    images: [
      "/images/tata/tata_yodha/Yodha Ex Single Cab/1.png"
    ],
    description: "Extended single cab pickup truck with maximum cargo space.",
    size: "medium",
    specs: {},
    features: [
      "Extended Cab",
      "Maximum Cargo Space",
      "Single Cab"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Ex Single Cab/Yodha Ex Single Cab - Brochure.pdf"
  },
  {
    id: 30,
    name: "Yodha Single Cab",
    category: "yodha",
    subcategory: "Yodha Single Cab",
    images: [
      "/images/tata/tata_yodha/Yodha Single Cab/1.png",
      "/images/tata/tata_yodha/Yodha Single Cab/2.jpeg"
    ],
    description: "Single cab pickup truck optimized for maximum cargo capacity.",
    size: "medium",
    specs: {},
    features: [
      "Single Cab",
      "Maximum Cargo",
      "Efficient Design"
    ],
    popular: false,
    catalog: "/catalogs/tata/Yodha Single Cab/Yodha Single Cab - Brochure.pdf"
  }
];

// Helper functions
export const getVehicleById = (id: number): Vehicle | undefined => {
  return tataVehicles.find(v => v.id === id);
};

export const getVehiclesByCategory = (category: string): Vehicle[] => {
  return tataVehicles.filter(v => v.category === category);
};

export const getPopularVehicles = (): Vehicle[] => {
  return tataVehicles.filter(v => v.popular);
};

export const getCategories = (): string[] => {
  return Array.from(new Set(tataVehicles.map(v => v.category)));
};


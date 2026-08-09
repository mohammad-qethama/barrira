/* Product data — edit this file to add, remove, or change products.
   "visual" must match a key in ICONS (see main.js) or is left blank. */
const PRODUCTS = [
  {
    id: "abg-220",
    code: "ABG-220",
    name: "Automatic Boom Barrier",
    tagline: "Motorized arm for high-traffic entries. Opens in under 2 seconds.",
    description: "Our flagship barrier for parking garages, toll points, and gated communities. The motor unit drives a counter-balanced arm that clears a full lane in under 2 seconds, and pairs with card readers, keypads, or remote fobs.",
    visual: "boom",
    featured: true,
    specs: [
      ["Arm length", "3 m / 4 m / 6 m options"],
      ["Open/close time", "1.8–2.5 seconds"],
      ["Power", "220V AC, single phase"],
      ["Duty cycle", "Continuous — rated 1,000,000 cycles"],
      ["Housing", "Powder-coated steel, IP54"],
      ["Control", "Card reader / keypad / remote / loop detector"],
      ["Warranty", "2 years parts & labor"]
    ],
    features: [
      "Battery backup keeps the arm working through power cuts",
      "Anti-crush safety edge stops the arm on obstruction",
      "Reflective arm skin for low-light visibility",
      "Compatible with third-party access control systems"
    ]
  },
  {
    id: "msb-100",
    code: "MSB-100",
    name: "Manual Swing Barrier",
    tagline: "No power, no wiring. A hand-operated arm for low-traffic lots.",
    description: "A straightforward hand-lifted barrier for small lots, loading bays, and low-traffic checkpoints. No electricity or trenching required — bolt it to the ground and it's ready.",
    visual: "swingbar",
    featured: false,
    specs: [
      ["Arm length", "3 m / 4 m"],
      ["Operation", "Manual, spring-assisted lift"],
      ["Power", "None required"],
      ["Housing", "Galvanized steel, powder-coated"],
      ["Lock", "Integrated padlock hasp"],
      ["Warranty", "3 years parts"]
    ],
    features: [
      "Installs in under a day — no trenching or wiring",
      "Spring-assist makes the arm easy to lift one-handed",
      "Works anywhere, including sites without power access",
      "Lockable in both open and closed positions"
    ]
  },
  {
    id: "ssg-400",
    code: "SSG-400",
    name: "Sliding Security Gate",
    tagline: "Full-width vehicle gate for perimeter and yard entrances.",
    description: "A cantilever sliding gate for full perimeter closure — warehouses, yards, and compounds that need a solid barrier, not just a lane arm. Runs on a steel track with a geared motor.",
    visual: "sliding",
    featured: false,
    specs: [
      ["Opening width", "Up to 8 m"],
      ["Speed", "0.2–0.3 m/s"],
      ["Power", "220V AC, single phase"],
      ["Material", "Galvanized steel frame + mesh or solid infill"],
      ["Control", "Remote / keypad / intercom integration"],
      ["Warranty", "2 years parts & labor"]
    ],
    features: [
      "Cantilever track — no ground rail to trip on or clog with debris",
      "Photocell sensors stop the gate if something's in the way",
      "Solid or mesh infill panels, your choice",
      "Manual release for power-outage access"
    ]
  },
  {
    id: "ptg-150",
    code: "PTG-150",
    name: "Pedestrian Turnstile Gate",
    tagline: "One person at a time. Built for staff and visitor entrances.",
    description: "A waist-height tripod turnstile for controlling foot traffic at staff entrances, visitor desks, and event gates. Pairs with badge readers or works as a standalone mechanical counter.",
    visual: "turnstile",
    featured: false,
    specs: [
      ["Passage rate", "~30 people/min"],
      ["Operation", "Mechanical or motorized"],
      ["Power", "220V AC (motorized model only)"],
      ["Housing", "Stainless steel, brushed finish"],
      ["Control", "Card / badge reader compatible"],
      ["Warranty", "2 years parts & labor"]
    ],
    features: [
      "Mechanical model needs no power at all",
      "Built-in counter tracks daily foot traffic",
      "Free-spin release for emergency evacuation",
      "Compact footprint — fits most lobby entrances"
    ]
  }
];

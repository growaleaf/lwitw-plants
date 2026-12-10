const ENTRIES = [
  {
    "name": "Witchflower",
    "description": "A common forest flower gathered for its brewing extract.",
    "category": "plant",
    "region": "Green Forest",
    "area": [
      "Green Forest Plains",
      "Green Forest Plateau",
      "Green Forest Waterfall",
      "Green Forest Depths"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Witchflower",
    "mainUse": "The Extractor makes Witchflower Extract for potion and candy recipes."
  },
  {
    "name": "Silver Starbell",
    "description": "A night-blooming flower collected for its pollen.",
    "category": "plant",
    "region": "Green Forest",
    "area": [
      "Green Forest Plains"
    ],
    "timeOfDay": "Night",
    "toolToCollect": "Net",
    "harvestedItem": "Silver Starbell Pollen",
    "mainUse": "The Extractor makes Silver Starbell Pollen Extract for potion and candy recipes."
  },
  {
    "name": "Maple Herb",
    "description": "A leafy forest herb dried in the Roaster for brewing.",
    "category": "plant",
    "region": "Green Forest",
    "area": [
      "Green Forest Plateau",
      "Green Forest Waterfall"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Maple Herb",
    "mainUse": "The Roaster makes Dried Maple Herb for potion and candy recipes."
  },
  {
    "name": "Little Mandrake",
    "description": "A root plant that can be roasted for brewing.",
    "category": "plant",
    "region": "Green Forest",
    "area": [
      "Green Forest Depths"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Little Mandrake",
    "mainUse": "The Roaster makes Little Mandrake Roast for potion and candy recipes."
  },
  {
    "name": "Splash Carrot",
    "description": "A carrot plant found by the Green Forest waterfall.",
    "category": "plant",
    "region": "Green Forest",
    "area": [
      "Green Forest Waterfall"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Splash Carrot",
    "mainUse": "The Extractor makes Splash Carrot Juice for potion and candy recipes."
  },
  {
    "name": "Bellody",
    "description": "A Cloud Valley plant that yields Bellbloom.",
    "category": "plant",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Upstream",
      "Cloud Valley Downstream"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Trowel",
    "harvestedItem": "Bellbloom",
    "mainUse": "The Extractor makes Bellody Flower Juice for potion and candy recipes."
  },
  {
    "name": "Cloudbloom",
    "description": "A floating valley plant that bears Cloudbloom Fruit.",
    "category": "plant",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Downstream"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Cloudbloom Fruit",
    "mainUse": "The Mixer makes Cloudbloom Jelly for potion and candy recipes."
  },
  {
    "name": "Moongirth",
    "description": "A glowing flower that blooms at night.",
    "category": "plant",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Upstream"
    ],
    "timeOfDay": "Night",
    "toolToCollect": "Gloves",
    "harvestedItem": "Moongirth",
    "mainUse": "The Roaster makes Moongirth Pollen for potion and candy recipes."
  },
  {
    "name": "Wish Flower",
    "description": "A night-blooming flower harvested for its seeds.",
    "category": "plant",
    "region": "Cloud Valley",
    "area": [
      "Blue & Red Shroom Forage Spot"
    ],
    "timeOfDay": "Night",
    "toolToCollect": "Gloves",
    "harvestedItem": "Wish Flower Seed",
    "mainUse": "The Extractor makes Wish Flower Seed Juice for potion and candy recipes."
  },
  {
    "name": "Shooting Star Flower",
    "description": "A cave flower whose seeds are roasted into powder.",
    "category": "plant",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Mid Inner - Lower",
      "Starlit Cave Mid Inner - Upper"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Net",
    "harvestedItem": "Shooting Star Seed",
    "mainUse": "The Roaster makes Shooting Star Seed Powder for potion and candy recipes."
  },
  {
    "name": "Cliff Root",
    "description": "A cave root used in brewing and furniture recipes.",
    "category": "plant",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Mid Outer Wall"
    ],
    "timeOfDay": "Night",
    "toolToCollect": "Trowel",
    "harvestedItem": "Cliff Root",
    "mainUse": "The Mixer makes Cliff Root Jelly for potion and candy recipes; Cliff Root is also used in furniture crafting."
  },
  {
    "name": "Duckweed Flower",
    "description": "A floating cave flower harvested for its nectar.",
    "category": "plant",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Bottom"
    ],
    "timeOfDay": "All Day",
    "toolToCollect": "Gloves",
    "harvestedItem": "Duckweed Nectar",
    "mainUse": "The Extractor makes Duckweed Nectar Juice for potion and candy recipes."
  },
  {
    "name": "Cranapple",
    "description": "A forest fruit Ellie can eat to restore energy.",
    "category": "wild_food",
    "region": "Green Forest",
    "area": [
      "Green Forest Plains",
      "Green Forest Waterfall",
      "Green Forest Depths"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Cranapple",
    "mainUse": "Restores 20 energy when eaten."
  },
  {
    "name": "Dangle Mango",
    "description": "A fruit that hangs from vines in the Green Forest.",
    "category": "wild_food",
    "region": "Green Forest",
    "area": [
      "Green Forest Plateau",
      "Green Forest Waterfall"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Dangle Mango",
    "mainUse": "Restores 20 energy when eaten."
  },
  {
    "name": "Honeycomb",
    "description": "A sweet food gathered from Cloud Valley beehives.",
    "category": "wild_food",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Upstream"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Honeycomb",
    "mainUse": "Restores 10 energy when eaten."
  },
  {
    "name": "Juicy Lemon",
    "description": "A refreshing fruit found in Cloud Valley bushes.",
    "category": "wild_food",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Upstream"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Juicy Lemon",
    "mainUse": "Restores 10 energy when eaten."
  },
  {
    "name": "Salty Berry",
    "description": "A sweet and slightly salty snack from Cloud Valley.",
    "category": "wild_food",
    "region": "Cloud Valley",
    "area": [
      "Cloud Valley Downstream"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Salty Berry",
    "mainUse": "Restores 5 energy when eaten."
  },
  {
    "name": "Slippery Grape",
    "description": "A slippery fruit found at the Cloud Valley shroom site.",
    "category": "wild_food",
    "region": "Cloud Valley",
    "area": [
      "Blue & Red Shroom Forage Spot"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Slippery Grape",
    "mainUse": "Restores 10 energy when eaten."
  },
  {
    "name": "Starlight Persimmon",
    "description": "A fizzy fruit that can be collected in the Starlit Cave.",
    "category": "wild_food",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Mid Inner - Upper",
      "Starlit Cave Bottom"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Starlight Persimmon",
    "mainUse": "Restores 10 energy when eaten."
  },
  {
    "name": "Noggin-Knocker Fruit",
    "description": "A hard-shelled fruit that falls from trees in the cave.",
    "category": "wild_food",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Top"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Noggin-Knocker Fruit",
    "mainUse": "Restores 10 energy when eaten."
  },
  {
    "name": "Glass Cherry",
    "description": "A crystalline cherry collected in the cave.",
    "category": "wild_food",
    "region": "Starlit Cave",
    "area": [
      "Starlit Cave Mid Outer Wall"
    ],
    "timeOfDay": null,
    "toolToCollect": null,
    "harvestedItem": "Glass Cherry",
    "mainUse": "Restores 10 energy when eaten."
  }
];
const FETCH_DATE = "2026-12-10";
const SOURCE_URL = "https://bloxodes.com/wiki/little-witch-in-the-woods/plants-and-ingredients";
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ENTRIES, FETCH_DATE, SOURCE_URL };
}

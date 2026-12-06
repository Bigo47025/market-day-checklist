// Starter checklists. Each item: [category, text]. Phase is set per group below.
window.MDC_TEMPLATES = {
  outdoor: {
    name: "Outdoor farmers market", icon: "🌤️",
    pack: {
      "Booth and shelter": ["Canopy tent (10x10)", "Tent weights (at least 25 lb per leg)", "Folding tables", "Tablecloths that reach the ground", "Chair or stool", "Bungee cords and zip ties", "Clamps and clips"],
      "Display": ["Banner or sign", "Product risers and crates", "Baskets and trays", "Price signs and chalk markers", "Sample cups and toothpicks", "Business cards or flyers"],
      "Product": ["Product count sheet", "Backstock bins", "Labels on every item", "Shopping bags"],
      "Sales and payments": ["Card reader, charged", "Phone, charged", "Power bank and cables", "Cash box with change", "QR code sign for payments", "Order pad and pen"],
      "Paperwork": ["Vendor permit or market agreement", "Any required licenses on display", "Market map and setup time"],
      "Comfort": ["Water and snacks", "Sunscreen and hat", "Layers or rain jacket", "First aid kit"],
      "Cleanup": ["Trash bags", "Paper towels and wipes", "Hand sanitizer"]
    },
    setup: {
      "Booth and shelter": ["Find your spot and check neighbors", "Raise canopy and add weights to every leg", "Set up tables and level them"],
      "Display": ["Cover tables and arrange risers", "Stock the front with best sellers", "Hang banner where people can see it from the aisle", "Put out price signs"],
      "Sales and payments": ["Test the card reader", "Count the starting cash", "Put payment QR sign out"],
      "Comfort": ["Stash water and snacks under the table"]
    },
    teardown: {
      "Product": ["Count what sold", "Pack unsold product"],
      "Sales and payments": ["Count cash and close out the reader"],
      "Booth and shelter": ["Take down canopy and weights", "Fold tables and chairs"],
      "Cleanup": ["Pick up trash around the booth", "Do a last walk-around for anything left"]
    }
  },
  indoor: {
    name: "Indoor craft fair", icon: "🏛️",
    pack: {
      "Booth and shelter": ["Folding tables", "Tablecloths that reach the ground", "Chair or stool", "Extension cord and power strip", "Gaffer tape"],
      "Display": ["Banner or table sign", "Display shelves and risers", "Lighting (clip lights)", "Price tags", "Mirror (if selling wearables)", "Business cards or flyers"],
      "Product": ["Product count sheet", "Backstock bins", "Gift bags and tissue", "Shopping bags"],
      "Sales and payments": ["Card reader, charged", "Phone, charged", "Power bank and cables", "Cash box with change", "QR code sign for payments"],
      "Paperwork": ["Vendor agreement and booth number", "Load-in instructions"],
      "Comfort": ["Water and snacks", "Comfy shoes", "Hand warmer or sweater"],
      "Cleanup": ["Trash bags", "Lint roller", "Wipes"]
    },
    setup: {
      "Booth and shelter": ["Check in and find booth number", "Tape down cords"],
      "Display": ["Build shelves and risers", "Turn on lights and check glare", "Stock and tag everything"],
      "Sales and payments": ["Test the card reader on venue Wi-Fi or cell", "Count the starting cash"]
    },
    teardown: {
      "Product": ["Count what sold", "Pack unsold product"],
      "Sales and payments": ["Count cash and close out the reader"],
      "Booth and shelter": ["Pack lights and cords", "Fold tables"],
      "Cleanup": ["Clear the booth space", "Return any borrowed venue items"]
    }
  },
  holiday: {
    name: "Holiday market", icon: "🎄",
    pack: {
      "Booth and shelter": ["Canopy or table setup", "Weights or sandbags", "Tables and tablecloths", "Extension cord"],
      "Display": ["Battery string lights", "Festive table decor", "Gift bundle signs", "Price signs", "Gift tags"],
      "Product": ["Gift sets and bundles", "Stocking stuffers basket", "Gift bags and tissue", "Shopping bags", "Product count sheet"],
      "Sales and payments": ["Card reader, charged", "Phone, charged", "Power bank (cold drains batteries)", "Cash box with change", "QR code sign for payments"],
      "Paperwork": ["Vendor agreement", "Event schedule"],
      "Comfort": ["Hand and foot warmers", "Thermos of something hot", "Hat, gloves and layers", "Folding chair"],
      "Cleanup": ["Trash bags", "Wipes"]
    },
    setup: {
      "Display": ["Hang lights and decor", "Front-load gift bundles", "Set up stocking stuffers by the register"],
      "Sales and payments": ["Test the card reader", "Count the starting cash"],
      "Comfort": ["Set out hand warmers where you can reach them"]
    },
    teardown: {
      "Product": ["Count what sold", "Note which bundles sold out"],
      "Sales and payments": ["Count cash and close out the reader"],
      "Booth and shelter": ["Pack lights carefully", "Pack tables and weights"],
      "Cleanup": ["Clear the booth space"]
    }
  },
  food: {
    name: "Packaged food booth", icon: "🧺",
    pack: {
      "Booth and shelter": ["Canopy tent and weights", "Folding tables", "Tablecloths", "Chair or stool"],
      "Display": ["Banner or sign", "Jar risers and crates", "Ingredient cards for each product", "Price signs", "Recipe cards to hand out"],
      "Product": ["Labeled, sealed jars and packages", "Product count sheet", "Backstock bins", "Shopping bags"],
      "Food safety": ["Any required permits or registration on display", "Hand sanitizer", "Gloves (if sampling)", "Sample cups and lids", "Cooler and ice packs (if needed)"],
      "Sales and payments": ["Card reader, charged", "Phone, charged", "Power bank", "Cash box with change", "QR code sign for payments"],
      "Comfort": ["Water and snacks", "Sunscreen and hat"],
      "Cleanup": ["Trash bags", "Paper towels and wipes"]
    },
    setup: {
      "Booth and shelter": ["Raise canopy and weight every leg"],
      "Display": ["Arrange jars by product line", "Put ingredient cards beside each product", "Hang banner"],
      "Food safety": ["Set up sampling station with sanitizer", "Check every label is facing out and readable"],
      "Sales and payments": ["Test the card reader", "Count the starting cash"]
    },
    teardown: {
      "Product": ["Count what sold", "Pack unsold product out of the sun"],
      "Sales and payments": ["Count cash and close out the reader"],
      "Booth and shelter": ["Take down canopy and weights"],
      "Cleanup": ["Toss used sample cups", "Wipe down tables"]
    }
  },
  popup: {
    name: "Pop-up at a shop", icon: "🛍️",
    pack: {
      "Display": ["Table sign", "Small risers", "Price tags", "Tablecloth", "Business cards or flyers"],
      "Product": ["Product count sheet", "Shopping bags"],
      "Sales and payments": ["Card reader, charged", "Phone, charged", "Cash box with change", "QR code sign for payments"],
      "Paperwork": ["Agreement with the shop (hours, split)"],
      "Comfort": ["Water"]
    },
    setup: {
      "Display": ["Set up where the host shop suggests", "Stock and tag everything"],
      "Sales and payments": ["Test the card reader", "Count the starting cash"]
    },
    teardown: {
      "Product": ["Count what sold"],
      "Sales and payments": ["Close out and settle with the shop"],
      "Cleanup": ["Leave the space as you found it", "Thank the host"]
    }
  }
};

// Extra items added when you flag the forecast.
window.MDC_WEATHER = {
  rain: { label: "Rain", icon: "🌧️", items: [["pack", "Booth and shelter", "Canopy side walls"], ["pack", "Booth and shelter", "Tarps"], ["pack", "Product", "Plastic bins with lids"], ["pack", "Display", "Waterproof sign covers"], ["pack", "Comfort", "Rain boots and towel"]] },
  wind: { label: "Wind", icon: "💨", items: [["pack", "Booth and shelter", "Extra tent weights"], ["pack", "Display", "Clips for signs and tablecloths"], ["setup", "Booth and shelter", "Lower canopy to its lowest height"], ["setup", "Display", "Keep light items off the edge"]] },
  heat: { label: "Heat", icon: "☀️", items: [["pack", "Comfort", "Extra water and electrolytes"], ["pack", "Comfort", "Battery fan"], ["pack", "Product", "Cooler for anything heat sensitive"], ["setup", "Product", "Keep stock shaded"]] },
  cold: { label: "Cold", icon: "❄️", items: [["pack", "Comfort", "Hand and foot warmers"], ["pack", "Comfort", "Thermos of something hot"], ["pack", "Sales and payments", "Spare power bank (cold drains batteries)"], ["pack", "Comfort", "Blanket or chair pad"]] }
};

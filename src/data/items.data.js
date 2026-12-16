(function (App) {
  'use strict';

  App.ITEMS = [
  {
    "id": "garden-suite",
    "name": "Garden Suite",
    "category": "Garden",
    "price": 280,
    "unit": "per night",
    "badge": "Most spacious",
    "short": "A ground-floor suite opening directly onto the courtyard garden.",
    "description": "The Garden Suite pairs a king bed with a small sitting room and wide double doors that open to the fig tree.",
    "notes": "Private terrace, king bed, walk-in shower",
    "story": "Named for the two fig trees that shelter its terrace, this suite was once the house kitchen.",
    "fields": [
      "42 m2",
      "King",
      "2 guests",
      "Garden terrace"
    ],
    "tint": "#edf0e5",
    "image": "assets/images/items/garden-suite.png",
    "facts": [
      [
        "Size",
        "42 m2"
      ],
      [
        "Bed",
        "King"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Garden terrace"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "Named for the two fig trees that shelter its terrace, this suite was once the house kitchen."
      },
      {
        "title": "Comfort and house notes",
        "body": "Garden Suite measures 42 m2 with a king and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: garden terrace. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "garden suite garden a ground-floor suite opening directly onto the courtyard garden. the garden suite pairs a king bed with a small sitting room and wide double doors that open to the fig tree. private terrace, king bed, walk-in shower named for the two fig trees that shelter its terrace, this suite was once the house kitchen. most spacious per night 42 m2 king 2 guests garden terrace",
    "model": {
      "kind": "bed",
      "color": "#7d8f76"
    }
  },
  {
    "id": "courtyard-room",
    "name": "Courtyard Room",
    "category": "Courtyard",
    "price": 210,
    "unit": "per night",
    "badge": "Quiet interior",
    "short": "A calm room looking over the stone courtyard and fountain.",
    "description": "Simple, shaded, and quiet, the Courtyard Room is ideal for a short city stay.",
    "notes": "Queen bed, window seat, rain shower",
    "story": "Facing the old water line of the house, the room stays cool through long afternoons.",
    "fields": [
      "28 m2",
      "Queen",
      "2 guests",
      "Courtyard"
    ],
    "tint": "#f0ebdf",
    "image": "assets/images/items/courtyard-room.png",
    "facts": [
      [
        "Size",
        "28 m2"
      ],
      [
        "Bed",
        "Queen"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Courtyard"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "Facing the old water line of the house, the room stays cool through long afternoons."
      },
      {
        "title": "Comfort and house notes",
        "body": "Courtyard Room measures 28 m2 with a queen and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: courtyard. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "courtyard room courtyard a calm room looking over the stone courtyard and fountain. simple, shaded, and quiet, the courtyard room is ideal for a short city stay. queen bed, window seat, rain shower facing the old water line of the house, the room stays cool through long afternoons. quiet interior per night 28 m2 queen 2 guests courtyard",
    "model": {
      "kind": "key",
      "color": "#9a7b62"
    }
  },
  {
    "id": "loft-room",
    "name": "Loft Room",
    "category": "Street",
    "price": 240,
    "unit": "per night",
    "badge": "Top floor",
    "short": "An airy top-floor room under the original timber beams.",
    "description": "The Loft Room feels tucked under the roof, with a reading nook and soft morning light.",
    "notes": "Double bed, reading nook, skylight",
    "story": "The former drying loft keeps its beams and a long skylight that catches the first light.",
    "fields": [
      "32 m2",
      "Double",
      "2 guests",
      "Street and roofline"
    ],
    "tint": "#eee8db",
    "image": "assets/images/items/loft-room.png",
    "facts": [
      [
        "Size",
        "32 m2"
      ],
      [
        "Bed",
        "Double"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Street and roofline"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "The former drying loft keeps its beams and a long skylight that catches the first light."
      },
      {
        "title": "Comfort and house notes",
        "body": "Loft Room measures 32 m2 with a double and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: street and roofline. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "loft room street an airy top-floor room under the original timber beams. the loft room feels tucked under the roof, with a reading nook and soft morning light. double bed, reading nook, skylight the former drying loft keeps its beams and a long skylight that catches the first light. top floor per night 32 m2 double 2 guests street and roofline",
    "model": {
      "kind": "lamp",
      "color": "#b9a089"
    }
  },
  {
    "id": "terrace-room",
    "name": "Terrace Room",
    "category": "Garden",
    "price": 260,
    "unit": "per night",
    "badge": "Private outdoor seat",
    "short": "A first-floor room with a planted terrace for breakfast outside.",
    "description": "The Terrace Room has a queen bed, a generous desk, and a quiet balcony above the garden.",
    "notes": "Queen bed, desk, planted terrace",
    "story": "Its terrace was planted with rosemary and jasmine to soften the afternoon sun.",
    "fields": [
      "34 m2",
      "Queen",
      "2 guests",
      "Garden terrace"
    ],
    "tint": "#e9efe3",
    "image": "assets/images/items/terrace-room.png",
    "facts": [
      [
        "Size",
        "34 m2"
      ],
      [
        "Bed",
        "Queen"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Garden terrace"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "Its terrace was planted with rosemary and jasmine to soften the afternoon sun."
      },
      {
        "title": "Comfort and house notes",
        "body": "Terrace Room measures 34 m2 with a queen and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: garden terrace. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "terrace room garden a first-floor room with a planted terrace for breakfast outside. the terrace room has a queen bed, a generous desk, and a quiet balcony above the garden. queen bed, desk, planted terrace its terrace was planted with rosemary and jasmine to soften the afternoon sun. private outdoor seat per night 34 m2 queen 2 guests garden terrace",
    "model": {
      "kind": "arch",
      "color": "#8f7460"
    }
  },
  {
    "id": "attic-double",
    "name": "Attic Double",
    "category": "Street",
    "price": 190,
    "unit": "per night",
    "badge": "Compact and bright",
    "short": "A compact double with sloped ceilings and a wide street window.",
    "description": "A good-value room for light packers, with a walk-in shower and a small table for two.",
    "notes": "Double bed, sloped ceiling, shower",
    "story": "Tucked at the front of the house, the Attic Double follows the old roofline of the street.",
    "fields": [
      "22 m2",
      "Double",
      "2 guests",
      "Street"
    ],
    "tint": "#efe7d9",
    "image": "assets/images/items/attic-double.png",
    "facts": [
      [
        "Size",
        "22 m2"
      ],
      [
        "Bed",
        "Double"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Street"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "Tucked at the front of the house, the Attic Double follows the old roofline of the street."
      },
      {
        "title": "Comfort and house notes",
        "body": "Attic Double measures 22 m2 with a double and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: street. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "attic double street a compact double with sloped ceilings and a wide street window. a good-value room for light packers, with a walk-in shower and a small table for two. double bed, sloped ceiling, shower tucked at the front of the house, the attic double follows the old roofline of the street. compact and bright per night 22 m2 double 2 guests street",
    "model": {
      "kind": "building",
      "color": "#a5b0a0"
    }
  },
  {
    "id": "stone-room",
    "name": "Stone Room",
    "category": "Courtyard",
    "price": 220,
    "unit": "per night",
    "badge": "Ground floor",
    "short": "A ground-floor room framed by the original stone wall.",
    "description": "The Stone Room is cool in summer and close to the courtyard breakfast tables.",
    "notes": "Queen bed, stone wall, shower",
    "story": "The room preserves a thick stone wall from the original storehouse as its headboard.",
    "fields": [
      "27 m2",
      "Queen",
      "2 guests",
      "Courtyard"
    ],
    "tint": "#ede8dc",
    "image": "assets/images/items/stone-room.png",
    "facts": [
      [
        "Size",
        "27 m2"
      ],
      [
        "Bed",
        "Queen"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Courtyard"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "The room preserves a thick stone wall from the original storehouse as its headboard."
      },
      {
        "title": "Comfort and house notes",
        "body": "Stone Room measures 27 m2 with a queen and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: courtyard. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "stone room courtyard a ground-floor room framed by the original stone wall. the stone room is cool in summer and close to the courtyard breakfast tables. queen bed, stone wall, shower the room preserves a thick stone wall from the original storehouse as its headboard. ground floor per night 27 m2 queen 2 guests courtyard",
    "model": {
      "kind": "tray",
      "color": "#b6885f"
    }
  },
  {
    "id": "reading-room",
    "name": "Reading Room",
    "category": "Garden",
    "price": 230,
    "unit": "per night",
    "badge": "Quiet corner",
    "short": "A small room with deep chairs and garden views.",
    "description": "The Reading Room is made for slow mornings, with a desk and a deep window seat.",
    "notes": "Queen bed, window seat, desk",
    "story": "It was once the house library and still keeps a shelf of local guides and novels.",
    "fields": [
      "30 m2",
      "Queen",
      "2 guests",
      "Garden"
    ],
    "tint": "#eaf0e2",
    "image": "assets/images/items/reading-room.png",
    "facts": [
      [
        "Size",
        "30 m2"
      ],
      [
        "Bed",
        "Queen"
      ],
      [
        "Sleeps",
        "2 guests"
      ],
      [
        "Outlook",
        "Garden"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "It was once the house library and still keeps a shelf of local guides and novels."
      },
      {
        "title": "Comfort and house notes",
        "body": "Reading Room measures 30 m2 with a queen and room for 2 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: garden. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "reading room garden a small room with deep chairs and garden views. the reading room is made for slow mornings, with a desk and a deep window seat. queen bed, window seat, desk it was once the house library and still keeps a shelf of local guides and novels. quiet corner per night 30 m2 queen 2 guests garden",
    "model": {
      "kind": "chair",
      "color": "#8f8b7c"
    }
  },
  {
    "id": "family-loft",
    "name": "Family Loft",
    "category": "Street",
    "price": 310,
    "unit": "per night",
    "badge": "Sleeps four",
    "short": "A two-level loft with space for a small family or two friends.",
    "description": "The Family Loft offers a double bed, a mezzanine twin room, and a generous dining table.",
    "notes": "Double bed, mezzanine twins, desk",
    "story": "The largest front room holds a mezzanine added during the careful restoration of the roof.",
    "fields": [
      "48 m2",
      "Double + twins",
      "4 guests",
      "Street"
    ],
    "tint": "#eee9db",
    "image": "assets/images/items/family-loft.png",
    "facts": [
      [
        "Size",
        "48 m2"
      ],
      [
        "Bed",
        "Double + twins"
      ],
      [
        "Sleeps",
        "4 guests"
      ],
      [
        "Outlook",
        "Street"
      ]
    ],
    "sections": [
      {
        "title": "Room story",
        "body": "The largest front room holds a mezzanine added during the careful restoration of the roof."
      },
      {
        "title": "Comfort and house notes",
        "body": "Family Loft measures 48 m2 with a double + twins and room for 4 guests. Linen, towels, and locally made bath products are provided for every stay."
      },
      {
        "title": "Morning and arrival",
        "body": "Outlook: street. Check-in opens at 15:00, breakfast is served in the courtyard from 07:30, and the front desk keeps a paper map of the quarter."
      }
    ],
    "searchText": "family loft street a two-level loft with space for a small family or two friends. the family loft offers a double bed, a mezzanine twin room, and a generous dining table. double bed, mezzanine twins, desk the largest front room holds a mezzanine added during the careful restoration of the roof. sleeps four per night 48 m2 double + twins 4 guests street",
    "model": {
      "kind": "pool",
      "color": "#6f9aa0"
    }
  }
];
})(window.CasaLumenApp = window.CasaLumenApp || {});

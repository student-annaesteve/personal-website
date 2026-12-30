/*
  Your content lives here. Each project becomes a summit in the range.
  The route climbs in this order: the first project is the lowest peak and
  the last one is the main summit. "About me" opens from the round button
  in the top-right corner.

  images: [{ src: "images/my-poster.jpg", alt: "Short description" }, ...]
          Leave the list empty to show placeholder frames.
  link:   a URL for the full project (Behance, PDF, website…) or "".
  color:  the tint of the placeholder frames (keep to the site's moss / tan / bone palette).

  Optional case-study fields (see "Mar i Muntanya"): headline, subtitle, goal, hero, levels.
  A project with `layout` (see "Smart irrigation") is drawn by its own renderer in layouts/.
  Each level can set its own title, labels, stats, rules and media ({ src } image, { video, poster },
  or { placeholder: "…" } to reserve a photo slot).
  When `levels` is present the panel opens wider and leads with the product mockups.
*/
window.PROJECTS = [
  {
    // Research project (batxillerat "treball de recerca"). It has its own look, drawn by
    // layouts/irrigation.js and layouts/irrigation.css: the report's white paper, sketch and diamond tiles.
    title: "Smart irrigation", // short name for the map and the route list
    origin: "Batxillerat research project (treball de recerca) in the Cerdanya, 2021.", // where the project comes from: a soft line above the tags
    layout: "irrigation",
    introTitle: "Water only when the plant needs it", // title line above the introduction
    year: "2021",
    tags: ["Research", "IoT", "Arduino prototype"],
    color: "#3e917e",
    // Header collage. On scroll, each chapter keeps one of its pieces in colour and moves it into place.
    banner: { src: "images/smart-irrigation/banner.webp", alt: "Smart irrigation collage: diamond tiles, NodeMCU, sensors, the working prototype, plants and the sprinkler sketch" },
    sketch: { src: "images/smart-irrigation/sketch.png", alt: "Pencil sketch of a sprinkler with arrows to a soil humidity sensor, a temperature sensor and a light sensor" },
    goal: "Find the factors that make irrigation more efficient. Starting from the curiosity of how the irrigation systems of the Cerdanya work, the project explains why plants need water, studies how the region waters today, and builds a smart irrigation prototype that decides from sensor data when to water.",
    // Component photos set inside some of the cover's diamonds (transparent PNGs).
    tiles: ["images/smart-irrigation/tile-nodemcu.png", "images/smart-irrigation/tile-temperature.png", "images/smart-irrigation/tile-water-sensor.png", "images/smart-irrigation/tile-temperature-diagram.png"],
    theory: {
      text: "Plants need water because of evapotranspiration: water evaporates from the soil and transpires from the leaves. Sun, temperature, humidity and wind change how much. Localised irrigation wastes the least, and IoT sensors make precision agriculture possible.",
      main: { src: "images/smart-irrigation/evapotranspiracio.png", alt: "Diagram of evapotranspiration: evaporation from the soil and transpiration from the leaves", caption: "Evapotranspiration: soil evaporation + leaf transpiration" },
      factors: [
        { src: "images/smart-irrigation/et-radiacio.png", alt: "Solar radiation raises evapotranspiration" },
        { src: "images/smart-irrigation/et-temperatura.png", alt: "Air temperature raises evapotranspiration" },
        { src: "images/smart-irrigation/et-humitat.png", alt: "Air humidity lowers evapotranspiration" },
        { src: "images/smart-irrigation/et-vent.png", alt: "Wind raises evapotranspiration" },
      ],
      factorsCaption: "Factors that affect evapotranspiration: sun, temperature, humidity and wind",
    },
    study: {
      text: "I surveyed 100 people in the Cerdanya and interviewed 5 professionals. Most water on a timer and very few use sensors, but almost everyone thinks irrigation will change.",
      numbers: [["49%", "water on a timer"], ["2%", "use sensors"], ["95%", "expect irrigation to change"]],
    },
    prototype: {
      text: "A NodeMCU (ESP8266) reads soil humidity and temperature, shows them on an LCD and sends them to ThingSpeak. A servomotor opens the water, in automatic or manual mode, controlled from Telegram.",
      working: { src: "images/smart-irrigation/working.png", alt: "The prototype working: phone with the Telegram bot in automatic mode, sensors, NodeMCU, servomotor and LCD reading No cal regar", caption: "Automatic mode: «No cal regar»" },
      diagram: { src: "images/smart-irrigation/logica.png", alt: "System diagram: sensors to NodeMCU, servomotor to the plant, data to ThingSpeak, control from Telegram", caption: "How the system works" },
      row: [
        { src: "images/smart-irrigation/components.png", alt: "Labelled components: temperature sensor, humidity sensor, NodeMCU, LCD I2C screen, servomotor", caption: "Components" },
        { src: "images/smart-irrigation/final.png", alt: "Final assembly in its 3D-printed case, LCD reading Sistema iniciat", caption: "Final build in a 3D-printed case" },
      ],
    },
    conclusion: "Irrigation in the Cerdanya can be much more efficient: water at the right moment, use localised systems and let sensors decide. The prototype shows that a cheap, reliable device can already do it.",
    // Photos toned to warm black and white; cropped square on the page.
    awards: [
      { src: "images/smart-irrigation/award-1.jpg", alt: "Receiving the V Premi BDP Software trophy", name: "V Premi BDP Software · 2022" },
      { src: "images/smart-irrigation/award-2.jpg", alt: "Group photo at the UPC award ceremony", name: "23è Premi UPC · Batxillerat 2022" },
      { src: "images/smart-irrigation/award-3.jpg", alt: "Award ceremony in Puigcerdà", name: "Premi Sebastià Bosom · Vila de Puigcerdà 2022" },
      { src: "images/smart-irrigation/award-4.jpg", alt: "Holding the award diploma", name: "Stockholm Junior Water Prize · Spain" },
      { src: "images/smart-irrigation/award-5.jpg", alt: "Group photo of the prize winners on stage at the award ceremony", name: "Premis Jordi Pujiula · PEHOC, Olot 2022" },
    ],
    link: "https://docs.google.com/document/d/1NoI76e8yccoWwmlpAoMLF0dlqhZdLjtPvQypX51v77Q/edit",
    linkLabel: "Read the full report (PDF)",
    linkNote: "Memòria del treball de recerca · 2021",
    images: [],
  },
  {
    // Python project (UPC). Its own look (layouts/cinebus.js + .css): a cinema ticket and a bus map.
    title: "CineBus", // short name for the map and the route list
    origin: "Python project at the UPC, made with Cristina Teixidó, 2023.", // where the project comes from: a soft line above the tags
    banner: { src: "images/cinebus/banner.webp", alt: "CineBus collage: a network of Barcelona bus stops, a real TMB bus driving along a red route through it to a cinema pin, a clapperboard, a ticket and a row of red velvet cinema seats" },
    // The page shows the banner without the bus; the bus then travels from its place in the banner to beside the problem
    bannerPlain: "images/cinebus/banner-plain.webp",
    bus: { src: "images/cinebus/bus.webp", alt: "A red and white articulated TMB bus" },
    flight: { piece: ".cb-bus-piece", at: [-40 / 2400, 330 / 1200, 700 / 2400], tilt: 6 }, // where the bus sits in billboard/cinebus.html
    layout: "cinebus",
    headline: "From the billboard to your seat",
    subtitle: "CineBus · find a film in Barcelona and the fastest way to get there by bus and on foot",
    year: "2023",
    credit: "with Cristina Teixidó",
    tags: ["Python", "Graphs", "Web scraping"],
    color: "#c8102e",
    problem: "Barcelona has dozens of cinemas and hundreds of screenings a day. Choosing a film is a search through today's listings; working out which cinema you can reach first, and how, is a shortest-path problem across the city's streets and bus lines.",
    goal: "So the goal was one tool that does both: pick a film, model Barcelona as a graph whose nodes are bus stops and street crossings, and find the quickest route to the next screening, walking and taking buses.",
    steps: [
      ["Billboard", "Scrapes today's Barcelona listings from Sensacine. Each screening's film, cinema and time are read from the JSON embedded in the page and stored as Film, Cinema and Projection objects.", "BeautifulSoup"],
      ["Bus graph", "Builds a graph from the AMB open data: every stop is a node and consecutive stops on a line are joined by an edge. A stop served by several lines is one node, which is where you change bus.", "NetworkX"],
      ["City graph", "Adds Barcelona's street network from OpenStreetMap, with crossings as nodes and street segments as edges. Each bus stop is linked to its nearest crossing, so one graph covers walking and buses.", "OSMnx"],
      ["Shortest path", "Weights every edge by travel time, its length divided by the speed, and runs Dijkstra's algorithm from where you are to the cinema. The route is drawn over the map of the city.", "Dijkstra · staticmap"],
    ],
    facts: [["5 km/h", "walking"], ["20 km/h", "on the bus"], ["4", "Python modules"]],
    result: "A menu-driven demo that builds the billboard, searches it by title, draws the bus and city graphs over Barcelona, and plots the fastest path to the cinema. Because every edge is weighted by time, a metre on foot costs four times a metre by bus, so the search favours buses for longer stretches. Distances between stops come from the haversine formula on their coordinates, and the street graph is saved to disk with pickle, so OpenStreetMap is downloaded only once.",
    images: [],
    link: "https://github.com/annaesteve/CineBus",
    linkLabel: "View the code on GitHub →",
  },
  {
    // Team app project. Its own look (layouts/mysonar.js + .css): black, Sónar yellow and hazard stripes, like the deck.
    title: "MySónar", // short name for the map and the route list
    origin: "Team project for a university course: a mobile app designed for the Sónar Festival in Barcelona.", // where the project comes from: a soft line above the tags
    banner: { src: "images/mysonar/banner.webp", alt: "MySónar collage: festival timetable slots, the app screens, the Barcelona skyline and the taste space" },
    // The page shows the banner without the taste space; the taste space then travels from the banner to beside the problem
    bannerPlain: "images/mysonar/banner-plain.webp",
    taste: { src: "images/mysonar/taste-space.webp", alt: "The taste space: artists as dots, the ones you like picked out in yellow and joined" },
    flight: { piece: ".ms-taste", at: [1420 / 2400, 140 / 1200, 660 / 2400], tilt: -5 }, // where the taste space sits in billboard/mysonar.html
    layout: "mysonar",
    headline: "Your Sónar, planned for you",
    subtitle: "MySónar · a mobile app that builds a personal Sónar Festival schedule from your taste",
    year: "2024",
    tags: ["Mobile app", "Recommender", "UX / UI"],
    color: "#f2b40c",
    problems: [
      ["Overwhelming", "Hundreds of concerts, talks and activities over three days and nights.", "day"],
      ["Unknown artists", "Most names in the line-up mean nothing to you yet.", "night"],
      ["FOMO", "The fear of missing the show you would have loved.", "day"],
    ],
    goal: "So the main goal of this project is to help each visitor find their own Sónar: discover artists they don't know yet and leave with a schedule that fits them.",
    flow: [
      { src: "images/mysonar/days.jpg", label: "Days", alt: "When will you attend? Choose the days and nights" },
      { src: "images/mysonar/styles.jpg", label: "Styles", alt: "What defines you best? Pick music styles" },
      { src: "images/mysonar/activities.jpg", label: "Must-sees", alt: "Search and select the essential activities" },
      { src: "images/mysonar/swipe.jpg", label: "Swipes", alt: "Swipe through artist videos" },
      { src: "images/mysonar/profile.jpg", label: "Profile", alt: "Your profile: 74% drone, 86% merengue, 98% sonic fiction" },
      { src: "images/mysonar/results.jpg", label: "Schedule", alt: "Your personal schedule of results" },
    ],
    solution: "Answer a few questions, swipe through 8 short artist videos and get a schedule made for you.",
    steps: [
      ["Tags", "An LLM (Gemini) reads each artist's text, images and music and gives them tags."],
      ["Embedding space", "Every artist becomes a point in the space of tags, so similar artists sit close together."],
      ["8 swipes", "The swipe artists are chosen to cover the whole space with as few swipes as possible."],
      ["Schedule", "The closer an activity is to your taste, the higher its priority in your timetable."],
    ],
    results: {
      stats: [["70", "people tested it"], ["8", "swipes to know you"], ["65%", "would follow most of the route"]],
      models: [["LLaMA mini", 85], ["OpenAI", 62]],
    },
    images: [],
    link: "https://github.com/adriablancafort/mysonar-app",
    linkLabel: "View the code on GitHub →",
  },
  {
    // A case study: when `levels` is present the panel opens wide and shows the product first.
    title: "Trusting autonomy", // short name for the map and the route list (the simulator itself is called Mar i Muntanya)
    origin: "SEAT–UPC Design Thinking challenge, made with Aleix Albaiges, 2026.", // where the project comes from: a soft line above the tags
    banner: { src: "images/mar-i-muntanya/banner.webp", alt: "Trusting autonomy collage: a winding road from L3 roadworks to the L4 city with an ambulance and the L5 restaurant and viewpoint, with the simulator on a laptop" },
    // The page shows the banner without the laptop; the simulator's laptop then travels from the banner to its place under the intro
    bannerPlain: "images/mar-i-muntanya/banner-plain.webp",
    flight: { piece: ".mock-hero .device--laptop", at: [-50 / 2400, 839 / 1200, 560 / 2400], tilt: 4 }, // where the laptop sits in billboard/mar-i-muntanya.html
    theme: "cupra", // copper orange accents, as in the presentation (styles.css)
    headline: "Designing trust in a car that drives itself", // the project's goal, shown as the panel title
    year: "2026",
    tags: ["UX / UI", "Automotive HMI", "Prototype"],
    color: "#111111",
    // Hero: the simulator's start screen on a laptop.
    hero: [
      { src: "images/mar-i-muntanya/selector-hero.jpg", alt: "Simulator start screen: Mar i Muntanya, choose the level L3, L4 or L5", device: "laptop" },
    ],
    goal: "The SEAT–UPC Design Thinking challenge asked us to reimagine the inside of a car for autonomous mobility, without losing what makes it special to drive. We focused on how the car talks to the people inside, so that every change between the car and the driver feels clear, calm and still under their control.",
    description: "A web simulator to live autonomous driving, levels L3 to L5, from the driver's seat.",
    // Each level shows its video in a device. Until the video file exists, the poster image is shown.
    levels: [
      {
        code: "L3",
        challenge: "The car drives itself until a roadworks zone, then hands control back. How do you make that handover without the driver feeling unsafe?",
        solution: "A fast, intuitive handover: a clear visual hierarchy, alerts that build up step by step, and only the essentials on screen.",
        media: { video: "videos/mar-i-muntanya/l3.mp4", poster: "images/mar-i-muntanya/l3-poster.jpg", device: "tablet", alt: "L3 simulation: the car hands control back before a roadworks zone" },
      },
      {
        code: "L4",
        challenge: "In the city the car handles everything, even giving way to an ambulance. How do you build trust without flooding the driver with information?",
        solution: "Show less, at the right moment: only the information that matters in each situation, plus extra comfort, like offering the wheel on a winding road.",
        media: { video: "videos/mar-i-muntanya/l4.mp4", poster: "images/mar-i-muntanya/l4-poster.jpg", device: "tablet", alt: "L4 simulation from the driver's seat: giving way to an ambulance" },
      },
      {
        code: "L5",
        challenge: "Nobody drives any more. How do you keep the sense of control, and the joy of the car, without driving?",
        solution: "A multifunctional, immersive space: you plan the whole trip on one screen and change it on the way, adding a stop for lunch or a detour.",
        media: { video: "videos/mar-i-muntanya/l5.mp4", poster: "images/mar-i-muntanya/l5-poster.jpg", device: "tablet", alt: "L5 simulation: defining the journey and changing the route on the way" },
        screen: {
          title: "The central screen",
          text: "The wheel and the cluster disappear: one central screen becomes the link between you, the car and the road. You set the destination and stops, tune how the car drives, see why it decides what it does, and shape the cabin.",
          frames: [
            { src: "images/mar-i-muntanya/l5-screen-trip.jpg", caption: "Define the trip" },
            { src: "images/mar-i-muntanya/l5-screen-route.jpg", caption: "Route and driving preferences" },
            { src: "images/mar-i-muntanya/l5-screen-cabin.jpg", caption: "Cabin configuration" },
          ],
          link: "https://pantallal5.vercel.app/",
          linkLabel: "Try the L5 screen →",
        },
      },
    ],
    images: [],
    link: "https://seat-catedra.vercel.app/",
    linkLabel: "Open the simulator →",
    extraLinks: [{ label: "Read the report (PDF) →", url: "docs/mar-i-muntanya-memoria.pdf" }],
    awards: [
      { src: "images/mar-i-muntanya/award-second-prize.jpg", caption: "Second prize · SEAT–UPC challenge 2025–2026", alt: "The team and the jury in front of the projected challenge slide in the Aula de Graus, Telecos BCN" },
    ],
  },
  {
    // NASA Space Apps Challenge 2026, Toronto. Drawn by layouts/solmap.js with the same page parts as MySónar, in Mars rust.
    title: "SolMap", // short name for the map and the route list
    origin: "NASA Space Apps Challenge hackathon in Toronto, team Project Red Horizon, 2026.", // where the project comes from: a soft line above the tags
    banner: { src: "images/solmap/banner.webp", alt: "SolMap banner: a rocket and the Perseverance rover beside Mars, the app's data layers stacked over the terrain, the mission patch and the two landing sites, Jezero Crater and Gale Crater" },
    layout: "solmap",
    headline: "Planning a safe path across Mars",
    subtitle: "SolMap · a 3D map of Mars to plan the safest route for a rover or a crew",
    year: "2026",
    tags: ["Hackathon", "Planetary mapping", "3D web app"],
    color: "#80341f",
    goal: "During the hackathon, our team built a tool to help plan missions on the Martian surface: pick a landing area and find the safest route a rover or crew can travel, using real NASA data.",
    problems: [
      ["Rough terrain", "Steep slopes and craters can stop a rover or put a crew at risk."],
      ["Scattered data", "Elevation, imagery, minerals and rover tracks live in different NASA archives."],
      ["Where to go", "The most interesting places, old lake shores and sample sites, are not always the easy ones to reach."],
    ],
    solution: "SolMap is a 3D web map of Mars. Choose a landing area, Jezero or Gale crater, stack the data layers you need, and follow the safest route from the driver's seat of the rover.",
    landing: { src: "images/solmap/landing.jpg", alt: "SolMap start screen: Select the landing area, Jezero Crater or Gale Crater, next to the rocket" },
    steps: [
      ["Land", "Pick Jezero Crater (Perseverance) or Gale Crater (Curiosity), and the 3D terrain loads around it."],
      ["Stack the layers", "Turn on imagery, elevation, slope, minerals, samples and radiation, one on top of the other."],
      ["Plan the route", "Slope classes from the 20 m terrain model mark where it is safe to walk or drive; the route avoids the steep ground."],
      ["Ride along", "Ride on the rover along its route, with the elevation profile, the radio line of sight to base and the minerals nearby."],
    ],
    layers: [
      ["CTX imagery", "MRO Context Camera mosaic, ~5 m/px close up"],
      ["Elevation & slope", "20 m terrain model, slope in walking classes"],
      ["Minerals", "CRISM spectrometer: carbonates, clays, silica, olivine"],
      ["Samples", "28 sealed Perseverance samples and the 10-tube depot"],
      ["Radiation", "Curiosity RAD readings at 1,317 rover stops"],
    ],
    results: {
      stats: [["2", "craters to land in"], ["5", "NASA data layers stacked"], ["1", "live web app"]],
    },
    images: [],
    link: "https://solmap-nu.vercel.app/",
    linkLabel: "Open SolMap",
    awards: [
      { src: "images/solmap/award-best-performance.jpg", caption: "Best Performance Overall winning Nrth 2027 Startup Pass (18 of 117 teams)", alt: "The six members of the SolMap team in front of the NASA Space Apps Toronto backdrop" },
    ],
  },
];

window.ABOUT = {
  name: "Anna Esteve Gallifa",
  tagline: "",
  bio: [
    "I'm a Data Science and Engineering Physics student at the UPC.",
    "I love sport: running, playing tennis and volleyball, and hiking up a mountain whenever I can. I also enjoy playing the piano.",
  ],
  photo: "images/me.jpg",
  email: "annaesteve193@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/student-annaesteve" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
  ],
};

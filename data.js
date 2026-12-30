// All coordinates are percentages of the image (x across, y down).
window.SITE = {
  ext: {
    day: 'img/hf_20261222_114837_e4b36b01-a39e-4e97-ae86-e4964e39bd33.jpg', dusk: 'img/hf_20261222_115003_fd3d6333-2007-4c97-9274-26e26a0aa20c.jpg',
    // Floor outlines on the exterior render, bottom up: the sidewalk line, then the top of each band in `levels`.
    // l and r are the x of the facade's left and right edge; yl and yr the height there (the facade is in perspective).
    lines: [
      { l: 22.1, r: 72.1, yl: 89.1, yr: 91.0 },
      { l: 22.1, r: 72.1, yl: 79.6, yr: 77.8 },
      { l: 22.1, r: 72.1, yl: 71.4, yr: 67.4 },
      { l: 22.1, r: 72.1, yl: 63.6, yr: 56.9 },
      { l: 22.1, r: 72.1, yl: 55.6, yr: 46.4 },
      { l: 22.1, r: 72.1, yl: 47.7, yr: 35.6 },
      { l: 22.1, r: 72.1, yl: 39.7, yr: 25.0 },
      { l: 22.1, r: 72.1, yl: 31.1, yr: 14.5 },
      { l: 22.1, r: 72.1, yl: 26.6, yr: 3.3 },
    ],
    // The level each band shows, bottom up: lobby, six floors of homes, penthouse.
    levels: [1, 2, 3, 4, 5, 6, 7, 8],
    // The terracotta bay windows on each residential floor (x range on the image) and the Residence A room behind them.
    bays: [
      { x0: 22.1, x1: 28.0, room: 'primary', label: 'Bedroom bay window' },
      { x0: 60.1, x1: 72.1, room: 'living', label: 'Living room bay window' },
    ],
  },
  floors: [
    { n: 8, name: 'Penthouse level', units: ['PH'] },
    { n: 7, units: ['7A', '7B'] }, { n: 6, units: ['6A', '6B'] }, { n: 5, units: ['5A', '5B'] },
    { n: 4, units: ['4A', '4B'] }, { n: 3, units: ['3A', '3B'] }, { n: 2, units: ['2A', '2B'] },
    { n: 1, name: 'Lobby and cafe', units: [] },
  ],
  plans: {
    A: { title: 'Residence A', beds: '3 bedrooms', baths: '2 baths', area: '1,400', facing: 'Faces Lombard Street, two bay windows',
      levels: 'Levels 2 to 7', day: 'img/hf_20261218_142322_ab9631a1-1674-4651-8905-d0b2feb8136f.jpg', night: 'img/hf_20261218_142727_00b00ea2-0c6d-435b-9ca7-24fd69bb78f4.jpg',
      rooms: [
        { id: 'living', name: 'Living room', x: 30, y: 70, img: 'img/hf_20261218_142429_8cf466c5-4232-4f5b-b448-09ef2675d242.jpg', note: 'Sits inside the angled bay window, looking down Lombard Street toward the bay.' },
        { id: 'kitchen', name: 'Kitchen and dining', x: 52, y: 62, img: 'img/hf_20261218_142225_31159f74-b4dd-419c-949b-e195a9d9d3a4.jpg', note: 'White oak cabinetry, a honed limestone island and terracotta tile.' },
        { id: 'primary', name: 'Primary bedroom', x: 78, y: 55, img: 'img/hf_20261218_142457_7a358c48-f11d-4fab-8af0-32a551bbbbab.jpg', note: 'Its own bay window with a reading chair, plus a walk-in closet.' },
        { id: 'bath', name: 'Primary bath', x: 82, y: 32, img: 'img/hf_20261218_142509_24e7db0a-c528-4390-bc25-8e195b15bc95.jpg', note: 'Freestanding stone tub, double oak vanity and a walk-in shower.' },
        { id: 'office', name: 'Bedroom 2 or office', x: 35, y: 30, img: 'img/hf_20261218_142548_83bf3641-02b3-4c5f-8c36-6fa5e5bc1b83.jpg', note: 'A tall window with a Juliet rail, built-in shelving and room for a desk.' },
      ] },
    B: { title: 'Residence B', beds: '2 bedrooms', baths: '2 baths', area: '1,050', facing: 'Faces the quiet rear courtyard',
      levels: 'Levels 2 to 7', day: 'img/hf_20261218_142407_5a5af3a5-18e7-4731-9a1e-1759fc974b71.jpg', night: 'img/hf_20261218_142810_c14f7fba-c6d8-49cf-a9cf-13416fa42d16.jpg',
      rooms: [
        { id: 'living', name: 'Living and dining', x: 40, y: 65, img: 'img/hf_20261218_142854_e24f1029-b9d1-4ffd-b25e-59964872acee.jpg', note: 'A wall of tall windows onto the planted courtyard.' },
        { id: 'kitchen', name: 'Kitchen', x: 60, y: 45, img: 'img/hf_20261218_142225_31159f74-b4dd-419c-949b-e195a9d9d3a4.jpg', note: 'Galley kitchen in the same oak and stone palette as Residence A.' },
        { id: 'office', name: 'Bedroom 2 or office', x: 25, y: 35, img: 'img/hf_20261218_142548_83bf3641-02b3-4c5f-8c36-6fa5e5bc1b83.jpg', note: 'Set up here as a home office with a daybed for guests.' },
      ] },
    PH: { title: 'The Penthouse', beds: '3 bedrooms and den', baths: '3 baths', area: '2,300', terrace: '900', facing: 'Whole top floor with a private roof terrace',
      levels: 'Level 8', day: 'img/hf_20261218_142226_02bb8549-3216-44fe-b8ba-9e23c50eb69b.jpg', night: 'img/hf_20261218_142812_60f3d69a-918d-4e59-9436-0f3fc647b2a3.jpg',
      rooms: [
        { id: 'great', name: 'Great room', x: 35, y: 55, img: 'img/hf_20261218_142640_e9efbfd3-45a4-4235-8813-ceb903835186.jpg', note: 'Fireplace wall, long dining table and sliding glass doors to the terrace.' },
        { id: 'kitchen', name: "Chef's kitchen", x: 45, y: 35, img: 'img/hf_20261218_142225_31159f74-b4dd-419c-949b-e195a9d9d3a4.jpg', note: 'Limestone island and a bronze range hood.' },
        { id: 'suite', name: 'Primary suite', x: 18, y: 35, img: 'img/hf_20261218_142856_780296c6-7d93-431f-8bc1-6f6731ca0fce.jpg', note: 'Sitting area and glass doors to its own planted terrace.' },
        { id: 'bath', name: 'Spa bath', x: 15, y: 60, img: 'img/hf_20261218_142509_24e7db0a-c528-4390-bc25-8e195b15bc95.jpg', note: 'Soaking tub, double vanity and walk-in shower.' },
        { id: 'terrace', name: 'Roof terrace', x: 78, y: 50, img: 'img/hf_20261218_142555_b11551a2-190a-4a20-a15e-4aa2a08757a9.jpg', note: 'About 900 sq ft with an outdoor kitchen, fire table and dining pergola.' },
      ] },
  },
  lobby: 'img/hf_20261218_142633_99da3823-db89-4a07-ab03-97bdc6dbfac2.jpg',
};

// Walk-around tour, one block per home type.
// links: for each room, the doorways you can walk through: [room it leads to, x %, y %] on that room's render.
//   x of 5 or less, or 95 or more, puts the marker at the image edge as an arrow (the door is outside the picture).
//   'lobby' is the arrival; its link leads up into the home.
// dir: the way each room's render faces on the cutaway image, in degrees (0 = up, 90 = right), for the mini plan's view cone.
// hfov: how many degrees a render covers side to side (about 100 for 16:9; set 180 for 21:9 wide renders).
// A room may also have imgs: { low, mid, high } with window views for levels 2-3, 4-5 and 6-7; until then every level uses img.
// Doorway positions can be dragged with "Adjust hotspots" and copied back here.
window.SITE.plans.A.tour = {
  start: 'living', hfov: 100,
  dir: { living: 225, kitchen: 135, primary: 160, bath: 45, office: 330 },
  links: {
    lobby: [['living', 94, 50]],
    living: [['kitchen', 3, 48], ['primary', 97, 36], ['office', 97, 50]],
    kitchen: [['living', 11, 42]],
    primary: [['living', 3, 48], ['bath', 97, 44]],
    bath: [['primary', 93, 45]],
    office: [['living', 97, 46]],
  },
};
window.SITE.plans.B.tour = {
  start: 'living', hfov: 100,
  dir: { living: 0, kitchen: 330, office: 30 },
  links: {
    lobby: [['living', 94, 50]],
    living: [['kitchen', 19, 40], ['office', 97, 46]],
    kitchen: [['living', 11, 42]],
    office: [['living', 97, 46]],
  },
};
window.SITE.plans.PH.tour = {
  start: 'great', hfov: 100,
  dir: { great: 90, kitchen: 90, suite: 290, bath: 250, terrace: 300 },
  links: {
    lobby: [['great', 94, 50]],
    great: [['terrace', 76, 42], ['kitchen', 3, 48], ['suite', 97, 48]],
    kitchen: [['great', 11, 42]],
    suite: [['bath', 30, 38], ['great', 3, 48]],
    bath: [['suite', 93, 45]],
    terrace: [['great', 3, 48]],
  },
};

window.SITE.names = {
  2: ['The Alhambra', 'Among the treetops, closest to the street life of Lombard.'],
  3: ['The Mallorca', 'Above the canopy, with morning light through both bays.'],
  4: ['The Avila', 'Mid-building calm, rooftop views opening to the north.'],
  5: ['The Cervantes', 'High enough to look over the neighbouring cornices.'],
  6: ['The Toledo', 'Long views across the Marina toward the water.'],
  7: ['The Prado', 'The top residential level below the penthouse.'],
  8: ['The Marina Penthouse', 'A whole floor with a private roof terrace.'],
};
window.SITE.floorImg = { 2: 'room-office', 3: 'room-primary', 4: 'room-living', 5: 'room-kitchen', 6: 'room-bath', 7: 'room-b-living', 8: 'room-terrace' };
window.SITE.hood = [
  ['Chestnut Street', 'Cafés, bakeries, gyms and everyday errands', 'The Marina’s main street for coffee, dinner and the small shops you use every week.'],
  ['Marina Green and the waterfront', 'Open lawns, the harbor and the bay trail', 'Wide open space on the water for a run, a kite or a long walk along the bay.'],
  ['Palace of Fine Arts', 'A landmark lagoon and colonnade', 'One of the city’s best-known landmarks, with a lagoon walk at its foot.'],
  ['Crissy Field and the Presidio', 'Beach, trails and the national park', 'Restored shoreline and miles of trails at the edge of the neighborhood.'],
  ['Union Street', 'Boutiques, galleries and restaurants', 'A walkable shopping street of Victorian storefronts just up the hill.'],
];
window.SITE.img = {
 "ext-day": "img/hf_20261222_114837_e4b36b01-a39e-4e97-ae86-e4964e39bd33.jpg",
 "ext-dusk": "img/hf_20261222_115003_fd3d6333-2007-4c97-9274-26e26a0aa20c.jpg",
 "plan-a-day": "img/hf_20261218_142322_ab9631a1-1674-4651-8905-d0b2feb8136f.jpg",
 "plan-a-night": "img/hf_20261218_142727_00b00ea2-0c6d-435b-9ca7-24fd69bb78f4.jpg",
 "plan-b-day": "img/hf_20261218_142407_5a5af3a5-18e7-4731-9a1e-1759fc974b71.jpg",
 "plan-b-night": "img/hf_20261218_142810_c14f7fba-c6d8-49cf-a9cf-13416fa42d16.jpg",
 "plan-ph-day": "img/hf_20261218_142226_02bb8549-3216-44fe-b8ba-9e23c50eb69b.jpg",
 "plan-ph-night": "img/hf_20261218_142812_60f3d69a-918d-4e59-9436-0f3fc647b2a3.jpg",
 "room-living": "img/hf_20261218_142429_8cf466c5-4232-4f5b-b448-09ef2675d242.jpg",
 "room-kitchen": "img/hf_20261218_142225_31159f74-b4dd-419c-949b-e195a9d9d3a4.jpg",
 "room-primary": "img/hf_20261218_142457_7a358c48-f11d-4fab-8af0-32a551bbbbab.jpg",
 "room-bath": "img/hf_20261218_142509_24e7db0a-c528-4390-bc25-8e195b15bc95.jpg",
 "room-office": "img/hf_20261218_142548_83bf3641-02b3-4c5f-8c36-6fa5e5bc1b83.jpg",
 "room-terrace": "img/hf_20261218_142555_b11551a2-190a-4a20-a15e-4aa2a08757a9.jpg",
 "room-lobby": "img/hf_20261218_142633_99da3823-db89-4a07-ab03-97bdc6dbfac2.jpg",
 "room-ph-great": "img/hf_20261218_142640_e9efbfd3-45a4-4235-8813-ceb903835186.jpg",
 "room-b-living": "img/hf_20261218_142854_e24f1029-b9d1-4ffd-b25e-59964872acee.jpg",
 "room-ph-suite": "img/hf_20261218_142856_780296c6-7d93-431f-8bc1-6f6731ca0fce.jpg"
};

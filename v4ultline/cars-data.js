/* Vaultline listings: one record per car that is being funded.
   Shared by the main page (cards) and car.html (the full listing).
   Dealers, VINs, people and documents are demo examples, not real records. */
window.VL_LISTINGS = (function () {
  var D = 864e5;
  function day(n) { var d = new Date(2026, 11, 9); d.setDate(d.getDate() + n); return d.getTime(); }
  return {
    '911': {
      title: 'Porsche 911 Carrera', trim: '992 · Carrera Coupé', year: 2021, km: 28400, owners: 1, body: 'Coupé',
      color: 'Gentian blue metallic', interior: 'Black leather, 18-way sport seats',
      engine: '3.0 twin-turbo flat-six', power: '385 hp · 450 Nm', gearbox: '8-speed PDK', drive: 'Rear-wheel drive',
      accel: '4.2 s 0–100 km/h', fuel: 'Petrol · 9.8 l/100 km', vin: 'WP0ZZZ99ZMS1•••••',
      dealer: { name: 'Northgate Motors', city: 'Riga, Latvia', since: 2009, deals: 41, note: 'Official service history kept at the dealer' },
      car: 84200, raised: 66600, people: 214, listed: day(-19), deadline: day(12),
      score: 96, tyres: '7.1 / 6.8 mm', paint: '98–126 µm, original paint on all panels',
      service: [['Mar 2026', '27,900 km', 'Annual service, brake fluid', 'Northgate Motors'], ['Feb 2025', '19,300 km', 'Annual service, cabin filter', 'Northgate Motors'], ['Jan 2024', '11,600 km', 'First service', 'Porsche Zentrum (dealer network)']],
      notes: ['Small stone chip on the front bumper, recorded in the report', 'Both keys and the original service book present']
    },
    'rs6': {
      title: 'Audi RS 6 Avant', trim: 'C8 · Performance', year: 2022, km: 31900, owners: 1, body: 'Estate',
      color: 'Glacier white metallic', interior: 'Black Valcona leather, honeycomb stitch',
      engine: '4.0 twin-turbo V8', power: '630 hp · 850 Nm', gearbox: '8-speed tiptronic', drive: 'quattro all-wheel drive',
      accel: '3.4 s 0–100 km/h', fuel: 'Petrol · 12.1 l/100 km', vin: 'WUAZZZF23NN9•••••',
      dealer: { name: 'Altmann Sportwagen', city: 'Munich, Germany', since: 1998, deals: 17, note: 'Car sold with a 12-month dealer warranty' },
      car: 112700, raised: 62400, people: 166, listed: day(-11), deadline: day(19),
      score: 93, tyres: '5.9 / 5.4 mm', paint: '104–141 µm, rear bumper repainted (parking scuff)',
      service: [['Jul 2026', '30,800 km', 'Service, front pads and discs', 'Altmann Sportwagen'], ['Jun 2025', '20,100 km', 'Annual service', 'Audi dealer'], ['Jun 2024', '9,800 km', 'First service', 'Audi dealer']],
      notes: ['Rear bumper repainted in 2025, documented', 'Ceramic coating applied at 30,000 km']
    },
    'supra': {
      title: 'Toyota GR Supra', trim: 'A90 · 3.0 Premium', year: 2023, km: 12300, owners: 1, body: 'Coupé',
      color: 'Renaissance red', interior: 'Black Alcantara and leather',
      engine: '3.0 turbo inline-six', power: '387 hp · 500 Nm', gearbox: '6-speed manual', drive: 'Rear-wheel drive',
      accel: '4.4 s 0–100 km/h', fuel: 'Petrol · 8.9 l/100 km', vin: 'WZ1DB0C04PW0•••••',
      dealer: { name: 'Harbor Point Auto', city: 'Rotterdam, Netherlands', since: 2014, deals: 23, note: 'Car imported from the original Dutch owner' },
      car: 53600, raised: 52780, people: 133, listed: day(-24), deadline: day(6),
      score: 98, tyres: '7.4 / 7.2 mm', paint: '101–118 µm, original paint',
      service: [['Apr 2026', '11,900 km', 'Annual service', 'Toyota dealer'], ['Apr 2025', '6,200 km', 'First service', 'Toyota dealer']],
      notes: ['Manual gearbox, clutch at 92% per the inspection', 'No accidents, no repaint']
    },
    'huracan': {
      title: 'Lamborghini Huracán EVO', trim: 'EVO · Coupé', year: 2021, km: 9800, owners: 2, body: 'Coupé',
      color: 'Grigio Lynx', interior: 'Nero Ade leather, Alcantara roof',
      engine: '5.2 naturally aspirated V10', power: '640 hp · 600 Nm', gearbox: '7-speed dual-clutch', drive: 'All-wheel drive',
      accel: '2.9 s 0–100 km/h', fuel: 'Petrol · 13.9 l/100 km', vin: 'ZHWEF4ZF4MLA•••••',
      dealer: { name: 'Castell Prestige', city: 'Milan, Italy', since: 2004, deals: 6, note: 'Second owner, full brand-dealer history' },
      car: 254300, raised: 108900, people: 388, listed: day(-7), deadline: day(38),
      score: 94, tyres: '4.8 / 4.1 mm (rear due within 4,000 km)', paint: 'PPF film on the front, original paint underneath',
      service: [['Sep 2026', '9,600 km', 'Annual service, fluids', 'Brand dealer, Milan'], ['Sep 2025', '7,100 km', 'Annual service', 'Brand dealer, Milan'], ['Oct 2023', '3,900 km', 'Service, new battery', 'Brand dealer, Monaco']],
      notes: ['Rear tyres priced into the reserve', 'Front lift system checked and working']
    },
    'gtr': {
      title: 'Nissan GT-R', trim: 'R35 · Premium Edition', year: 2022, km: 14600, owners: 1, body: 'Coupé',
      color: 'Gun metallic', interior: 'Black leather, Bose audio',
      engine: '3.8 twin-turbo V6', power: '570 hp · 637 Nm', gearbox: '6-speed dual-clutch', drive: 'All-wheel drive',
      accel: '2.9 s 0–100 km/h', fuel: 'Petrol · 11.8 l/100 km', vin: 'JN1GANR35U0•••••',
      dealer: { name: 'Northgate Motors', city: 'Riga, Latvia', since: 2009, deals: 41, note: 'Trade-in from a long-standing client' },
      car: 117500, raised: 78750, people: 190, listed: day(-15), deadline: day(15),
      score: 95, tyres: '6.2 / 5.9 mm', paint: '96–131 µm, original paint',
      service: [['May 2026', '13,800 km', 'Service, transmission fluid', 'Nissan dealer'], ['May 2025', '8,400 km', 'Annual service', 'Nissan dealer']],
      notes: ['Transmission fluid changed at 13,800 km', 'Track days: none recorded']
    },
    'm3': {
      title: 'BMW M3 Competition', trim: 'G80 · xDrive', year: 2022, km: 22100, owners: 1, body: 'Saloon',
      color: 'Isle of Man green', interior: 'Kyalami orange and black Merino leather',
      engine: '3.0 twin-turbo inline-six', power: '510 hp · 650 Nm', gearbox: '8-speed M Steptronic', drive: 'M xDrive all-wheel drive',
      accel: '3.5 s 0–100 km/h', fuel: 'Petrol · 10.2 l/100 km', vin: 'WBS43AY0X0FM•••••',
      dealer: { name: 'Altmann Sportwagen', city: 'Munich, Germany', since: 1998, deals: 17, note: 'Car sold with a 12-month dealer warranty' },
      car: 78800, raised: 15120, people: 37, listed: day(-3), deadline: day(27),
      score: 92, tyres: '5.1 / 4.6 mm', paint: '99–122 µm, original paint',
      service: [['Aug 2026', '21,700 km', 'Service, spark plugs', 'BMW dealer'], ['Aug 2025', '12,900 km', 'Annual service', 'BMW dealer']],
      notes: ['Carbon bucket seats', 'Minor kerb mark on the front-left wheel']
    },
    'civic': {
      title: 'Honda Civic Type R', trim: 'FL5 · 2.0 VTEC Turbo', year: 2023, km: 8900, owners: 1, body: 'Hatchback',
      color: 'Boost blue pearl', interior: 'Red and black suede bucket seats',
      engine: '2.0 turbo inline-four', power: '329 hp · 420 Nm', gearbox: '6-speed manual', drive: 'Front-wheel drive',
      accel: '5.4 s 0–100 km/h', fuel: 'Petrol · 8.4 l/100 km', vin: 'SHHFL5650PU0•••••',
      dealer: { name: 'Harbor Point Auto', city: 'Rotterdam, Netherlands', since: 2014, deals: 23, note: 'One owner, garage kept' },
      car: 47500, raised: 41000, people: 121, listed: day(-21), deadline: day(9),
      score: 97, tyres: '6.9 / 6.6 mm', paint: '102–119 µm, original paint',
      service: [['Jun 2026', '8,400 km', 'Annual service', 'Honda dealer'], ['Jun 2025', '3,700 km', 'First service', 'Honda dealer']],
      notes: ['Original Michelin Pilot Sport 4S tyres', 'No modifications']
    },
    'gr86': {
      title: 'Toyota GR86', trim: 'ZN8 · 2.4 Premium', year: 2023, km: 15200, owners: 1, body: 'Coupé',
      color: 'Champagne gold', interior: 'Black leather and Ultrasuede',
      engine: '2.4 flat-four', power: '234 hp · 250 Nm', gearbox: '6-speed manual', drive: 'Rear-wheel drive',
      accel: '6.3 s 0–100 km/h', fuel: 'Petrol · 8.8 l/100 km', vin: 'JF1ZDA7A3P8•••••',
      dealer: { name: 'Northgate Motors', city: 'Riga, Latvia', since: 2009, deals: 41, note: 'Bought new at the dealer, serviced there since' },
      car: 33900, raised: 9800, people: 44, listed: day(-2), deadline: day(28),
      score: 95, tyres: '5.6 / 5.2 mm', paint: '97–124 µm, original paint',
      service: [['Mar 2026', '14,800 km', 'Annual service, oil and filters', 'Northgate Motors'], ['Mar 2025', '7,900 km', 'First service', 'Northgate Motors']],
      notes: ['Torsen limited-slip differential', 'Light swirl marks on the bonnet']
    },
    'mx5': {
      title: 'Mazda MX-5 RF', trim: 'ND2 · 2.0 Homura', year: 2022, km: 18700, owners: 1, body: 'Convertible',
      color: 'Soul red crystal', interior: 'Black leather, Recaro seats',
      engine: '2.0 inline-four', power: '184 hp · 205 Nm', gearbox: '6-speed manual', drive: 'Rear-wheel drive',
      accel: '6.8 s 0–100 km/h', fuel: 'Petrol · 6.9 l/100 km', vin: 'JMZNDAJ6600•••••',
      dealer: { name: 'Altmann Sportwagen', city: 'Munich, Germany', since: 1998, deals: 17, note: 'Retractable hard top checked, works smoothly' },
      car: 29800, raised: 22600, people: 102, listed: day(-13), deadline: day(17),
      score: 96, tyres: '6.1 / 5.8 mm', paint: '95–117 µm, original paint',
      service: [['Apr 2026', '18,100 km', 'Annual service', 'Mazda dealer'], ['Apr 2025', '11,200 km', 'Annual service', 'Mazda dealer'], ['Apr 2024', '4,300 km', 'First service', 'Mazda dealer']],
      notes: ['Brembo front brakes and BBS wheels', 'Roof seals replaced under warranty in 2024']
    },
    'nsx': {
      title: 'Honda NSX', trim: 'NC1 · Hybrid', year: 2020, km: 11400, owners: 2, body: 'Coupé',
      color: 'Indy yellow, purple satin wrap', interior: 'Ebony leather and Alcantara',
      engine: '3.5 twin-turbo V6 + 3 electric motors', power: '581 hp · 646 Nm', gearbox: '9-speed dual-clutch', drive: 'Sport Hybrid all-wheel drive',
      accel: '3.3 s 0–100 km/h', fuel: 'Hybrid · 10.6 l/100 km', vin: 'JHMNC1D6XLS0•••••',
      dealer: { name: 'Castell Prestige', city: 'Milan, Italy', since: 2004, deals: 6, note: 'Wrap can be removed, original paint underneath' },
      car: 158000, raised: 139400, people: 162, listed: day(-26), deadline: day(4),
      score: 94, tyres: '5.4 / 5.0 mm', paint: 'Satin wrap over original paint (2024)',
      service: [['Feb 2026', '11,000 km', 'Annual service, hybrid system check', 'Honda dealer, Milan'], ['Feb 2025', '8,300 km', 'Annual service', 'Honda dealer, Milan'], ['Mar 2023', '5,100 km', 'Service, 12 V battery', 'Honda dealer, Turin']],
      notes: ['High-voltage battery health 97%', 'Wrap applied by a certified studio, receipts included']
    },
    'sf90': {
      title: 'Ferrari SF90 Stradale', trim: 'Coupé · Assetto standard', year: 2022, km: 6100, owners: 1, body: 'Coupé', status: 'funded',
      color: 'Rosso Corsa', interior: 'Nero leather, carbon steering wheel',
      engine: '4.0 twin-turbo V8 + 3 electric motors', power: '1,000 hp · 800 Nm', gearbox: '8-speed dual-clutch', drive: 'All-wheel drive',
      accel: '2.5 s 0–100 km/h', fuel: 'Plug-in hybrid · 6.1 l/100 km', vin: 'ZFF95NLA0N0•••••',
      dealer: { name: 'Castell Prestige', city: 'Milan, Italy', since: 2004, deals: 6, note: 'Seven-year maintenance programme still active' },
      car: 438000, raised: 0, people: 611, listed: day(-41), deadline: day(-2),
      score: 98, tyres: '6.6 / 6.3 mm', paint: 'Full-body PPF, original paint underneath',
      service: [['Oct 2026', '6,000 km', 'Annual service (maintenance programme)', 'Brand dealer, Milan'], ['Oct 2025', '3,900 km', 'Annual service', 'Brand dealer, Milan']],
      notes: ['Pool filled on ' + new Date(day(-2)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', purchase in progress', 'Factory maintenance programme transfers to the owners']
    },
    '750s': {
      title: 'McLaren 750S', trim: 'Coupé · Performance', year: 2024, km: 2300, owners: 1, body: 'Coupé',
      color: 'Papaya spark', interior: 'Carbon black Alcantara',
      engine: '4.0 twin-turbo V8', power: '750 hp · 800 Nm', gearbox: '7-speed SSG', drive: 'Rear-wheel drive',
      accel: '2.8 s 0–100 km/h', fuel: 'Petrol · 12.2 l/100 km', vin: 'SBM14RCA4RW8•••••',
      dealer: { name: 'Altmann Sportwagen', city: 'Munich, Germany', since: 1998, deals: 17, note: 'Remaining factory warranty until 2027' },
      car: 318000, raised: 73100, people: 97, listed: day(-5), deadline: day(40),
      score: 99, tyres: '7.6 / 7.4 mm', paint: 'Front PPF, original paint',
      service: [['Nov 2026', '2,200 km', 'First service', 'Brand dealer, Munich']],
      notes: ['Nose lift and carbon interior pack', 'Factory warranty transfers to the owners']
    },
    'ford-gt': {
      title: 'Ford GT', trim: 'Second generation · Carbon Series', year: 2019, km: 4900, owners: 2, body: 'Coupé', status: 'vault',
      color: 'Liquid blue', interior: 'Ebony Alcantara, carbon seats',
      engine: '3.5 twin-turbo V6 EcoBoost', power: '656 hp · 746 Nm', gearbox: '7-speed dual-clutch', drive: 'Rear-wheel drive',
      accel: '3.0 s 0–100 km/h', fuel: 'Petrol · 14.0 l/100 km', vin: '2FAGP9CW7KH1•••••',
      dealer: { name: 'Harbor Point Auto', city: 'Rotterdam, Netherlands', since: 2014, deals: 23, note: 'Bought in September 2026, now in the vault' },
      car: 1040000, raised: 0, people: 1284, listed: day(-112), deadline: day(-81),
      score: 97, tyres: '6.8 / 6.5 mm', paint: 'Exposed carbon, original paint on the rest',
      service: [['Aug 2026', '4,800 km', 'Pre-sale service', 'Brand dealer, Cologne'], ['Jul 2024', '3,600 km', 'Annual service', 'Brand dealer, Cologne']],
      notes: ['Bought and stored in Bay C-02', 'Shares trade on the Market']
    }
  };
})();

/* The pool target is the car price plus the first-year costs, all shown on the listing. */
window.VL_COSTS = function (L) {
  var ins = Math.round(L.car * 0.019 / 10) * 10, store = 2400, check = 1200, fee = Math.round(L.car * 0.02 / 10) * 10;
  var reserve = Math.round(L.car * 0.01 / 10) * 10;
  var rows = [['Car price, agreed with the dealer', L.car], ['Inspection, transport and registration', check], ['Insurance, first year', ins], ['Storage in the vault, first year', store], ['Repair reserve', reserve], ['Vaultline fee (2%)', fee]];
  var total = rows.reduce(function (s, r) { return s + r[1]; }, 0);
  return { rows: rows, total: total };
};

/* Live state of one pool: listing data plus what this browser has added (demo). */
window.VL_POOL = function (id, st) {
  var L = window.VL_LISTINGS[id]; if (!L) return null;
  var price = window.VL_COSTS(L).total, f = ((st && st.funds) || {})[id] || {};
  var status = L.status || 'funding';
  var raised = status !== 'funding' ? price : Math.min(price, typeof f.raised === 'number' ? f.raised : L.raised);
  var people = typeof f.people === 'number' ? f.people : L.people;
  if (status === 'funding' && raised >= price) status = 'funded';
  var days = Math.max(0, Math.ceil((L.deadline - Date.now()) / 864e5));
  return { id: id, L: L, price: price, raised: raised, people: people, status: status, pct: raised / price * 100, days: days };
};

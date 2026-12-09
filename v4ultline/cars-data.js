/* Vaultline listings: one record per car that is being funded.
   Shared by the main page (cards) and car.html (the full listing).
   Dealers, VINs, people and documents are demo examples, not real records. */
window.VL_LISTINGS = (function () {
  var D = 864e5;
  function day(n) { var d = new Date(2026, 11, 9); d.setDate(d.getDate() + n); return d.getTime(); }
  return {
    '911': {
      title: 'Porsche 911 Carrera', trim: '992 · Carrera Coupé', year: 2021, km: 28400, owners: 1,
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
      title: 'Audi RS 6 Avant', trim: 'C8 · Performance', year: 2022, km: 31900, owners: 1,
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
      title: 'Toyota GR Supra', trim: 'A90 · 3.0 Premium', year: 2023, km: 12300, owners: 1,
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
      title: 'Lamborghini Huracán EVO', trim: 'EVO · Coupé', year: 2021, km: 9800, owners: 2,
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
      title: 'Nissan GT-R', trim: 'R35 · Premium Edition', year: 2022, km: 14600, owners: 1,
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
      title: 'BMW M3 Competition', trim: 'G80 · xDrive', year: 2022, km: 22100, owners: 1,
      color: 'Isle of Man green', interior: 'Kyalami orange and black Merino leather',
      engine: '3.0 twin-turbo inline-six', power: '510 hp · 650 Nm', gearbox: '8-speed M Steptronic', drive: 'M xDrive all-wheel drive',
      accel: '3.5 s 0–100 km/h', fuel: 'Petrol · 10.2 l/100 km', vin: 'WBS43AY0X0FM•••••',
      dealer: { name: 'Altmann Sportwagen', city: 'Munich, Germany', since: 1998, deals: 17, note: 'Car sold with a 12-month dealer warranty' },
      car: 78800, raised: 15120, people: 37, listed: day(-3), deadline: day(27),
      score: 92, tyres: '5.1 / 4.6 mm', paint: '99–122 µm, original paint',
      service: [['Aug 2026', '21,700 km', 'Service, spark plugs', 'BMW dealer'], ['Aug 2025', '12,900 km', 'Annual service', 'BMW dealer']],
      notes: ['Carbon bucket seats', 'Minor kerb mark on the front-left wheel']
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

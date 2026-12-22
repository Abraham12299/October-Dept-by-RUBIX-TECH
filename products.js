/* ─────────────────────────────────────────────────────────────
   OCTBR DPT: everything you are likely to change lives here.
   - price:    number only, in Ghana cedis
   - soldOut:  set to true to stop a piece being added to the bag
   - sizes:    the sizes customers can pick
   - images:   [file, description]. The first one shows on the page
   ───────────────────────────────────────────────────────────── */
const WHATSAPP = '233241503833';

const PRODUCTS = [
  /* ── Hoodies ── */
  {
    id: 'wide-print-hoodie', group: 'hoodies', price: 650, soldOut: false,
    name: 'October Dept Wide Print Hoodie', colour: 'Washed grey',
    text: 'Graffiti lettering that runs cuff to cuff across the back. Oversized fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/hoodies/october-dept-wide-print-grey.webp', 'Grey hoodie from the back, October Dept printed from sleeve to sleeve']]
  },
  {
    id: 'sleeve-print-hoodie', group: 'hoodies', price: 680, soldOut: false,
    name: 'October Dept Sleeve Print Hoodie', colour: 'Black',
    text: 'White October Dept graphic on the back, repeated on both sleeves. Oversized fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/hoodies/october-dept-sleeve-print-black.webp', 'Black hoodie from the back, white October Dept print on back and sleeves']]
  },
  {
    id: 'oct-back-print-hoodie', group: 'hoodies', price: 680, soldOut: false,
    name: 'OCT Back Print Hoodie', colour: 'Black',
    text: 'Oversized tonal OCT on the back with a small white Dept. Oversized fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/hoodies/oct-back-print-black.webp', 'Black hoodie from the back with large tonal OCT lettering']]
  },

  /* ── T-shirts ── */
  {
    id: 'open-mouth-tee', group: 'tees', price: 280, soldOut: false, tile: 'charcoal',
    name: 'Open Mouth Tee', colour: 'White',
    text: 'Chrome blackletter O and October Dept lettering inside an open mouth. Relaxed fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/tees/open-mouth.webp', 'White T-shirt with a black open mouth graphic and chrome October Dept lettering']]
  },
  {
    id: 'pavilion-tee', group: 'tees', price: 280, soldOut: false,
    name: 'Pavilion Tee', colour: 'Black',
    text: 'Arched October Dept with Pavilion script on the front. Red blackletter O over verse on the back.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      ['images/tees/pavilion.webp', 'Black Pavilion T-shirt, front and back'],
      ['images/tees/pavilion-front.webp', 'Front of the Pavilion T-shirt'],
      ['images/tees/pavilion-back.webp', 'Back of the Pavilion T-shirt']
    ]
  },
  {
    id: 'statue-tee', group: 'tees', price: 280, soldOut: false,
    name: 'Statue Tee', colour: 'Charcoal',
    text: 'Black statue graphic wearing a chain with the blackletter O, and an October stamp. Relaxed fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/tees/statue.webp', 'Charcoal T-shirt with a black statue wearing an O chain']]
  },
  {
    id: 'original-design-tee', group: 'tees', price: 280, soldOut: false, tile: 'navy',
    name: 'Original Design Tee', colour: 'White',
    text: 'Our founding date in handstyle on the front. Personal Use Only and OCTBR DPT on the back.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/tees/original-design.webp', 'White Original Design T-shirt, front and back']]
  },

  /* ── OCTBR Baby ── */
  {
    id: 'on-my-body-tee', group: 'baby', price: 300, soldOut: false, tile: 'pink',
    name: 'OCTBR On My Body Tee', colour: 'Cream and pink',
    text: 'Cropped, fitted tee with pink collar and cuffs and the arched On My Body print.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [['images/baby-tee/octbr-on-my-body.webp', 'Cream cropped T-shirt with pink trim and OCTBR On My Body print']]
  },

  /* ── Cap ── */
  {
    id: 'trucker-cap', group: 'cap', price: 180, soldOut: false,
    name: 'October Dept Trucker Cap', colour: 'Black and white',
    text: 'Arched October Dept on the front panel with our founding date above. Mesh back.',
    sizes: ['One size'],
    images: [['images/cap/october-dept-trucker.webp', 'Black and white trucker cap with arched October Dept lettering']]
  }
];

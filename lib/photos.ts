/* Real photography from Unsplash (free Unsplash License). The people shown are not FibraTrace customers. */
const u = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  heroSpinner: { src: u('1742203099320-f698b9ccd538', 2200), alt: 'A smiling spinning-mill worker beside cones of yarn' },
  cotton: { src: u('1761069183521-fc1a0d8be3dd', 1600), alt: 'A field of cotton ready for harvest' },
  grower: { src: u('1741874299706-2b8e16839aaa'), alt: 'A farmer tending crops in a green field' },
  yarn: { src: u('1742203099430-d3f1d0a30413'), alt: 'A worker smiling at a yarn winding machine' },
  fabric: { src: u('1741437137065-7c5a403188ea'), alt: 'A woman rolling fabric at a long table in a textile factory' },
  stitching: { src: u('1742203100607-535a15b7f6c9'), alt: 'A smiling machinist sewing on a factory floor' },
  folding: { src: u('1742280921619-610a1e8b8b76'), alt: 'A worker smiling as she stacks finished textile pieces' },
  checking: { src: u('1742280922394-b189376bfa69'), alt: 'A worker smiling beside a stack of woven pieces' },
  machine: { src: u('1742485246262-b78b334e93ce'), alt: 'A machinist smiling at an overlock station' },
  finishing: { src: u('1742967419087-1a0059d42150'), alt: 'A worker smiling on a finishing line' },
  studio: { src: u('1753162657263-cc50d923409e'), alt: 'Two designers reviewing patterns with a tablet' },
  review: { src: u('1777923311853-d14b7beb9fec'), alt: 'Two colleagues reviewing fabric swatches at a desk' },
  selfie: { src: u('1753162661865-27093f29dacc'), alt: 'Two designers taking a selfie in their studio' },
  electronics: { src: u('1632914146475-bfe6fa6b2a12'), alt: 'Technician assembling electronic equipment on a production line' },
  battery: { src: u('1598299803204-b73796f43289'), alt: 'Worker operating machinery on a factory line' },
  automotive: { src: u('1797954130218-150729c6567f'), alt: 'Two workers assembling a car body on a production line' },
  wood: { src: u('1779031242515-205111711b23'), alt: 'Carpenter working on wood with hand tools' },
  construction: { src: u('1773844389459-110d2b5e18e2'), alt: 'Two women in hard hats and workwear smiling' },
  solar: { src: u('1719848576338-9516ba7ccd8b'), alt: 'Installer in a hard hat fitting a solar panel' },
  machinery: { src: u('1764114903065-4cc137dd303b'), alt: 'Workers operating heavy machinery in a factory' },
  packaging: { src: u('1681726267019-ce6433fd7b49'), alt: 'Woman stacking flat cardboard in a packaging plant' },
};
export type Photo = (typeof photos)[keyof typeof photos];
export const photoCredit = 'Photography from Unsplash. The people shown are not FibraTrace customers.';

const fs = require('fs');

const galleryCode = `export const galleryCollections: GalleryCollection[] = [
  {
    id: 1,
    title: "Bridal Couture",
    subtitle: "Collection One",
    description: "Ethereal silhouettes designed for the most memorable moments. Hand-stitched elegance meets timeless romance.",
    images: [
      { src: "/pictures/1.jpeg", alt: "Couture 1", span: "large" },
      { src: "/pictures/2.jpeg", alt: "Couture 2", span: "small" },
      { src: "/pictures/3.jpeg", alt: "Couture 3", span: "small" },
      { src: "/pictures/4.jpeg", alt: "Couture 4", span: "small" },
      { src: "/pictures/5.jpeg", alt: "Couture 5", span: "small" },
      { src: "/pictures/6.jpeg", alt: "Couture 6", span: "small" },
      { src: "/pictures/7.jpeg", alt: "Couture 7", span: "small" },
      { src: "/pictures/8.jpeg", alt: "Couture 8", span: "small" },
      { src: "/pictures/9.jpeg", alt: "Couture 9", span: "small" },
      { src: "/pictures/10.jpeg", alt: "Couture 10", span: "small" },
    ],
  },
  {
    id: 2,
    title: "Evening Elegance",
    subtitle: "Collection Two",
    description: "Mastering the art of the gala. Bold silhouettes and intricate beadwork for the modern sophisticate.",
    images: [
      { src: "/pictures/11.jpeg", alt: "Evening 11", span: "small" },
      { src: "/pictures/12.jpeg", alt: "Evening 12", span: "small" },
      { src: "/pictures/13.jpeg", alt: "Evening 13", span: "small" },
      { src: "/pictures/14.jpeg", alt: "Evening 14", span: "small" },
      { src: "/pictures/15.jpeg", alt: "Evening 15", span: "small" },
      { src: "/pictures/16.jpeg", alt: "Evening 16", span: "small" },
      { src: "/pictures/17.jpeg", alt: "Evening 17", span: "small" },
      { src: "/pictures/18.jpeg", alt: "Evening 18", span: "small" },
      { src: "/pictures/20.jpeg", alt: "Evening 20", span: "small" },
      { src: "/pictures/21.jpeg", alt: "Evening 21", span: "small" },
      { src: "/pictures/22.jpeg", alt: "Evening 22", span: "small" },
      { src: "/pictures/23.jpeg", alt: "Evening 23", span: "small" },
    ],
  },
  {
    id: 3,
    title: "Modern Casuals",
    subtitle: "Collection Three",
    description: "Elevated essentials for the everyday wardrobe. Redefining comfort through luxury materials.",
    images: [
      { src: "/pictures/24.jpeg", alt: "Casuals 24", label: "Artisan Fit", sublabel: "Contemporary", span: "small" },
      { src: "/pictures/25.jpeg", alt: "Casuals 25", label: "Urban Drip", sublabel: "Signature", span: "small" },
      { src: "/pictures/26.jpeg", alt: "Casuals 26", label: "Street Chic", sublabel: "Everyday", span: "small" },
      { src: "/pictures/27.jpeg", alt: "Casuals 27", label: "Elegance", sublabel: "Hand Finished", span: "small" },
      { src: "/pictures/28.jpeg", alt: "Casuals 28", label: "Relaxed", sublabel: "Comfort", span: "small" },
      { src: "/pictures/29.jpeg", alt: "Casuals 29", label: "Tailored", sublabel: "Modern", span: "small" },
      { src: "/pictures/30.jpeg", alt: "Casuals 30", label: "Bespoke", sublabel: "Classic", span: "small" },
    ],
  },
];`;

let file = fs.readFileSync('client/src/lib/data.ts', 'utf8');
// Slice everything up to the export and everything after the end bracket.
const startIdx = file.indexOf('export const galleryCollections: GalleryCollection[]');
// Find the closing bracket of the array
const endIdx = file.indexOf('];', startIdx) + 2;

const newFile = file.slice(0, startIdx) + galleryCode + file.slice(endIdx);
fs.writeFileSync('client/src/lib/data.ts', newFile, 'utf8');
console.log('Successfully updated gallery Collections');

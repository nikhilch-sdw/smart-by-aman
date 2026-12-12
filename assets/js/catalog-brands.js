/* ==========================================================================
   Smart Digital Wings — Product Catalogs Registry
   ==========================================================================
   HOW TO ATTACH AN ACTUAL PDF OR ADD A NEW CATALOG LATER:
   1. Upload the PDF file (for example into `../assets/catalogs/pdfs/` or
      `../assets/catalogs/`).
   2. Set that item's `pdf` field below to its relative path, e.g.:
        pdf: '../assets/catalogs/pdfs/namo-tech-safety-gears.pdf'
   3. Keep `image` pointing to the catalog cover thumbnail displayed in the grid.
   4. Leave `pdf: ''` until the actual PDF file is uploaded (the site shows the
      thumbnail cleanly without linking to a missing or placeholder PDF).

   Template for each entry:
     {
       id: 'unique-catalog-slug',
       title: 'Catalog Title',
       image: '../assets/catalogs/your-cover-image.jpg',
       pdf: '', // set '../assets/catalogs/pdfs/your-catalog.pdf' when ready
       details: 'Short internal description or catalog notes'
     }
   ========================================================================== */

window.SDW_PRODUCT_CATALOGS = [
  {
    id: 'safety-gears-catalog',
    title: 'Safety Gears Catalog',
    image: '../assets/catalogs/namo-tech-safety-gears-cover.jpg',
    pdf: '../assets/catalogs/namo-tech-safety-gears-catalog.pdf',
    details: 'Safety Gears Product Catalog'
  },
  {
    id: 'digital-marketing-it-services-catalog',
    title: 'Digital Marketing & IT Services Catalog',
    image: '../assets/catalogs/sdw/01-cover-digital-marketing-it-services.jpg',
    pdf: '',
    details: 'Digital Marketing & IT Services Catalog'
  },
  {
    id: 'bharat-decor-products-catalog',
    title: 'Products Catalog — Bharat Decor',
    image: '../assets/catalogs/bharat-decor-products-catalog.jpg',
    pdf: '',
    details: 'Products Catalog'
  },
  {
    id: 'vishwakarma-sports-catalogue',
    title: 'Product Catalogue — Sports Infrastructure',
    image: '../assets/catalogs/vishwakarma-sports-catalogue.jpg',
    pdf: '',
    details: 'Sports Infrastructure Product Catalogue'
  },
  {
    id: 'kashtech-asms-catalog',
    title: 'Auto Shop Management System Catalog',
    image: '../assets/catalogs/kashtech-asms-catalog.jpg',
    pdf: '',
    details: 'Auto Shop Management System (ASMS) Catalog'
  },
  {
    id: 'borcelle-product-catalog',
    title: 'Home Furniture Product Catalog',
    image: '../assets/catalogs/borcelle-product-catalog.jpg',
    pdf: '',
    details: 'Home Furniture Product Catalog'
  },
  {
    id: 'deenee-packaging-catalogue-2026',
    title: 'Packaging Solutions Catalogue 2026',
    image: '../assets/catalogs/deenee-packaging-catalogue-2026.jpg',
    pdf: '',
    details: 'Packaging Solutions Catalogue 2026 Edition'
  },
  {
    id: 'biofor-energy-infra-catalog',
    title: 'Bioenergy Infrastructure Catalog',
    image: '../assets/catalogs/biofor-energy-infra-catalog.jpg',
    pdf: '',
    details: 'Sustainable Energy Solutions Catalog'
  },
  {
    id: 'infinity-fitness-premium-catalog',
    title: 'Commercial Gym Setups — Premium Series Catalog',
    image: '../assets/catalogs/infinity-fitness-premium-catalog.jpg',
    pdf: '',
    details: 'Commercial Gym Equipment & Setups Catalog'
  }
];

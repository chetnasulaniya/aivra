/* =====================================================================
   CATALOGUE  —  add / edit products here. No other file needs changes.

   Product fields
     id           unique, no spaces
     name         shown on card + sent in WhatsApp message
     category     one of the ids in CATEGORIES below
     price / mrp  selling price and original price in INR (numbers only)
     description  one short line
     badges       any of: "new", "bestseller"
     pattern      illustration style until you add photos:
                  plain | border | floral | yoke | stripe | block
     colours      [{ name, hex, image? }]   image is optional per colour
     sizes        ["S","M","L","XL","XXL"]
     image        OPTIONAL default photo, e.g. "images/maroon-kurti.jpg"
                  (use 800x1000 px, portrait). Without it, a styled
                  illustration is drawn from the colour + pattern.
   ===================================================================== */
window.CATEGORIES = [
  { id: "traditional",  name: "Traditional Kurtis", blurb: "Timeless Indian silhouettes",  color: "#6B1E2E", pattern: "border" },
  { id: "cotton",       name: "Cotton Kurtis",      blurb: "Soft, breathable, everyday",    color: "#2C3E7B", pattern: "block" },
  { id: "festive",      name: "Festive Wear",       blurb: "Made for celebrations",         color: "#0F6B4F", pattern: "yoke" },
  { id: "embroidered",  name: "Embroidered Kurtis", blurb: "Detailed thread-work",          color: "#B8707C", pattern: "yoke" },
  { id: "daily",        name: "Daily Wear",         blurb: "Easy, polished, all-day",       color: "#C9962B", pattern: "stripe" }
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

window.PRODUCTS = [
  /* ---------- Traditional ---------- */
  { id: "t1", name: "Gota Patti Straight Kurti", category: "traditional", price: 1899, mrp: 2799,
    description: "Classic straight cut with hand-finished gota patti hem and cuffs.",
    badges: ["bestseller"], pattern: "border", sizes: SIZES,
    colours: [{ name: "Maroon", hex: "#6B1E2E" }, { name: "Mustard", hex: "#C9962B" }, { name: "Bottle Green", hex: "#1F5B4A" }] },
  { id: "t2", name: "Bandhani Print Kurti", category: "traditional", price: 1299, mrp: 1899,
    description: "Vibrant bandhani-style print on soft, easy-fall fabric.",
    badges: ["new"], pattern: "block", sizes: SIZES,
    colours: [{ name: "Rani Pink", hex: "#C2185B" }, { name: "Indigo", hex: "#2C3E7B" }] },
  { id: "t3", name: "Kalamkari Print A-Line Kurti", category: "traditional", price: 1499, mrp: 2199,
    description: "Flowing A-line with a rich kalamkari-inspired floral print.",
    badges: [], pattern: "floral", sizes: SIZES,
    colours: [{ name: "Rust", hex: "#A0522D" }, { name: "Teal", hex: "#1F6F78" }] },

  /* ---------- Cotton ---------- */
  { id: "c1", name: "Jaipuri Block Print Cotton Kurti", category: "cotton", price: 899, mrp: 1399,
    description: "Pure cotton with traditional Jaipur block print. Light and breathable.",
    badges: ["bestseller"], pattern: "block", sizes: SIZES,
    colours: [{ name: "Indigo", hex: "#2C3E7B" }, { name: "Rose", hex: "#C98B95" }, { name: "Sage", hex: "#8A9A7B" }] },
  { id: "c2", name: "Handloom Cotton Straight Kurti", category: "cotton", price: 799, mrp: 1199,
    description: "Subtle stripes, relaxed fit and a soft hand-feel for long days.",
    badges: [], pattern: "stripe", sizes: SIZES,
    colours: [{ name: "Sand", hex: "#CDB38B" }, { name: "Dusty Rose", hex: "#C98B95" }] },
  { id: "c3", name: "Mulmul Cotton Floral Kurti", category: "cotton", price: 999, mrp: 1499,
    description: "Airy mulmul cotton with a dainty floral scatter print.",
    badges: ["new"], pattern: "floral", sizes: SIZES,
    colours: [{ name: "Peach", hex: "#E3A98F" }, { name: "Mint", hex: "#9DBFAE" }] },

  /* ---------- Festive ---------- */
  { id: "f1", name: "Banarasi Brocade Festive Kurti", category: "festive", price: 2999, mrp: 4299,
    description: "Rich brocade yoke with zari accents. Made for weddings and festivals.",
    badges: ["bestseller"], pattern: "yoke", sizes: SIZES,
    colours: [{ name: "Wine", hex: "#5A1626" }, { name: "Royal Blue", hex: "#1E3A8A" }, { name: "Emerald", hex: "#0F6B4F" }] },
  { id: "f2", name: "Zari Silk Blend Festive Kurti", category: "festive", price: 2499, mrp: 3499,
    description: "Lustrous silk blend with a woven zari border.",
    badges: ["new"], pattern: "border", sizes: SIZES,
    colours: [{ name: "Antique Gold", hex: "#B8860B" }, { name: "Maroon", hex: "#6B1E2E" }] },
  { id: "f3", name: "Organza Sequin Party Kurti", category: "festive", price: 2799, mrp: 3999,
    description: "Delicate organza with sequin detailing on the neckline.",
    badges: ["new"], pattern: "yoke", sizes: SIZES,
    colours: [{ name: "Blush", hex: "#E8B4BC" }, { name: "Wine", hex: "#5A1626" }] },

  /* ---------- Embroidered ---------- */
  { id: "e1", name: "Chikankari-Style Embroidered Kurti", category: "embroidered", price: 1799, mrp: 2599,
    description: "Fine thread-work embroidery across the yoke. Light and elegant.",
    badges: ["bestseller"], pattern: "yoke", sizes: SIZES,
    colours: [{ name: "Powder Pink", hex: "#E6B7BE" }, { name: "Mint", hex: "#9DBFAE" }] },
  { id: "e2", name: "Thread Work Yoke Kurti", category: "embroidered", price: 1599, mrp: 2399,
    description: "Contrast thread-work yoke with matching cuffs.",
    badges: [], pattern: "yoke", sizes: SIZES,
    colours: [{ name: "Mustard", hex: "#C9962B" }, { name: "Maroon", hex: "#6B1E2E" }] },
  { id: "e3", name: "Resham Embroidered Anarkali Kurti", category: "embroidered", price: 2199, mrp: 3199,
    description: "Flared anarkali with resham embroidery along the hem.",
    badges: ["new"], pattern: "border", sizes: SIZES,
    colours: [{ name: "Rose", hex: "#B8707C" }, { name: "Navy", hex: "#1F2A4D" }] },

  /* ---------- Daily wear ---------- */
  { id: "d1", name: "Everyday Straight Kurti", category: "daily", price: 599, mrp: 999,
    description: "Simple, comfortable and easy to style. Your everyday essential.",
    badges: ["bestseller"], pattern: "plain", sizes: SIZES,
    colours: [{ name: "Maroon", hex: "#6B1E2E" }, { name: "Sage", hex: "#8A9A7B" }, { name: "Indigo", hex: "#2C3E7B" }] },
  { id: "d2", name: "Office Wear Cotton Blend Kurti", category: "daily", price: 749, mrp: 1199,
    description: "Neat vertical stripes. Smart enough for work, soft enough for all day.",
    badges: [], pattern: "stripe", sizes: SIZES,
    colours: [{ name: "Dusty Rose", hex: "#C98B95" }, { name: "Charcoal", hex: "#3D3D45" }] },
  { id: "d3", name: "Pocket Detail Linen-Look Kurti", category: "daily", price: 899, mrp: 1399,
    description: "Relaxed fit with practical side pockets and a linen-like texture.",
    badges: ["new"], pattern: "plain", sizes: SIZES,
    colours: [{ name: "Sand", hex: "#CDB38B" }, { name: "Olive", hex: "#6B7142" }] }
];

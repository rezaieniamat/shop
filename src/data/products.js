// Product catalogue. Edit the rows below to change what the store sells.
// Images are generated SVG artwork so the project works offline. To use real photos,
// put files in /public/images and set `image` to url('images/my-photo.jpg').

// Generates a colourful square "product image" from an emoji and a hue.
const art = (emoji, hue) => {
  const h = ((hue % 360) + 360) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 85% 90%)"/><stop offset="1" stop-color="hsl(${h + 30} 80% 72%)"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><text x="300" y="370" font-size="230" text-anchor="middle">${emoji}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};

// [name, category, emoji, hue, price, salePrice, rating, reviews, stock, featured, badge, description]
const rows = [
  ['Aero Wireless Headphones', 'Electronics', '🎧', 230, 199, 149, 4.7, 1284, 24, true, 'Bestseller', 'Over-ear noise-cancelling headphones with 40-hour battery life and memory-foam cushions.'],
  ['Pulse Smartwatch S2', 'Electronics', '⌚', 200, 249, 199, 4.5, 842, 15, true, 'Sale', 'Track workouts, sleep and heart rate with a bright AMOLED display and 7-day battery.'],
  ['Nova 4K Action Camera', 'Electronics', '📷', 260, 179, null, 4.4, 391, 8, false, 'New', 'Waterproof 4K action camera with image stabilisation and a wide-angle lens.'],
  ['Beam Portable Speaker', 'Electronics', '🔊', 20, 89, 69, 4.6, 977, 40, true, 'Sale', 'Pocket-sized Bluetooth speaker with deep bass and 20 hours of playtime.'],
  ['Classic Denim Jacket', 'Fashion', '🧥', 215, 99, 79, 4.5, 563, 30, true, 'Sale', 'A timeless mid-wash denim jacket in soft, durable organic cotton.'],
  ['Urban Runner Sneakers', 'Fashion', '👟', 340, 120, null, 4.8, 1520, 18, true, 'Bestseller', 'Lightweight everyday sneakers with cushioned soles and breathable mesh.'],
  ['Linen Summer Dress', 'Fashion', '👗', 330, 75, 59, 4.3, 214, 22, false, 'New', 'Airy, relaxed-fit dress made from washed European linen.'],
  ['Merino Knit Sweater', 'Fashion', '🧶', 10, 110, null, 4.6, 330, 12, false, null, 'Warm, itch-free merino wool sweater with a classic crew neck.'],
  ['Ceramic Pour-Over Set', 'Home & Living', '☕', 30, 65, 49, 4.7, 408, 27, true, 'Bestseller', 'Hand-glazed dripper, carafe and two cups for a perfect slow morning brew.'],
  ['Soft Glow Table Lamp', 'Home & Living', '💡', 45, 55, null, 4.4, 176, 33, false, 'New', 'Dimmable bedside lamp with a warm ambient light and fabric shade.'],
  ['Cozy Knit Throw Blanket', 'Home & Living', '🛋️', 15, 70, 54, 4.6, 622, 0, false, 'Sale', 'Chunky knit throw that adds instant texture and warmth to any sofa.'],
  ['Radiance Vitamin C Serum', 'Beauty', '🧴', 50, 38, 29, 4.6, 1102, 60, true, 'Bestseller', 'Brightening serum with 15% vitamin C and hyaluronic acid for glowing skin.'],
  ['Velvet Matte Lipstick', 'Beauty', '💄', 350, 24, null, 4.3, 287, 75, false, null, 'Long-wearing, comfortable matte colour in a rich berry shade.'],
  ['Calm Botanical Face Cream', 'Beauty', '🌿', 130, 42, 34, 4.5, 519, 41, false, 'Sale', 'Lightweight daily moisturiser with aloe, chamomile and green tea.'],
  ['Flex Yoga Mat Pro', 'Sports', '🧘', 150, 45, null, 4.7, 744, 52, true, 'New', 'Extra-grippy 6 mm eco mat with alignment lines and a carry strap.'],
  ['Trail Hydration Backpack', 'Sports', '🎒', 100, 85, 69, 4.4, 233, 19, false, 'Sale', 'Ventilated 12 L running pack with a 2 L water reservoir.'],
  ['Pro Grip Tennis Racket', 'Sports', '🎾', 90, 130, 109, 4.5, 158, 9, false, null, 'Balanced graphite racket built for control and comfortable power.'],
  ['Aviator Sunglasses', 'Accessories', '🕶️', 40, 60, 45, 4.4, 389, 44, true, 'Sale', 'Polarised UV400 lenses in a lightweight metal frame.'],
  ['Leather Weekender Tote', 'Accessories', '👜', 25, 140, null, 4.8, 612, 14, true, 'Bestseller', 'Full-grain leather tote with a zip pocket and room for a 14-inch laptop.'],
  ['Sterling Silver Ring Set', 'Accessories', '💍', 60, 49, 39, 4.2, 143, 28, false, 'New', 'Set of three stackable rings in recycled sterling silver.'],
];

export const products = rows.map(([name, category, emoji, hue, price, salePrice, rating, reviews, stock, featured, badge, description], i) => ({
  id: i + 1,
  name, category, description, price, salePrice, rating, reviews, stock, featured, badge,
  image: art(emoji, hue),
  gallery: [0, 40, 80, -40].map((shift) => art(emoji, hue + shift)),
  createdAt: Date.now() - (badge === 'New' ? i : 60 + i) * 864e5, // used by "Newest" sorting
  specs: [['Category', category], ['SKU', `LM-${1000 + i}`], ['Warranty', '2 years'], ['Shipping', 'Free over $50'], ['Returns', '30 days']],
}));

export const categories = [
  ['Electronics', '💻', 230], ['Fashion', '👗', 330], ['Home & Living', '🛋️', 30],
  ['Beauty', '💄', 350], ['Sports', '⚽', 150], ['Accessories', '🕶️', 45],
].map(([name, emoji, hue]) => ({ name, image: art(emoji, hue) }));

export const getProduct = (id) => products.find((p) => p.id === id);

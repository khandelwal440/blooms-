/* =========================================================
   BLOOMS by Aditi — shared layout, data & interactions
   ========================================================= */

/* ---------- Data ---------- */
// Each collection's `about` and `details` are shown on its product pages.
const COLLECTIONS = [
  { id: "resin", name: "Resin Art", tag: "Preserve moments in art.", img: "col-resin-art.webp",
    about: "Photos, names, dates and dried flowers sealed forever in crystal-clear resin and finished by hand.",
    details: ["Hand-poured premium epoxy resin", "Your photos, names & dates added", "Real dried flowers, gold flakes & pearls", "Handmade to order — each piece is one of a kind"] },
  { id: "varmala", name: "Varmala Preservation", tag: "Your wedding flowers, kept forever.", img: "col-varmala-cover.webp",
    about: "Send us your varmala, wedding card and photos — we dry the flowers and set them in resin with your names and wedding date.",
    details: ["Your real varmala flowers, dried & preserved", "Wedding photos, names & date added", "Wooden or resin frame finish", "Handmade to order — each piece is one of a kind"] },
  { id: "chenille", name: "Chenille", tag: "Bunches of handmade happiness.", img: "col-chenille.webp",
    about: "Soft, fuzzy flowers and keepsakes twisted by hand from chenille wire — bouquets and stems that never wilt.",
    details: ["Hand-twisted chenille (pipe-cleaner) flowers", "Wrapped in premium florist paper & ribbon", "Colours can be customised", "Never fades or wilts"] },
  { id: "candles", name: "Scented Candles", tag: "Light up your little joys.", img: "col-candles-cover.webp",
    about: "Small-batch candles, hand poured and decorated one at a time, in fragrances made for cosy evenings and gifting.",
    details: ["Hand-poured soy & gel wax", "Long-lasting fragrance", "Decorated by hand", "Trim the wick to 5mm before each burn"] },
  { id: "hampers", name: "Gift Hampers", tag: "Gifts with a heart.", img: "col-hampers.webp",
    about: "Hampers, boxes and bouquets put together around the person you're gifting — their photos, favourite treats and little notes.",
    details: ["Curated & packed by hand", "Add photos, names & a handwritten note", "Made for birthdays, anniversaries & festivals", "Tell us your budget — we'll build around it"] },
  { id: "jewellery", name: "Resin Jewellery", tag: "Adorn with artistry.", img: "col-jewellery.webp",
    about: "Real pressed flowers and resin turned into delicate pieces you can wear every day.",
    details: ["Real pressed flowers in resin", "Gold-tone & antique finishes", "Lightweight, everyday wear", "Keep away from water & perfume"] },
  { id: "accessories", name: "Creative Accessories & Décor", tag: "Add a touch of art.", img: "col-accessories.webp",
    about: "Little handmade things that make everyday moments brighter — keychains, bookmarks, hair bands and more.",
    details: ["Handmade in chenille or resin", "Initials & names available", "Lightweight & sturdy", "Perfect as return favours"] },
  { id: "platters", name: "Wedding Platters", tag: "Made for your big day.", img: "col-platters.webp",
    about: "Handmade resin platters for your wedding rituals — ring ceremony, haldi, mehendi and more, personalised with your names and date.",
    details: ["Hand-poured premium resin", "Names, dates & colours customised", "Gold leaf, pearls & dried flowers", "Handmade to order for your wedding"] },
];

// Stand choice for photo frames & plaques (price added to the product price)
const COASTER_SETS = { label: "Set", choices: [{ name: "Set of 2", add: 0 }, { name: "Set of 4", add: 250 }, { name: "Set of 6", add: 500 }] };
const STANDS = { label: "Stand", choices: [{ name: "No stand", add: 0 }, { name: "Wooden stand", add: 150 }, { name: "Plastic stand", add: 200 }, { name: "Metal stand", add: 250 }] };

// `img` is the main photo, `gallery` lists extra photos (all in /images).
const PRODUCTS = [
  // Resin
  { id: "wedding-invite-frame", name: "Wedding Invitation Preservation Frame", price: 7500, col: "varmala", img: "p-wedding-invite.jpg", gallery: ["p-wedding-invite-2.jpg", "p-wedding-invite-3.jpg"], best: true },
  { id: "resin-photo-plaque", name: "Varmala & Wedding Photo Plaque", price: 4000, col: "varmala", img: "p-resin-plaque.jpg", gallery: ["p-resin-plaque-2.jpg", "p-resin-plaque-3.jpg"], best: true,
    options: STANDS },
  { id: "anniversary-photo-frame", name: "12-Inch Customised Anniversary Resin Photo Frame", price: 2000, col: "resin", img: "p-anniversary-frame.webp",
    desc: "Turn your most precious love story into a timeless keepsake! This beautifully handcrafted 12-inch personalised resin anniversary photo frame is designed to celebrate love, togetherness and unforgettable memories. Featuring three of your favourite photographs, a personalised anniversary message and date, it is finished with luxurious gold foil detailing, delicate butterfly accents and a stunning textured border. Whether it's a silver anniversary, a wedding milestone or a surprise gift for your loved ones, this frame makes every celebration extra special.",
    details: ["Size: 12 inches", "Premium handmade resin finish", "Customised with your favourite photographs", "Personalised names, dates and messages", "Elegant gold foil detailing", "Beautiful butterfly embellishments", "A unique keepsake for anniversaries and special occasions"],
    options: STANDS },
  { id: "rose-petal-coasters", name: "Rose Petal Resin Coasters", price: 250, col: "resin", img: "p-rose-coasters.webp",
    desc: "Clear round resin coasters filled with real rose petals and gold flakes, finished with a delicate gold rim. A pretty, practical gift for any home.",
    details: ["Real dried rose petals set in clear resin", "Gold flake detailing and gold-edged rim", "Round coasters, handmade one by one", "Colours customised to your choice", "Choose a set of 2, 4 or 6"],
    options: COASTER_SETS },
  { id: "rosebud-resin-coasters", name: "Rosebud Resin Coasters", price: 250, col: "resin", img: "p-rosebud-coasters.webp",
    desc: "Clear round resin coasters with whole dried rosebuds on their stems and gold flakes, made by hand one by one.",
    details: ["Whole dried rosebuds with stems", "Crystal-clear resin with gold flakes", "Round coasters, handmade one by one", "Colours customised to your choice", "Choose a set of 2, 4 or 6"],
    options: COASTER_SETS },
  { id: "white-rose-petal-coasters", name: "White Marble Rose Petal Coasters", price: 250, col: "resin", img: "p-white-petal-coasters.webp",
    desc: "Round coasters in pearly white resin, swept with crushed rose petals and gold flakes and finished with a gold rim.",
    details: ["Pearly white resin base", "Crushed dried rose petals and gold flakes", "Gold-edged rim", "Colours customised to your choice", "Choose a set of 2, 4 or 6"],
    options: COASTER_SETS },
  { id: "resin-photo-collage-frame", name: "Resin Photo Collage Frame", price: 2299, col: "resin", img: "p-collage-frame.jpg", gallery: ["p-collage-frame-2.jpg"], options: STANDS },
  { id: "couple-memory-frame", name: "Varmala Couple Memory Frame", price: 6500, col: "varmala", img: "p-couple-frame.jpg", gallery: ["p-couple-frame-2.jpg"] },
  { id: "preserved-bouquet-frame", name: "Preserved Bouquet Resin Frame", price: 500, col: "varmala", img: "p-bouquet-frame.webp",
    desc: "Your bouquet or varmala roses, dried and preserved in a pearl-white resin frame, personalised with your names, date and a little message.",
    details: ["Your own roses or bouquet, dried and preserved", "Pearl-white resin with a wavy edge", "Personalised names, date and message", "Colours customised to your choice", "Choose 6, 8 or 12 inches"],
    options: { label: "Size", choices: [{ name: "6 inch", add: 0 }, { name: "8 inch", add: 400 }, { name: "12 inch", add: 1000 }] },
    options2: STANDS },
  { id: "heart-rose-resin-block", name: "Heart Preserved Rose Resin Block", price: 4000, col: "varmala", img: "p-heart-rose-block.webp",
    desc: "Your wedding or varmala roses, preserved whole inside a crystal-clear heart-shaped resin block, finished with your names and date in gold.",
    details: ["Your own roses, dried and preserved whole", "Crystal-clear heart-shaped resin block", "Gold-edged finish", "Personalised names and date in gold", "Colours customised to your choice", "Stands on its own — no frame needed"] },
  { id: "petal-pearl-photo-plaque", name: "Petal & Pearl Wedding Photo Plaque", price: 2000, col: "varmala", img: "p-petal-pearl-plaque.webp",
    desc: "Your varmala or wedding flower petals, preserved in resin around your favourite couple photo, finished with pearls and gold flakes and personalised with your names and wedding date.",
    details: ["Preserved varmala / wedding flower petals", "Your couple photograph set in resin", "Personalised names and wedding date", "Pearl and gold flake detailing", "Colours customised to your choice", "A forever keepsake of your big day"],
    options: STANDS },
  // Chenille
  { id: "pink-lily-bouquet", name: "Pink Lily Bouquet", price: 1299, col: "chenille", img: "p-pink-lily.jpg", gallery: ["p-pink-lily-2.jpg", "p-pink-lily-3.jpg", "p-pink-lily-4.jpg"], best: true },
  { id: "lavender-lily-bouquet", name: "Lavender Lily Bouquet", price: 1499, col: "chenille", img: "p-lavender-lily.jpg", gallery: ["p-lavender-lily-2.jpg", "p-lavender-lily-3.jpg"], best: true },
  { id: "single-lily-wrap", name: "Single Lily Wrap", price: 399, col: "chenille", img: "p-lily-wrap.jpg", gallery: ["p-lily-wrap-2.jpg"] },
  { id: "pink-tulip-bouquet", name: "Pink Tulip & Lily Bouquet", price: 1199, col: "chenille", img: "p-tulip-bouquet.jpg" },
  { id: "blue-birthday-bouquet", name: "Blue Birthday Bouquet", price: 999, col: "chenille", img: "p-blue-bouquet.jpg", gallery: ["p-blue-bouquet-2.jpg"] },
  { id: "sunflower-stem", name: "Sunflower Stem", price: 349, col: "chenille", img: "p-sunflower.jpg" },
  // Candles
  { id: "jamun-shot-candle", name: "Jamun Shot Soy Candle", price: 549, col: "candles", img: "p-jamun-candle.jpg", gallery: ["p-jamun-candle-2.jpg", "p-jamun-candle-3.jpg"], best: true },
  { id: "caramel-latte-candle", name: "Caramel Latte Soy Candle", price: 549, col: "candles", img: "p-caramel-candle.jpg" },
  { id: "strawberry-latte-candle", name: "Strawberry Latte Soy Candle", price: 549, col: "candles", img: "p-strawberry-candle.jpg" },
  { id: "ice-berg-candle", name: "Ice Berg Soy Candle", price: 549, col: "candles", img: "p-iceberg-candle.jpg" },
  { id: "rose-bouquet-candle", name: "Rose Bouquet Pot Candle", price: 899, col: "candles", img: "p-rose-pot-candle.jpg", gallery: ["p-rose-pot-candle-2.jpg"] },
  { id: "blue-rose-pot-candle", name: "Blue Rose Pot Candle", price: 849, col: "candles", img: "p-blue-rose-candle.jpg", gallery: ["p-blue-rose-candle-2.jpg"] },
  { id: "teddy-candle", name: "Teddy Bear Candle", price: 449, col: "candles", img: "p-teddy-candle.jpg", gallery: ["p-teddy-candle-2.jpg"], best: true },
  { id: "coffee-latte-candle", name: "Coffee Latte Candle", price: 499, col: "candles", img: "p-coffee-candle.jpg" },
  { id: "sundae-dessert-candle", name: "Sundae Dessert Candle", price: 399, col: "candles", img: "p-sundae-candle.jpg" },
  { id: "floral-gel-jar-candle", name: "Floral Gel Jar Candle", price: 599, col: "candles", img: "p-floral-jar.jpg" },
  // Gift hampers
  { id: "birthday-explosion-box", name: "Birthday Explosion Box", price: 1999, col: "hampers", img: "p-explosion-box.jpg", best: true },
  { id: "chocolate-cake-hamper", name: "Chocolate Cake Hamper", price: 2499, col: "hampers", img: "p-cake-hamper.jpg", gallery: ["p-cake-hamper-2.jpg", "p-cake-hamper-3.jpg"] },
  { id: "snack-hamper", name: "Celebration Snack Hamper", price: 1799, col: "hampers", img: "p-snack-hamper.jpg", gallery: ["p-snack-hamper-2.jpg"] },
  { id: "chocolate-bouquet", name: "Chocolate Bouquet", price: 1499, col: "hampers", img: "p-choco-bouquet.jpg", gallery: ["p-choco-bouquet-2.jpg"] },
  { id: "photo-memory-board", name: "Photo Memory Board", price: 1999, col: "hampers", img: "p-photo-wall.jpg", gallery: ["p-photo-wall-2.jpg", "p-photo-wall-3.jpg"] },
  { id: "evil-eye-favours", name: "Evil Eye Return Favours (Set of 10)", price: 999, col: "hampers", img: "p-evil-eye.jpg", gallery: ["p-evil-eye-2.jpg"] },
  // Creative accessories & décor
  { id: "chenille-flower-keychain", name: "Chenille Flower Keychain", price: 199, col: "accessories", img: "p-chenille-keychain.jpg", gallery: ["p-chenille-keychain-2.jpg", "p-chenille-keychain-3.jpg", "p-chenille-keychain-4.jpg", "p-chenille-keychain-5.jpg", "p-chenille-keychain-6.jpg"], best: true },
  { id: "resin-initial-keychain", name: "Resin Initial Keychain", price: 65, col: "accessories", img: "p-letter-keychain.webp", gallery: ["p-initial-keychain.jpg", "p-initial-keychain-2.jpg"],
    desc: "Your initial in clear resin, filled with dried flower petals and gold flakes, on a gold keyring. Write the letter you want in the message box below.",
    details: ["Any letter A–Z in clear resin", "Real dried petals and gold flakes inside", "Gold keyring and chain", "Colours customised to your choice", "Lovely as return gifts and favours"] },
  { id: "personalised-name-keychain", name: "Personalised Name Keychain", price: 299, col: "accessories", img: "p-name-keychain.jpg" },
  { id: "black-gold-name-plate", name: "Black & Gold Resin House Name Plate", price: 8000, col: "accessories", img: "p-nameplate-black.webp",
    desc: "A glossy black resin name plate for your home, with raised gold lettering, a gold stone border and your family name, symbol and house number.",
    details: ["Glossy black resin base", "Raised gold acrylic lettering", "Gold stone border detailing", "Personalised family name, symbol and house number", "Colours customised to your choice", "Made to welcome guests for years"] },
  { id: "resin-bookmark", name: "Resin Flower Bookmark", price: 299, col: "accessories", img: "p-bookmark.jpg", gallery: ["p-bookmark-2.jpg"] },
  { id: "lily-keychain", name: "Red Lily Keychain", price: 249, col: "accessories", img: "p-lily-keychain.jpg" },
  { id: "bunny-ear-headband", name: "Bunny Ear Headband", price: 299, col: "accessories", img: "p-bunny-band.jpg", gallery: ["p-bunny-band-2.jpg"] },
  // Resin jewellery
  { id: "pressed-daisy-pendant", name: "Pressed Daisy Pendant", price: 799, col: "jewellery", img: "p-daisy-pendant.jpg" },
  { id: "resin-heart-studs", name: "Resin Heart Studs", price: 349, col: "jewellery", img: "p-heart-studs.jpg" },
  { id: "floral-drop-pendant", name: "Floral Drop Pendant", price: 499, col: "jewellery", img: "p-drop-pendant.jpg" },
].filter((p) => !p.draft); // `draft: true` keeps a product off the site

const IMG_PATH = "images/";
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Icons ---------- */
const ICON = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2 0 3.3 1.1 4.1 2.3l1.3 1.6 1.3-1.6c.8-1.2 2.1-2.3 4.1-2.3 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
  diamond: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8S10.5 4 8 4.5 7.5 8 12 8zm0 0s1.5-4 4-3.5S16.5 8 12 8z"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19 14 10"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 9h16l-1-5H5zM5 9v11h14V9"/><path d="M10 20v-5h4v5"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg>',
};

const FLORAL_SVG = `<svg viewBox="0 0 120 220" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
  <path d="M60 220C58 170 55 120 70 60"/>
  <path d="M62 170c-18-6-30-20-32-36 16 2 28 14 32 36zM64 130c16-8 30-8 40-2-10 10-26 10-40 2z"/>
  <path d="M70 60c-10-14-10-30 0-44 10 14 10 30 0 44z"/>
  <path d="M70 60c-16-6-26-18-26-34 14 4 24 16 26 34zM70 60c16-6 26-18 26-34-14 4-24 16-26 34z"/>
  <path d="M58 100c-14-14-34-14-46-6 12 10 30 12 46 6z"/>
</svg>`;

/* ---------- Layout injection ---------- */
const page = document.body.dataset.page || "home";
const navItems = [
  { key: "home", href: "index.html", label: "Home" },
  { key: "collections", href: "collections.html", label: "Collection", dropdown: true },
  { key: "custom", href: "contact.html#custom", label: "Customise Your Gift" },
  { key: "about", href: "about.html", label: "About Us" },
  { key: "contact", href: "contact.html", label: "Contact" },
];

function renderHeader() {
  const el = $("#site-header");
  if (!el) return;
  el.outerHTML = `
  <div class="announce">
    <span class="spark">✦</span>Crafting Memories That Bloom Forever.<span class="spark">✦</span>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <button class="icon-btn menu-toggle" aria-label="Open menu">${ICON.menu}</button>
      <a href="index.html" class="logo" aria-label="BLOOMS by Aditi — Home">
        <img class="logo-mark" src="images/logo.png?v=2" alt="" width="64" height="64">
        <span class="logo-text"><strong>BLOOMS</strong><em>by Aditi</em></span>
      </a>
      <nav class="main-nav" aria-label="Main">
        <ul>
          ${navItems.map((n) => n.dropdown
            ? `<li class="has-dropdown"><a href="${n.href}" class="${page === n.key ? "active" : ""}">${n.label} <span class="chev">▾</span></a>
                 <ul class="dropdown">${COLLECTIONS.map((c) => `<li><a href="collections.html?c=${c.id}">${c.name}</a></li>`).join("")}</ul></li>`
            : `<li><a href="${n.href}" class="${page === n.key ? "active" : ""}">${n.label}</a></li>`).join("")}
        </ul>
      </nav>
      <div class="header-icons">
        <button class="icon-btn" id="searchBtn" aria-label="Search">${ICON.search}</button>
        <button class="icon-btn wish-icon" aria-label="Wishlist">${ICON.heart}<span class="badge" id="wishCount">0</span></button>
        <button class="icon-btn" id="cartBtn" aria-label="Cart">${ICON.bag}<span class="badge" id="cartCount">0</span></button>
      </div>
    </div>
    <div class="container search-bar" id="searchBar">
      <form action="collections.html"><input type="search" name="q" placeholder="Search resin art, candles, bouquets…" aria-label="Search products"></form>
    </div>
  </header>`;
}

function renderFooter() {
  const el = $("#site-footer");
  if (!el) return;
  el.outerHTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a href="index.html" class="logo">
          <img class="logo-mark" src="images/logo.png?v=2" alt="" width="64" height="64">
          <span class="logo-text"><strong>BLOOMS</strong><em>by Aditi</em></span>
        </a>
        <p class="footer-tag">Handcrafted with Love, Designed to Last.</p>
      </div>
      <div>
        <h4>Subscribe to our Newsletter</h4>
        <small>Be the first to know about new collections, special offers and more.</small>
        <form class="newsletter" id="newsletterForm">
          <input type="email" required placeholder="Your Email Address" aria-label="Email address">
          <button type="submit">Subscribe →</button>
        </form>
        <p class="form-msg" id="newsletterMsg"></p>
      </div>
      <div class="footer-links">
        <a href="collections.html">Shop Collections</a><a href="contact.html">Contact Us</a>
        <a href="about.html">About Us</a><a href="contact.html#shipping">Order Returns</a>
        <a href="contact.html#custom">Custom Orders</a><a href="#" data-open-newsletter>Get ${"10%"} Off ♡</a>
      </div>
      <div class="socials">
        <a href="https://www.instagram.com/_.blooms_by_aditi_/" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
        <a href="https://wa.me/918955439467" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.whatsapp}</a>
      </div>
    </div>
    <div class="footer-floral">${FLORAL_SVG}</div>
    <div class="footer-bottom">© ${new Date().getFullYear()} BLOOMS by Aditi. All rights reserved. &nbsp;|&nbsp; Crafting Memories That Bloom Forever. ♡</div>
  </footer>

  <aside class="drawer" id="cartDrawer" aria-label="Shopping bag">
    <header><h3>Your Bag</h3><button class="icon-btn" id="closeCart" aria-label="Close">✕</button></header>
    <div class="items" id="cartItems"></div>
    <footer>
      <div class="total"><span>Subtotal</span><span id="cartTotal">₹0</span></div>
      <button class="btn btn-primary btn-block" id="checkoutBtn">Checkout →</button>
    </footer>
  </aside>
  <div class="drawer-backdrop" id="backdrop"></div>
  <div class="toast" id="toast"></div>

  <nav class="mobile-tabbar" aria-label="Mobile">
    <a href="index.html" class="${page === "home" ? "active" : ""}">${ICON.home}Home</a>
    <a href="collections.html" class="${page === "collections" ? "active" : ""}">${ICON.grid}Collections</a>
    <a href="#" id="tabWish">${ICON.heart}Wishlist</a>
    <a href="#" id="tabBag">${ICON.bag}Bag</a>
  </nav>`;
}

/* ---------- Image loading with graceful fallback ---------- */
function loadImages(root = document) {
  $$(".ph[data-img]", root).forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const src = IMG_PATH + el.dataset.img;
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url("${src}")`; el.classList.add("loaded"); };
    img.src = src;
  });
}

/* ---------- Product card ---------- */
function productCard(p, { addBtn = false } = {}) {
  return `<article class="product-card">
    <a href="product.html?id=${p.id}" class="ph" data-img="${p.img}" style="display:block" aria-label="${p.name}"></a>
    <button class="wish ${wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">♡</button>
    <h4><a href="product.html?id=${p.id}">${p.name}</a></h4>
    <div class="price">${rupee(p.price)}</div>
    ${addBtn ? `<button class="btn btn-outline btn-sm add-mini" data-add="${p.id}">Add to Bag</button>` : ""}
  </article>`;
}
function collectionCard(c, i, { small = true } = {}) {
  return `<article class="collection-card reveal">
    <a href="collections.html?c=${c.id}" class="ph" data-img="${c.img}" aria-label="${c.name}"></a>
    <div class="body">
      <span class="num">0${i + 1}.</span>
      <h3>${c.name}</h3>
      <p>${c.tag}</p>
      <a href="collections.html?c=${c.id}" class="arrow-link">Explore Collection →</a>
    </div>
  </article>`;
}

/* ---------- Cart & wishlist (localStorage) ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let cart = store.get("blooms-cart", []);
const wish = new Set(store.get("blooms-wish", []));

function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2200);
}
// Unit price of a bag line: product price + any chosen option (e.g. a stand)
const lineOpt = (p, i) => (p.options && i.opt ? p.options.choices.find((c) => c.name === i.opt) : null);
const lineOpt2 = (p, i) => (p.options2 && i.opt2 ? p.options2.choices.find((c) => c.name === i.opt2) : null);
const linePrice = (p, i) => p.price + (lineOpt(p, i)?.add || 0) + (lineOpt2(p, i)?.add || 0);
// Option names shown under a bag line (a free "No stand" is left out)
const lineOptText = (p, i) => [[p.options, lineOpt(p, i)], [p.options2, lineOpt2(p, i)]]
  .filter(([g, c]) => c && (c.add || g.label !== "Stand")).map(([, c]) => c.name).join(" · ");
function addToCart(id, qty = 1, note = "", opt = "", colour = "", opt2 = "") {
  const item = cart.find((i) => i.id === id && i.note === note && (i.opt || "") === opt && (i.opt2 || "") === opt2 && (i.colour || "") === colour);
  if (item) item.qty += qty; else cart.push({ id, qty, note, ...(opt ? { opt } : {}), ...(opt2 ? { opt2 } : {}), ...(colour ? { colour } : {}) });
  store.set("blooms-cart", cart); updateCart();
  toast("Added to your bag ♡");
}
function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const cc = $("#cartCount"); if (cc) cc.textContent = count;
  const wc = $("#wishCount"); if (wc) wc.textContent = wish.size;
  const list = $("#cartItems"); if (!list) return;
  if (!cart.length) { list.innerHTML = `<p class="empty">Your bag is empty.<br>Let something bloom ♡</p>`; }
  else list.innerHTML = cart.map((i, idx) => {
    const p = PRODUCTS.find((x) => x.id === i.id); if (!p) return "";
    return `<div class="item"><div class="ph" data-img="${p.img}"></div>
      <div><strong>${p.name}</strong>${lineOptText(p, i) ? `<br><small>${lineOptText(p, i)}</small>` : ""}${i.colour ? `<br><small>Colour: ${i.colour.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])}</small>` : ""}<br>${i.qty} × ${rupee(linePrice(p, i))}${i.note ? `<br><small>“${i.note}”</small>` : ""}</div>
      <button data-remove="${idx}" aria-label="Remove">✕</button></div>`;
  }).join("");
  const total = cart.reduce((s, i) => { const p = PRODUCTS.find((x) => x.id === i.id); return s + (p ? linePrice(p, i) : 0) * i.qty; }, 0);
  $("#cartTotal").textContent = rupee(total);
  loadImages(list);
}
function openCart(open = true) {
  $("#cartDrawer").classList.toggle("open", open);
  $("#backdrop").classList.toggle("open", open);
}

/* ---------- Global events ---------- */
function bindGlobal() {
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add); return; }
    const w = e.target.closest("[data-wish]");
    if (w) {
      const id = w.dataset.wish;
      wish.has(id) ? wish.delete(id) : wish.add(id);
      store.set("blooms-wish", [...wish]);
      $$(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle("on", wish.has(id)));
      updateCart(); toast(wish.has(id) ? "Saved to wishlist ♡" : "Removed from wishlist");
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) { cart.splice(+rm.dataset.remove, 1); store.set("blooms-cart", cart); updateCart(); }
  });

  $("#cartBtn")?.addEventListener("click", () => openCart(true));
  $("#tabBag")?.addEventListener("click", (e) => { e.preventDefault(); openCart(true); });
  $("#tabWish")?.addEventListener("click", (e) => { e.preventDefault(); toast(`${wish.size} item(s) in your wishlist ♡`); });
  $("#closeCart")?.addEventListener("click", () => openCart(false));
  $("#backdrop")?.addEventListener("click", () => { openCart(false); $(".main-nav").classList.remove("open"); });
  $("#checkoutBtn")?.addEventListener("click", () => toast(cart.length ? "Checkout coming soon — connect your payment gateway." : "Your bag is empty"));
  $("#searchBtn")?.addEventListener("click", () => { const b = $("#searchBar"); b.classList.toggle("open"); if (b.classList.contains("open")) $("input", b).focus(); });

  const nav = $(".main-nav");
  $(".menu-toggle")?.addEventListener("click", () => { nav.classList.add("open"); $("#backdrop").classList.add("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { openCart(false); nav?.classList.remove("open"); } });

  $("#newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault(); e.target.reset();
    $("#newsletterMsg").textContent = "Thank you for joining our blooming community ♡";
  });
}

/* ---------- Newsletter popup (a card that opens like a book) ---------- */
const NEWSLETTER = {
  discount: "10%",        // shown in the popup
  code: "BLOOMS10",       // coupon shown after signing up — create the same code in your store
  delayMs: 4000,          // opens this long after the website is opened or reloaded
};

function renderNewsletterPopup() {
  const wrap = document.createElement("div");
  wrap.className = "nl-popup";
  wrap.id = "nlPopup";
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  wrap.setAttribute("aria-label", "Join the BLOOMS newsletter");
  wrap.innerHTML = `
    <div class="nl-book">
      <button class="nl-close" id="nlClose" aria-label="Close">Close ✕</button>

      <div class="nl-page" id="nlPage">
        <form class="nl-form" id="nlForm" novalidate>
          <h4>Join Our Blooming Circle</h4>
          <p>New collections, gifting ideas &amp; little surprises.</p>
          <input type="text" id="nlName" placeholder="Your Name" autocomplete="name" aria-label="Your name">
          <input type="email" id="nlEmail" placeholder="Your Email" autocomplete="email" aria-label="Your email" required>
          <div class="nl-error" id="nlError" aria-live="polite"></div>
          <button class="btn btn-primary" type="submit">Subscribe ♡</button>
          <div class="nl-ps">
            <span>Get <strong>${NEWSLETTER.discount} off</strong> your first order after signing up — our little thank-you.</span>
          </div>
          <button type="button" class="nl-later" id="nlLater">Maybe later</button>
        </form>
      </div>

      <div class="nl-cover" id="nlCover">
        <div class="nl-face nl-front">
          <img class="nl-seal" src="images/logo.png?v=2" alt="BLOOMS by Aditi">
          <span class="script">A little letter<br>for you ♡</span>
          <small>from BLOOMS by Aditi</small>
        </div>
        <div class="nl-face nl-back">
          <span class="nl-eyebrow">A Little Note From Our Studio</span>
          <h3>Hi, Beautiful!</h3>
          <p>Our little world of handmade magic is <span class="hl">MADE FOR YOU…</span></p>
          <span class="nl-aside">made with love, just for you ♡</span>
          <p>Step into a world where flowers never fade, memories last forever and every
            little detail is handcrafted with love.</p>
          <p class="nl-extra">Discover new creations, exclusive collections, behind-the-scenes stories
            and thoughtful gifting inspiration.</p>
          <p>Because every beautiful memory deserves to bloom forever.</p>
          <div class="nl-sign">— With love, Aditi ♡</div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(wrap);

  const open = () => {
    wrap.classList.add("show");
    setTimeout(() => wrap.classList.add("open"), 1500); // show the closed card first, then open it
    setTimeout(() => $("#nlEmail")?.focus({ preventScroll: true }), 3100);
  };
  const close = () => {
    wrap.classList.remove("open");
    setTimeout(() => wrap.classList.remove("show"), 700);
  };
  window.openNewsletter = open;

  $("#nlClose").addEventListener("click", close);
  $("#nlLater").addEventListener("click", close);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("show")) close(); });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open-newsletter]");
    if (t) { e.preventDefault(); open(); }
  });

  $("#nlForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#nlEmail"), err = $("#nlError");
    if (!email.value.trim() || !email.checkValidity()) { err.textContent = "Please enter a valid email address."; email.focus(); return; }
    const name = $("#nlName").value.trim().split(" ")[0];
    // TODO: send { name, email } to Mailchimp / Klaviyo / your backend here.
    $("#nlPage").innerHTML = `
      <div class="nl-thanks">
        <h4>Thank you${name ? ", " + name.replace(/[<>&"]/g, "") : ""}!</h4>
        <p style="font-size:.9rem;margin:6px 0 0">Excited to have you on board ♡<br>Here's your ${NEWSLETTER.discount} off code:</p>
        <div class="nl-code"><span id="nlCode">${NEWSLETTER.code}</span><button type="button" id="nlCopy">Copy</button></div>
        <p style="font-size:.75rem;color:var(--muted)">Use it at checkout on your first order.</p>
        <a href="collections.html" class="btn btn-primary btn-sm" style="margin-top:10px">Start Shopping →</a>
      </div>`;
    $("#nlCopy").addEventListener("click", () => {
      navigator.clipboard?.writeText(NEWSLETTER.code).then(() => toast("Code copied ♡"), () => {});
    });
  });

  // Auto-open when the website is opened (new visit, typed URL, outside link) or reloaded —
  // but not when moving between pages inside the site (menu links, back/forward).
  const nav = performance.getEntriesByType("navigation")[0];
  const navType = nav ? nav.type : "navigate";
  let fromOwnSite = false;
  try { fromOwnSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  const siteOpened = navType === "reload" || (navType === "navigate" && !fromOwnSite);
  if (siteOpened) setTimeout(open, NEWSLETTER.delayMs);
}

/* ---------- Reveal on scroll ---------- */
function bindReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Boot ---------- */
renderHeader();
renderFooter();
bindGlobal();
renderNewsletterPopup();
document.addEventListener("DOMContentLoaded", () => {
  window.pageInit?.();
  updateCart();
  loadImages();
  bindReveal();
});

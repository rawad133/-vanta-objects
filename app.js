/* ==========================================================================
   VANTA // Objects Beyond Ordinary (v2 Gallery Storefront)
   30 Real Verified Products + Open-Licensed Photos + Live Engraving Studio
   + Web Audio API Feedback + Whish / COD / WhatsApp Checkout (+961 71 875 240)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dismiss Page Loader cleanly
  const pageLoader = document.getElementById('pageLoader');
  if (pageLoader) {
    setTimeout(() => pageLoader.classList.add('hidden'), 180);
  }

  // 2. Scroll Reveal Observer (ensures .reveal sections become visible)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Navbar scroll state & Mobile Menu
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. State (with localStorage persistence)
  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem('vanta_cart_v2') || '[]');
    if (Array.isArray(saved)) cart = saved;
  } catch (_) {}
  let soundEnabled = true;

  function saveCart() {
    try {
      localStorage.setItem('vanta_cart_v2', JSON.stringify(cart));
    } catch (_) {}
  }

  const cartCountEl = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartDrawer = document.getElementById('cartDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const orderForm = document.getElementById('orderForm');
  const orderConfirmation = document.getElementById('orderConfirmation');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundOnIcon = soundToggleBtn ? soundToggleBtn.querySelector('.sound-on') : null;
  const soundOffIcon = soundToggleBtn ? soundToggleBtn.querySelector('.sound-off') : null;

  const toastEl = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMsg = document.getElementById('toastMsg');

  // 5. 30 Real Verified Products Catalog (Wikimedia Commons Licensed Photos + Real MSRPs)
  const products = [
  {
    "id": "ZIPPO-200",
    "code": "ZIPPO-200",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #200 Classic Brushed Chrome Windproof Lighter",
    "msrp": 20.95,
    "price": 26,
    "badge": "CLASSIC",
    "badgeClass": "badge-bestseller",
    "finish": "Zippo Authentic",
    "desc": "Brass case with horizontal brushed chrome & high-polish sides. 2.25\" × 1.50\" × 0.50\"",
    "specs": [
      "Brass case with horizontal brushed chrome & high-polish sides",
      "2.25\" × 1.50\" × 0.50\"",
      "55g (1.95 oz)",
      "Refillable lighter fluid (ships unfueled)",
      "Made in Bradford, PA, USA",
      "Zippo Lifetime Guarantee"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Zippo_001aaa.jpg/960px-Zippo_001aaa.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_001aaa.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Tontonflingueur"
  },
  {
    "id": "ZIPPO-218",
    "code": "ZIPPO-218",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #218 Classic Black Matte Windproof Lighter",
    "msrp": 24.95,
    "price": 30,
    "badge": "FLAGSHIP",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Brass body with electrostatic matte-black powder coat (ideal for gold/silver laser engraving). 2.25\" × 1.50\" × 0.50\"",
    "specs": [
      "Brass body with electrostatic matte-black powder coat (ideal for gold/silver laser engraving)",
      "2.25\" × 1.50\" × 0.50\"",
      "55g",
      "Ships unfueled",
      "Lifetime Guarantee"
    ],
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Black_Finish_Zippo_Lighter.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Black_Finish_Zippo_Lighter.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Jonathan Mauer"
  },
  {
    "id": "ZIPPO-150",
    "code": "ZIPPO-150",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #150 Classic Black Ice® Windproof Lighter",
    "msrp": 29.95,
    "price": 36,
    "badge": "BESTSELLER",
    "badgeClass": "badge-bestseller",
    "finish": "Zippo Authentic",
    "desc": "Translucent PVD scratch-resistant dark-mirror smoke chrome coating over brass. 2.25\" × 1.50\" × 0.50\"",
    "specs": [
      "Translucent PVD scratch-resistant dark-mirror smoke chrome coating over brass",
      "2.25\" × 1.50\" × 0.50\"",
      "55g",
      "Ships unfueled",
      "Lifetime Guarantee"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Zippo_burning_with_black_background.jpg/960px-Zippo_burning_with_black_background.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_burning_with_black_background.jpg",
    "imageLicense": "CC BY-SA 3.0",
    "imageCredit": "Simon A. Eugster"
  },
  {
    "id": "ZIPPO-169",
    "code": "ZIPPO-169",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #169 Armor® High Polish Solid Brass Lighter",
    "msrp": 34.95,
    "price": 42,
    "badge": "ARMOR BRASS",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Heavy-wall Armor® solid brass case (~1.5× thicker than standard Zippo) for deep custom engraving. 2.25\" × 1.54\" × 0.52\"",
    "specs": [
      "Heavy-wall Armor® solid brass case (~1.5× thicker than standard Zippo) for deep custom engraving",
      "2.25\" × 1.54\" × 0.52\"",
      "65g (2.3 oz)",
      "Distinctive Armor® bottom stamp"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Vintage_Zippo_Pipe_Lighter%2C_Solid_Brass_Case%2C_Made_in_USA_%2810008903703%29.jpg/960px-Vintage_Zippo_Pipe_Lighter%2C_Solid_Brass_Case%2C_Made_in_USA_%2810008903703%29.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Vintage_Zippo_Pipe_Lighter,_Solid_Brass_Case,_Made_in_USA_(10008903703).jpg",
    "imageLicense": "CC BY-SA 2.0",
    "imageCredit": "Joe Haupt from USA"
  },
  {
    "id": "ZIPPO-207",
    "code": "ZIPPO-207",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #207 Classic Street Chrome™ Windproof Lighter",
    "msrp": 19.95,
    "price": 25,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Randomly tumbled distressed chrome finish engineered to hide pocket wear & scratches. 2.25\" × 1.50\" × 0.50\"",
    "specs": [
      "Randomly tumbled distressed chrome finish engineered to hide pocket wear & scratches",
      "2.25\" × 1.50\" × 0.50\"",
      "55g",
      "Ships unfueled",
      "Made in USA"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Zippo_open.jpg/960px-Zippo_open.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_open.jpg",
    "imageLicense": "CC BY 3.0",
    "imageCredit": "Hu Totya"
  },
  {
    "id": "ZIPPO-352",
    "code": "ZIPPO-352",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #352 Venetian® High Polish Chrome Lighter",
    "msrp": 42.95,
    "price": 50,
    "badge": "HERITAGE",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Introduced in 1974; deep floral Italian scrollwork engraved front & reverse with center monogram panel. 2.25\" × 1.50\" × 0.50\"",
    "specs": [
      "Introduced in 1974; deep floral Italian scrollwork engraved front & reverse with center monogram panel",
      "2.25\" × 1.50\" × 0.50\"",
      "55g",
      "Gift boxed"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Zippo_Detail.jpg/960px-Zippo_Detail.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_Detail.jpg",
    "imageLicense": "CC BY-SA 2.0",
    "imageCredit": "Ricardo Liberato"
  },
  {
    "id": "ZIPPO-1618",
    "code": "ZIPPO-1618",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #1618 Slim® Black Matte Pocket Lighter",
    "msrp": 24.95,
    "price": 30,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Narrow Slim® silhouette in matte black powder coat. 2.27\" × 1.22\" × 0.42\"",
    "specs": [
      "Narrow Slim® silhouette in matte black powder coat",
      "2.27\" × 1.22\" × 0.42\"",
      "42.5g (1.5 oz)",
      "Refillable lighter fluid (ships unfueled)"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%27onze_zippo%27.jpg/960px-%27onze_zippo%27.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%27onze_zippo%27.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Lotte Verbrugghe"
  },
  {
    "id": "ZIPPO-1941B",
    "code": "ZIPPO-1941B",
    "brand": "Zippo",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "Zippo #1941B 1941 Replica™ Brushed Brass Lighter",
    "msrp": 36.95,
    "price": 44,
    "badge": "REPLICA 1941",
    "badgeClass": "badge-limited",
    "finish": "Zippo Authentic",
    "desc": "Period-accurate flat planes, 4-barrel hinge, 14-hole (3-2-3) windproof chimney & hollow rivet flint wheel. 2.19\" × 1.50\" × 0.50\"",
    "specs": [
      "Period-accurate flat planes, 4-barrel hinge, 14-hole (3-2-3) windproof chimney & hollow rivet flint wheel",
      "2.19\" × 1.50\" × 0.50\"",
      "57g"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Zippo-Lighter_Gold-Dust_w_brass-insert.jpg/960px-Zippo-Lighter_Gold-Dust_w_brass-insert.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo-Lighter_Gold-Dust_w_brass-insert.jpg",
    "imageLicense": "Public domain",
    "imageCredit": "Hardyg"
  },
  {
    "id": "ZIPPO-65826",
    "code": "ZIPPO-65826",
    "brand": "Zippo",
    "category": "accessories",
    "categoryLabel": "Lighter Inserts",
    "name": "Zippo #65826 Single Torch Butane Lighter Insert",
    "msrp": 20.95,
    "price": 26,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Odorless 2,300°F (1,260°C) single blue jet flame. Push-button piezo ignition",
    "specs": [
      "Odorless 2,300°F (1,260°C) single blue jet flame",
      "Push-button piezo ignition",
      "0.9g butane capacity (~100 5s lights)",
      "Fits Classic & 1941 Zippo cases",
      "Ships unfueled"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Zippo_%C3%A7akmak_%28kapa%C4%9F%C4%B1_a%C3%A7%C4%B1k%29.jpg/960px-Zippo_%C3%A7akmak_%28kapa%C4%9F%C4%B1_a%C3%A7%C4%B1k%29.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_%C3%A7akmak_(kapa%C4%9F%C4%B1_a%C3%A7%C4%B1k).jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Flanoz"
  },
  {
    "id": "ZIPPO-65827",
    "code": "ZIPPO-65827",
    "brand": "Zippo",
    "category": "accessories",
    "categoryLabel": "Lighter Inserts",
    "name": "Zippo #65827 Double Torch Butane Lighter Insert",
    "msrp": 23.95,
    "price": 29,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Dual 2,300°F windproof blue torch flames ideal for cigars. Adjustable flame dial",
    "specs": [
      "Dual 2,300°F windproof blue torch flames ideal for cigars",
      "Adjustable flame dial",
      "0.9g butane capacity (~60 lights)",
      "2-year Zippo warranty",
      "Ships unfueled"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Zippo_date_code.jpg/960px-Zippo_date_code.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zippo_date_code.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Adills ottarson"
  },
  {
    "id": "ZIPPO-65828",
    "code": "ZIPPO-65828",
    "brand": "Zippo",
    "category": "accessories",
    "categoryLabel": "Lighter Inserts",
    "name": "Zippo #65828 Rechargeable Double-Arc Plasma Insert",
    "msrp": 26.95,
    "price": 32,
    "badge": "PLASMA ARC",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "100% flameless windproof dual plasma arc beam. 200 mAh USB-rechargeable battery (1h charge, ~300 charge cycles)",
    "specs": [
      "100% flameless windproof dual plasma arc beam",
      "200 mAh USB-rechargeable battery (1h charge, ~300 charge cycles)",
      "Double-tap ignition & 10s safety timeout (zero fuel restrictions)"
    ],
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/57/Austrian-windproof.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Austrian-windproof.jpg",
    "imageLicense": "Public domain",
    "imageCredit": "kypexin"
  },
  {
    "id": "IMCO-6700",
    "code": "IMCO-6700",
    "brand": "IMCO",
    "category": "lighters",
    "categoryLabel": "Windproof Lighters",
    "name": "IMCO Triplex Super 6700 Stainless Petrol Lighter",
    "msrp": 19.95,
    "price": 25,
    "badge": "AUSTRIAN ICON",
    "badgeClass": "badge-limited",
    "finish": "IMCO Authentic",
    "desc": "Classic 1937 Austrian mechanical one-press open & strike design. Pressed stainless steel",
    "specs": [
      "Classic 1937 Austrian mechanical one-press open & strike design",
      "Pressed stainless steel",
      "Sliding wind-guard collar & removable lit fuel cylinder",
      "~38g",
      "Ships unfueled"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Vintage_Imco_Triplex_Super_6700_Cigarette_Lighter%2C_Made_In_Austria_%2822000985505%29.jpg/960px-Vintage_Imco_Triplex_Super_6700_Cigarette_Lighter%2C_Made_In_Austria_%2822000985505%29.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Vintage_Imco_Triplex_Super_6700_Cigarette_Lighter,_Made_In_Austria_(22000985505).jpg",
    "imageLicense": "CC BY-SA 2.0",
    "imageCredit": "Joe Haupt from USA"
  },
  {
    "id": "CLIPPER-MTL-JET",
    "code": "CLIPPER-MTL-JET",
    "brand": "Clipper",
    "category": "lighters",
    "categoryLabel": "Torch & Jet Lighters",
    "name": "Clipper Metal Jet Flame Chrome Lighter (with Tin)",
    "msrp": 15.99,
    "price": 20,
    "badge": "CLIPPER",
    "badgeClass": "badge-new",
    "finish": "Clipper Authentic",
    "desc": "Solid metal cylindrical body (74mm × 17mm, 46g). Refillable isobutane single wind-resistant jet flame",
    "specs": [
      "Solid metal cylindrical body (74mm × 17mm, 46g)",
      "Refillable isobutane single wind-resistant jet flame",
      "Includes foam-lined collector metal gift tin",
      "Ships unfueled"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Clipper_lighters.JPG/960px-Clipper_lighters.JPG",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Clipper_lighters.JPG",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Khruner"
  },
  {
    "id": "VERTIGO-CYCLONE",
    "code": "VERTIGO-CYCLONE",
    "brand": "Vertigo by Lotus",
    "category": "lighters",
    "categoryLabel": "Torch & Jet Lighters",
    "name": "Vertigo Cyclone Triple-Jet Cigar Torch Lighter",
    "msrp": 14.99,
    "price": 22,
    "badge": "VALUE PICK",
    "badgeClass": "badge-bestseller",
    "finish": "Vertigo by Lotus Authentic",
    "desc": "3 angled wind-resistant torch flames converging to a single focal point. Oversized transparent butane reservoir tank",
    "specs": [
      "3 angled wind-resistant torch flames converging to a single focal point",
      "Oversized transparent butane reservoir tank",
      "Quartz piezo ignition",
      "Tested up to 12,000 ft"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Butane_lighter_piezo_%283%29.jpg/960px-Butane_lighter_piezo_%283%29.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Butane_lighter_piezo_(3).jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Suyash Dwivedi"
  },
  {
    "id": "BLAZER-PB207",
    "code": "BLAZER-PB207",
    "brand": "Blazer",
    "category": "lighters",
    "categoryLabel": "Torch & Jet Lighters",
    "name": "Blazer PB-207 Pocket Micro-Torch Lighter (Made in Japan)",
    "msrp": 54.95,
    "price": 64,
    "badge": "BLAZER",
    "badgeClass": "badge-new",
    "finish": "Blazer Authentic",
    "desc": "Industrial-grade 2,500°F blue micro-jet flame. Piezo quartz crystal ignition",
    "specs": [
      "Industrial-grade 2,500°F blue micro-jet flame",
      "Piezo quartz crystal ignition",
      "4g tank (~20 min continuous burn)",
      "Lock-on flame switch & tethered safety cap",
      "75 × 32 × 21mm"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Heavy_duty_micro_blow_torch_flame_forte.jpg/960px-Heavy_duty_micro_blow_torch_flame_forte.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Heavy_duty_micro_blow_torch_flame_forte.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Alexlangle"
  },
  {
    "id": "XIKAR-TAC1",
    "code": "XIKAR-TAC1",
    "brand": "Xikar",
    "category": "lighters",
    "categoryLabel": "Torch & Jet Lighters",
    "name": "Xikar Tactical 1 Single-Jet Cigar Lighter",
    "msrp": 79.99,
    "price": 92,
    "badge": "XIKAR",
    "badgeClass": "badge-new",
    "finish": "Xikar Authentic",
    "desc": "Powerful 10mm oversized single-jet burner. Crenelated flip lid doubles as a cigar rest",
    "specs": [
      "Powerful 10mm oversized single-jet burner",
      "Crenelated flip lid doubles as a cigar rest",
      "Side fuel gauge window, oversized base adjuster & low-profile pocket clip",
      "Xikar Lifetime Warranty"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Butane_torch.jpg/960px-Butane_torch.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Butane_torch.jpg",
    "imageLicense": "CC BY-SA 3.0",
    "imageCredit": "Hustvedt"
  },
  {
    "id": "COLIBRI-JULIUS",
    "code": "COLIBRI-JULIUS",
    "brand": "Colibri",
    "category": "lighters",
    "categoryLabel": "Soft-Flame Luxury Lighters",
    "name": "Colibri Julius Double Soft-Flame Cigar Lighter",
    "msrp": 135.0,
    "price": 150,
    "badge": "LUXURY",
    "badgeClass": "badge-limited",
    "finish": "Colibri Authentic",
    "desc": "Dual angled soft butane flames for gentle cigar foot toasting. Oversized roll-bar flint ignition",
    "specs": [
      "Dual angled soft butane flames for gentle cigar foot toasting",
      "Oversized roll-bar flint ignition",
      "Pachmayr-pattern textured metal body & blue fuel window",
      "2.81\" × 1.38\" × 0.56\""
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Circa_1980_metal_piezo_lighter_marked_Goetaverken_Aangteknik_and_Tokyo_Electronic.jpg/960px-Circa_1980_metal_piezo_lighter_marked_Goetaverken_Aangteknik_and_Tokyo_Electronic.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Circa_1980_metal_piezo_lighter_marked_Goetaverken_Aangteknik_and_Tokyo_Electronic.jpg",
    "imageLicense": "CC BY 4.0",
    "imageCredit": "R. Henrik Nilsson"
  },
  {
    "id": "XIKAR-XI2",
    "code": "XIKAR-XI2",
    "brand": "Xikar",
    "category": "cutters",
    "categoryLabel": "Cigar Cutters",
    "name": "Xikar Xi2 Double-Guillotine Cigar Cutter",
    "msrp": 49.99,
    "price": 58,
    "badge": "BESTSELLER",
    "badgeClass": "badge-bestseller",
    "finish": "Xikar Authentic",
    "desc": "Iconic teardrop spring-loaded double guillotine. Hardened 440 stainless steel blades (HRC 57)",
    "specs": [
      "Iconic teardrop spring-loaded double guillotine",
      "Hardened 440 stainless steel blades (HRC 57)",
      "Nylon-fiberglass composite frame",
      "Cuts 54 RG in half & up to 60 RG caps",
      "Lifetime Warranty"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/COUPE_CIGARE_CLOSEUP.jpg/960px-COUPE_CIGARE_CLOSEUP.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:COUPE_CIGARE_CLOSEUP.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Imperiali Genève"
  },
  {
    "id": "COLIBRI-VCUT",
    "code": "COLIBRI-VCUT",
    "brand": "Colibri",
    "category": "cutters",
    "categoryLabel": "Cigar Cutters",
    "name": "Colibri V-Cut Contoured Deep-Notch Cigar Cutter",
    "msrp": 39.0,
    "price": 46,
    "badge": "PRO V-CUT",
    "badgeClass": "badge-new",
    "finish": "Colibri Authentic",
    "desc": "Spring-loaded stainless V-blade cuts a crisp 7mm deep wedge. Accommodates 60+ RG & torpedo/figurado cigars",
    "specs": [
      "Spring-loaded stainless V-blade cuts a crisp 7mm deep wedge",
      "Accommodates 60+ RG & torpedo/figurado cigars",
      "Contoured solid metal body (114g, 72 × 36 × 11mm)",
      "2-year warranty"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Cigar_cutter_WHW.jpg/960px-Cigar_cutter_WHW.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Cigar_cutter_WHW.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Kerrisdalian"
  },
  {
    "id": "LOTUS-JAWS",
    "code": "LOTUS-JAWS",
    "brand": "Lotus",
    "category": "cutters",
    "categoryLabel": "Cigar Cutters",
    "name": "Lotus Jaws Serrated Double-Guillotine Cigar Cutter",
    "msrp": 34.95,
    "price": 42,
    "badge": "LOTUS",
    "badgeClass": "badge-new",
    "finish": "Lotus Authentic",
    "desc": "Patented saw-toothed serrated stainless steel dual blades grip & slice wrapper leaf cleanly without cracking. Heavy-duty all-metal chassis",
    "specs": [
      "Patented saw-toothed serrated stainless steel dual blades grip & slice wrapper leaf cleanly without cracking",
      "Heavy-duty all-metal chassis",
      "Cuts up to 60 RG",
      "Lifetime Warranty"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Guillotine_%C3%A0_cigares_au_Planeur_Bleu_%C3%A0_Cacao.jpg/960px-Guillotine_%C3%A0_cigares_au_Planeur_Bleu_%C3%A0_Cacao.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Guillotine_%C3%A0_cigares_au_Planeur_Bleu_%C3%A0_Cacao.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Don-vip"
  },
  {
    "id": "XIKAR-VX2",
    "code": "XIKAR-VX2",
    "brand": "Xikar",
    "category": "cutters",
    "categoryLabel": "Cigar Cutters",
    "name": "Xikar VX2 Secure-Lock Metallic V-Cut Cutter",
    "msrp": 91.0,
    "price": 105,
    "badge": "XIKAR",
    "badgeClass": "badge-new",
    "finish": "Xikar Authentic",
    "desc": "Inverted stainless steel V-blade applies inward pressure to prevent cap splitting. Dual side-release Secure-Lock™",
    "specs": [
      "Inverted stainless steel V-blade applies inward pressure to prevent cap splitting",
      "Dual side-release Secure-Lock™",
      "Up to 64 RG capacity",
      "Die-cast alloy body (112g)"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Vintage_West_Germany_Cigar_Cutter.jpg/960px-Vintage_West_Germany_Cigar_Cutter.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Vintage_West_Germany_Cigar_Cutter.jpg",
    "imageLicense": "CC BY-SA 2.0",
    "imageCredit": "Joe Haupt"
  },
  {
    "id": "XIKAR-009",
    "code": "XIKAR-009",
    "brand": "Xikar",
    "category": "cutters",
    "categoryLabel": "Cigar Cutters",
    "name": "Xikar 009 Twist / Pull-Out 9mm Keychain Cigar Punch",
    "msrp": 54.99,
    "price": 62,
    "badge": "XIKAR",
    "badgeClass": "badge-new",
    "finish": "Xikar Authentic",
    "desc": "9mm razor-sharp circular stainless punch blade. Retracting mechanism automatically ejects tobacco plug",
    "specs": [
      "9mm razor-sharp circular stainless punch blade",
      "Retracting mechanism automatically ejects tobacco plug",
      "Heavy-duty keyring attachment",
      "Fits 60+ RG cigars",
      "Lifetime Warranty"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/%22_12_-_ITALY_-_Rasolino_-_taglia_sigari_-_cigar_cutter_Scarperia.JPG/960px-%22_12_-_ITALY_-_Rasolino_-_taglia_sigari_-_cigar_cutter_Scarperia.JPG",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%22_12_-_ITALY_-_Rasolino_-_taglia_sigari_-_cigar_cutter_Scarperia.JPG",
    "imageLicense": "CC BY-SA 3.0 it",
    "imageCredit": "Pava"
  },
  {
    "id": "STINKY-ORIG-4",
    "code": "STINKY-ORIG-4",
    "brand": "Stinky Cigar",
    "category": "ashtrays",
    "categoryLabel": "Ashtrays",
    "name": "Stinky Original 4-Stirrup Deep-Bowl Stainless Ashtray",
    "msrp": 34.99,
    "price": 42,
    "badge": "STINKY CIGAR",
    "badgeClass": "badge-new",
    "finish": "Stinky Cigar Authentic",
    "desc": "Deep wind-resistant polished stainless steel bowl (holds a full evening of ash). 4 wide stainless stirrups hold 80+ ring gauge cigars level",
    "specs": [
      "Deep wind-resistant polished stainless steel bowl (holds a full evening of ash)",
      "4 wide stainless stirrups hold 80+ ring gauge cigars level",
      "Heatproof & easy wipe-clean"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Ashtray_I.JPG/960px-Ashtray_I.JPG",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ashtray_I.JPG",
    "imageLicense": "Public domain",
    "imageCredit": "KF at English Wikipedia"
  },
  {
    "id": "COLIBRI-QUASAR-ASH",
    "code": "COLIBRI-QUASAR-ASH",
    "brand": "Colibri",
    "category": "ashtrays",
    "categoryLabel": "Ashtrays",
    "name": "Colibri Quasar Geometric Cast-Metal Cigar Ashtray",
    "msrp": 135.0,
    "price": 155,
    "badge": "GALLERY PIECE",
    "badgeClass": "badge-limited",
    "finish": "Colibri Authentic",
    "desc": "Architectural 3D multi-faceted single-piece cast metal alloy ashtray. Matte black / anthracite finish",
    "specs": [
      "Architectural 3D multi-faceted single-piece cast metal alloy ashtray",
      "Matte black / anthracite finish",
      "Non-slip melamine base pads",
      "Heavyweight lounge centerpiece"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Jerzy_Jenkner_ashtray.jpg/960px-Jerzy_Jenkner_ashtray.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Jerzy_Jenkner_ashtray.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Adrian Tync"
  },
  {
    "id": "VISOL-CRYSTAL-ASH",
    "code": "VISOL-CRYSTAL-ASH",
    "brand": "Visol",
    "category": "ashtrays",
    "categoryLabel": "Ashtrays",
    "name": "Visol Heavy Cut Lead-Free Crystal Cigar Ashtray",
    "msrp": 44.99,
    "price": 54,
    "badge": "VISOL",
    "badgeClass": "badge-new",
    "finish": "Visol Authentic",
    "desc": "Thick precision-beveled optical lead-free crystal. Deep center ash basin & polished wide-gauge cigar rests",
    "specs": [
      "Thick precision-beveled optical lead-free crystal",
      "Deep center ash basin & polished wide-gauge cigar rests",
      "Gift-boxed for desk or lounge"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2025-02-28_Pressed_Glass_Ashtray_Borisov_1920_%D0%91%D0%BE%D1%80%D0%B8%D1%81%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%A5%D1%80%D1%83%D1%81%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%97%D0%B0%D0%B2%D0%BE%D0%B4_%D0%9F%D0%B5%D0%BF%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D0%B0.jpg/960px-2025-02-28_Pressed_Glass_Ashtray_Borisov_1920_%D0%91%D0%BE%D1%80%D0%B8%D1%81%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%A5%D1%80%D1%83%D1%81%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%97%D0%B0%D0%B2%D0%BE%D0%B4_%D0%9F%D0%B5%D0%BF%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D0%B0.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:2025-02-28_Pressed_Glass_Ashtray_Borisov_1920_%D0%91%D0%BE%D1%80%D0%B8%D1%81%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%A5%D1%80%D1%83%D1%81%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%97%D0%B0%D0%B2%D0%BE%D0%B4_%D0%9F%D0%B5%D0%BF%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D0%B0.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "Tess Mattew"
  },
  {
    "id": "XIKAR-TRV-5",
    "code": "XIKAR-TRV-5",
    "brand": "Xikar",
    "category": "vaults",
    "categoryLabel": "Cases & Humidors",
    "name": "Xikar 5-Cigar Crushproof Airtight Travel Humidor",
    "msrp": 34.99,
    "price": 44,
    "badge": "XIKAR",
    "badgeClass": "badge-new",
    "finish": "Xikar Authentic",
    "desc": "Crushproof molded ABS plastic shell. Silicone O-ring watertight/airtight seal",
    "specs": [
      "Crushproof molded ABS plastic shell",
      "Silicone O-ring watertight/airtight seal",
      "High-density urethane foam cradles 5 Toro/Churchill cigars",
      "Locking clasps (8.5\" × 4.5\" × 2.0\")"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Cigar_humidor_%28361678115%29.jpg/960px-Cigar_humidor_%28361678115%29.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Cigar_humidor_(361678115).jpg",
    "imageLicense": "CC BY 2.0",
    "imageCredit": "Jungle Jim's International Market from FAIRFIELD, USA"
  },
  {
    "id": "VISOL-CF-3",
    "code": "VISOL-CF-3",
    "brand": "Visol",
    "category": "vaults",
    "categoryLabel": "Cases & Humidors",
    "name": "Visol Night II Telescoping Carbon-Fiber 3-Cigar Case",
    "msrp": 79.99,
    "price": 92,
    "badge": "VISOL",
    "badgeClass": "badge-new",
    "finish": "Visol Authentic",
    "desc": "Genuine 3K cross-woven carbon fiber crushproof exterior. Airtight telescoping cap adjusts to cigar length",
    "specs": [
      "Genuine 3K cross-woven carbon fiber crushproof exterior",
      "Airtight telescoping cap adjusts to cigar length",
      "Holds 3 cigars up to 60 ring gauge"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Cigar_tube_and_cutter.jpg/960px-Cigar_tube_and_cutter.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Cigar_tube_and_cutter.jpg",
    "imageLicense": "CC BY-SA 3.0",
    "imageCredit": "Wikimedia Commons Contributor"
  },
  {
    "id": "SCS-MED-4PC",
    "code": "SCS-MED-4PC",
    "brand": "Santa Cruz Shredder",
    "category": "accessories",
    "categoryLabel": "Rolling & Herb Accessories",
    "name": "Santa Cruz Shredder Medium 4-Piece Anodized Grinder",
    "msrp": 38.0,
    "price": 46,
    "badge": "SANTA CRUZ SHREDDER",
    "badgeClass": "badge-new",
    "finish": "Santa Cruz Shredder Authentic",
    "desc": "Medical-grade ultrasonically cleansed anodized aluminum. 2.125\" (54mm) diameter",
    "specs": [
      "Medical-grade ultrasonically cleansed anodized aluminum",
      "2.125\" (54mm) diameter",
      "Rare-earth neodymium magnet lid, knurled grip, stainless micron screen & pollen chamber",
      "Made in USA"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Gears-Store-herb-grinder.jpg/960px-Gears-Store-herb-grinder.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Gears-Store-herb-grinder.jpg",
    "imageLicense": "CC BY-SA 4.0",
    "imageCredit": "2ndCapricorn"
  },
  {
    "id": "ZIPPO-LPCB",
    "code": "ZIPPO-LPCB",
    "brand": "Zippo",
    "category": "vaults",
    "categoryLabel": "Cases & Humidors",
    "name": "Zippo Genuine Saddle Leather Belt Pouch (#LPCB)",
    "msrp": 19.95,
    "price": 25,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "100% genuine black cowhide leather holster. Heavy-duty metal press-stud snap flap & wide belt loop (fits belts up to 2\")",
    "specs": [
      "100% genuine black cowhide leather holster",
      "Heavy-duty metal press-stud snap flap & wide belt loop (fits belts up to 2\")",
      "Molded for all standard Zippo pocket lighters"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Romeo_Y_Julieta_Cigar_Case.jpg/960px-Romeo_Y_Julieta_Cigar_Case.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Romeo_Y_Julieta_Cigar_Case.jpg",
    "imageLicense": "CC BY-SA 3.0",
    "imageCredit": "Xynorath"
  },
  {
    "id": "ZIPPO-MAINT-KIT",
    "code": "ZIPPO-MAINT-KIT",
    "brand": "Zippo",
    "category": "accessories",
    "categoryLabel": "Maintenance & Spares",
    "name": "Zippo Genuine Service Kit (#2406N 6-Flint Dispenser + #2425 Wick)",
    "msrp": 4.95,
    "price": 9,
    "badge": "ZIPPO",
    "badgeClass": "badge-new",
    "finish": "Zippo Authentic",
    "desc": "Includes genuine Zippo #2406N rotary dispenser card (6 ferrocerium flints) + #2425 100mm copper-interwoven replacement wick. Fits all fluid Zippo & IMCO lighters (non-flammable, ships anywhere)",
    "specs": [
      "Includes genuine Zippo #2406N rotary dispenser card (6 ferrocerium flints) + #2425 100mm copper-interwoven replacement wick",
      "Fits all fluid Zippo & IMCO lighters (non-flammable, ships anywhere)"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Ferrocerium.jpg/960px-Ferrocerium.jpg",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ferrocerium.jpg",
    "imageLicense": "CC BY 2.0",
    "imageCredit": "tom_bullock"
  }
];

  // 6. Web Audio API Tactile Sound FX
  let audioCtx = null;
  function initAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
  }

  function playMetallicClick() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.06);
    } catch (_) {}
  }

  function playFlameWhoosh() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const bufferSize = Math.floor(audioCtx.sampleRate * 0.28);
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(380, audioCtx.currentTime + 0.28);
      filter.Q.value = 3;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch (_) {}
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundOnIcon) soundOnIcon.classList.toggle('hidden', !soundEnabled);
      if (soundOffIcon) soundOffIcon.classList.toggle('hidden', soundEnabled);
      if (soundEnabled) {
        playMetallicClick();
        showToast('Sound Enabled', 'Tactile audio feedback active.');
      } else {
        showToast('Sound Muted', 'Audio feedback disabled.');
      }
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(title, message) {
    if (!toastEl) return;
    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  // Drawer helpers
  function openDrawer() {
    playMetallicClick();
    cartDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    playMetallicClick();
    cartDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  if (openCartBtn) openCartBtn.addEventListener('click', openDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  function addItemToCart(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;
    const existing = cart.find((item) => item.id === p.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: p.id,
        name: p.name,
        price: p.price,
        qty: 1,
        finish: p.brand,
        image: p.image
      });
    }
    saveCart();
    renderCart();
    showToast('Object Reserved', `${p.name} added to reservation.`);
    openDrawer();
  }

  // Bind Hero Reserve button
  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      playMetallicClick();
      addItemToCart(btn.dataset.id);
    });
  });

  // Render Cart Drawer using v2 styles.css classes
  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
    if (cartTotalEl) cartTotalEl.textContent = `$${totalPrice}`;

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">No objects reserved yet.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <img class="cart-item-image" src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">
              <span>SKU: ${item.id}</span>
              <span>Qty: ${item.qty}</span>
            </div>
            <div class="cart-item-price">$${item.price * item.qty}</div>
          </div>
          <button class="cart-item-remove" data-index="${idx}" type="button">Remove</button>
        </div>
      `
      )
      .join('');

    cartItemsEl.querySelectorAll('.cart-item-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        playMetallicClick();
        cart.splice(Number(btn.dataset.index), 1);
        saveCart();
        renderCart();
      });
    });
  }

  // Render 30 Real Products Grid using v2 styles.css classes
  const productGrid = document.getElementById('productGrid');
  function renderCatalog(filterCategory = 'all') {
    if (!productGrid) return;
    const filtered =
      filterCategory === 'all'
        ? products
        : products.filter((p) => p.category === filterCategory);

    productGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" data-category="${p.category}" role="listitem">
        <div class="product-visual">
          <span class="product-badge ${p.badgeClass}">${p.badge}</span>
          <img class="product-image loaded" src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="product-overlay">
            <button class="btn btn-primary btn-sm btn-quick-view" data-inspect-id="${p.id}" type="button">Inspect Specs</button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category">${p.code} // ${p.brand}</span>
            <span class="product-stock">IN ALLOCATION</span>
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-specs">
            <span>MSRP: $${p.msrp.toFixed(2)}</span>
            <span>${p.specs[0]}</span>
          </div>
          <div class="product-footer">
            <div class="product-price">
              <span class="price-currency">$</span>
              <span class="price-value">${p.price}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-sm btn-outline inspect-trigger" data-inspect-id="${p.id}" type="button">Specs</button>
              <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${p.id}" type="button">Reserve</button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    productGrid.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playMetallicClick();
        addItemToCart(btn.dataset.id);
      });
    });

    productGrid.querySelectorAll('[data-inspect-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openInspector(btn.dataset.inspectId);
      });
    });
  }

  // Filter Pills
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playMetallicClick();
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  });

  renderCatalog('all');
  renderCart();

  // Hero Flick Flame Demo
  const flickLighterBtn = document.getElementById('flickLighterBtn');
  const heroFlameGlow = document.getElementById('heroFlameGlow');
  if (flickLighterBtn && heroFlameGlow) {
    flickLighterBtn.addEventListener('click', () => {
      playFlameWhoosh();
      heroFlameGlow.classList.toggle('hidden');
      const isLit = !heroFlameGlow.classList.contains('hidden');
      flickLighterBtn.querySelector('span').textContent = isLit ? 'Extinguish Flame' : 'Flick Flame';
      showToast(isLit ? 'Ignition Active' : 'Flame Extinguished', isLit ? 'Windproof flame ignited.' : 'Cap closed.');
    });
  }

  // Live Laser Engraving Studio + Font Selector
  const liveEngraveInput = document.getElementById('liveEngraveInput');
  const applyEngraveBtn = document.getElementById('applyEngraveBtn');
  const livePreviewSvgText = document.getElementById('livePreviewSvgText');
  const heroEngravingDisplay = document.getElementById('heroEngravingDisplay');
  const cartEngraveInput = document.getElementById('engraveText');

  function updateEngravingText(text) {
    const cleanText = text.trim() ? text.trim().toUpperCase() : 'OBSIDIAN 001';
    if (livePreviewSvgText) livePreviewSvgText.textContent = cleanText;
    if (heroEngravingDisplay) heroEngravingDisplay.textContent = cleanText;
    if (cartEngraveInput) cartEngraveInput.value = cleanText;
  }

  if (liveEngraveInput) {
    liveEngraveInput.addEventListener('input', (e) => updateEngravingText(e.target.value));
  }
  if (applyEngraveBtn) {
    applyEngraveBtn.addEventListener('click', () => {
      playMetallicClick();
      showToast('Engraving Applied', `Engraving set to "${liveEngraveInput.value || 'OBSIDIAN 001'}"`);
    });
  }

  const fontMap = {
    serif: "'Cinzel', serif",
    sans: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
    script: "'Dancing Script', cursive"
  };
  document.querySelectorAll('.font-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      playMetallicClick();
      document.querySelectorAll('.font-option').forEach((b) => b.classList.remove('active'));
      opt.classList.add('active');
      const f = opt.dataset.font;
      if (livePreviewSvgText && fontMap[f]) {
        livePreviewSvgText.setAttribute('font-family', fontMap[f]);
        livePreviewSvgText.className.baseVal = `preview-engraving-text font-${f}`;
      }
    });
  });

  // Product Inspection Modal (v2 styles.css classes + Licensed Photo + Attribution)
  const inspectModal = document.getElementById('inspectModal');
  const inspectModalBackdrop = document.getElementById('inspectModalBackdrop');
  const closeInspectModalBtn = document.getElementById('closeInspectModalBtn');
  const inspectModalBody = document.getElementById('inspectModalBody');

  function openInspector(productId) {
    playMetallicClick();
    const p = products.find((item) => item.id === productId);
    if (!p || !inspectModalBody) return;

    inspectModalBody.innerHTML = `
      <div class="modal-visual">
        <img class="modal-product-img" src="${p.image}" alt="${p.name}" />
      </div>
      <div class="modal-info">
        <div class="modal-code">${p.code} // ${p.brand.toUpperCase()} &bull; ${p.categoryLabel.toUpperCase()}</div>
        <h2 id="modalTitle">${p.name}</h2>
        <div class="modal-price">$${p.price} <span class="price-original" style="font-size:0.9rem;">MSRP $${p.msrp.toFixed(2)}</span></div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-specs">
          ${p.specs.map((spec) => `<span>${spec}</span>`).join('')}
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-full modal-reserve-btn" data-id="${p.id}" type="button">
            Reserve This Object ($${p.price})
          </button>
        </div>
        <p class="image-credit-note">
          Licensed Photo (${p.imageLicense}) &mdash; ${p.imageCredit} via
          <a href="${p.imageSource}" target="_blank" rel="noopener">Wikimedia Commons</a>.
        </p>
      </div>
    `;

    const modalAddBtn = inspectModalBody.querySelector('.modal-reserve-btn');
    if (modalAddBtn) {
      modalAddBtn.addEventListener('click', () => {
        closeInspectorModal();
        addItemToCart(p.id);
      });
    }

    inspectModal.classList.add('open');
    inspectModalBackdrop.classList.add('open');
    inspectModal.setAttribute('aria-hidden', 'false');
  }

  function closeInspectorModal() {
    playMetallicClick();
    inspectModal.classList.remove('open');
    inspectModalBackdrop.classList.remove('open');
    inspectModal.setAttribute('aria-hidden', 'true');
  }

  if (closeInspectModalBtn) closeInspectModalBtn.addEventListener('click', closeInspectorModal);
  if (inspectModalBackdrop) inspectModalBackdrop.addEventListener('click', closeInspectorModal);

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((qBtn) => {
    qBtn.addEventListener('click', () => {
      playMetallicClick();
      const item = qBtn.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // Newsletter CTA form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      playMetallicClick();
      showToast('Priority Access Reserved', 'You are on the Collection 002 waitlist.');
      newsletterForm.reset();
    });
  }

  // Checkout Form & WhatsApp / Whish Money Confirmation (+961 71 875 240)
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      playMetallicClick();

      if (cart.length === 0) {
        orderConfirmation.textContent = 'Please reserve at least one object first.';
        orderConfirmation.className = 'checkout-success';
        orderConfirmation.classList.remove('hidden');
        return;
      }

      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const city = document.getElementById('custCity').value.trim();
      const engrave = document.getElementById('engraveText').value.trim() || 'Standard';
      const method = document.getElementById('paymentMethod').value;
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const summary = cart.map((i) => `${i.name} [${i.id}] (x${i.qty})`).join(', ');
      const refCode = `VANTA-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

      const escapeHtml = (str) =>
        str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      const safeName = escapeHtml(name);
      const safeCity = escapeHtml(city);

      const whishNotice = method.includes('Whish')
        ? `<br/><br/><strong>Whish Money Instructions:</strong> Send <strong>$${total}</strong> to Whish number <code>+961 71 875 240</code> with note <code>${refCode}</code>, then send the transfer screenshot on WhatsApp.`
        : method.includes('Delivery')
        ? `<br/><br/><strong>Cash on Delivery:</strong> Dispatched to <strong>${safeCity}</strong> within 7–10 days. Have exact cash ready upon courier arrival.`
        : `<br/><br/><strong>International Pre-Order:</strong> We will confirm unfueled tracked airmail shipping & payment instructions via WhatsApp/email.`;

      const waText = encodeURIComponent(
        `VANTA RESERVATION [${refCode}]

Customer: ${name}
Phone: ${phone}
City/Country: ${city}
Payment: ${method}
Custom Engraving: ${engrave}

Objects:
${summary}

Total: $${total}`
      );

      orderConfirmation.className = 'checkout-success';
      orderConfirmation.innerHTML = `
        <strong>&check; RESERVATION LOGGED (${refCode})</strong><br/>
        Thank you, ${safeName}. Your reservation for <em>${summary}</em> ($${total}) via <strong>${method}</strong> to ${safeCity} is ready.${whishNotice}
        <br/><br/>
        <a href="https://wa.me/96171875240?text=${waText}" target="_blank" rel="noopener" class="btn btn-primary btn-full btn-glow">
          <span>Open WhatsApp (+961 71 875 240)</span>
        </a>
      `;
      orderConfirmation.classList.remove('hidden');
      showToast('Reservation Confirmed', `Order ${refCode} ready for WhatsApp.`);

      cart.length = 0;
      saveCart();
      renderCart();
    });
  }
});

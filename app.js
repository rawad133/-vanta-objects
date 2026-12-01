/* ==========================================================================
   VANTA // Dark Luxury Smoking Accessories & Objects Beyond Ordinary
   Interactive Logic, 30-SKU Product Catalog, Laser Engraving Studio,
   Web Audio API Tactile Feedback, and Reservation Drawer.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // State
  const cart = [];
  let soundEnabled = true;

  // DOM Elements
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
  const soundOnIcon = soundToggleBtn.querySelector('.sound-on');
  const soundOffIcon = soundToggleBtn.querySelector('.sound-off');

  // Toast Notification Elements
  const toastEl = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMsg = document.getElementById('toastMsg');

  // 30-SKU Master Catalog Data
  const products = [
    // --- Lighters & Torches (1-8) ---
    {
      id: 'sku-01',
      category: 'lighters',
      name: 'VANTA Obsidian Dual Jet',
      code: 'VNT-LGH-01',
      price: 28,
      badge: 'FLAGSHIP',
      finish: 'Matte Obsidian',
      desc: 'Brushed-silver and matte-black refillable dual-flame metal lighter with airtight fuel chamber.',
      specs: ['Material: Aerospace Zinc Alloy + Titanium PVD', 'Ignition: Dual Windproof Jet', 'Weight: 142g', 'Refillable Butane']
    },
    {
      id: 'sku-02',
      category: 'lighters',
      name: 'Titanium Armor Pocket Torch',
      code: 'VNT-LGH-02',
      price: 36,
      badge: 'LIMITED 100',
      finish: 'Brushed Titanium',
      desc: 'High-altitude quad-jet flame torch featuring a fuel sight window and bottom flame adjuster.',
      specs: ['Material: Grade 5 Titanium Alloy', 'Jets: Quad Windproof Flame', 'Weight: 165g', 'Integrated Punch']
    },
    {
      id: 'sku-03',
      category: 'lighters',
      name: 'Monolith Soft Flame Zippo',
      code: 'VNT-LGH-03',
      price: 32,
      badge: 'BESTSELLER',
      finish: 'Obsidian PVD',
      desc: 'Classic hinge-click armor shell engineered with soft amber flame insert for pipe and cigar ritual.',
      specs: ['Material: Solid Brass Shell', 'Finish: PVD Obsidian Black', 'Weight: 155g', 'Wind Armor Windguard']
    },
    {
      id: 'sku-04',
      category: 'lighters',
      name: 'Gilded Edge Executive Lighter',
      code: 'VNT-LGH-04',
      price: 45,
      badge: 'EXCLUSIVE',
      finish: '24K Gold & Obsidian',
      desc: 'Two-tone contrast edition featuring hand-polished 24K gold bezels on matte obsidian housing.',
      specs: ['Accents: 24K Solid Gold Electroplate', 'Ignition: Piezo Jet', 'Weight: 148g', 'Numbered Serial Engraved']
    },
    {
      id: 'sku-05',
      category: 'lighters',
      name: 'Alpine Frost Slim Torch',
      code: 'VNT-LGH-05',
      price: 30,
      badge: 'NEW',
      finish: 'Brushed Silver',
      desc: 'Sleek ergonomic pocket torch designed for effortless one-handed ignition in alpine winds.',
      specs: ['Material: Anodized Aircraft Aluminum', 'Profile: Ultra-Slim 11mm', 'Weight: 110g']
    },
    {
      id: 'sku-06',
      category: 'lighters',
      name: 'Tactical Matte Gunmetal Jet',
      code: 'VNT-LGH-06',
      price: 34,
      badge: 'POPULAR',
      finish: 'Gunmetal Gray',
      desc: 'Ruggedized tactical matte finish with ribbed grip channels and oversized fuel regulator.',
      specs: ['Finish: Cerakote Gunmetal', 'Ignition: Triple Jet', 'Weight: 172g']
    },
    {
      id: 'sku-07',
      category: 'lighters',
      name: 'Vintage Brass Heritage Lighter',
      code: 'VNT-LGH-07',
      price: 38,
      badge: 'HERITAGE',
      finish: 'Raw Polished Brass',
      desc: 'Uncoated solid raw brass designed to develop a bespoke living patina over years of daily handling.',
      specs: ['Material: Solid Raw Brass', 'Patina: Living Finish', 'Weight: 160g']
    },
    {
      id: 'sku-08',
      category: 'lighters',
      name: 'Nocturne Stealth Black Torch',
      code: 'VNT-LGH-08',
      price: 40,
      badge: 'STEALTH',
      finish: 'Ultra-Matte Black',
      desc: 'Absorbs 99% of ambient light. Features a hidden ignition safety port and pressurized fuel tank.',
      specs: ['Coating: VantaBlack Nano-PVD', 'Jets: Dual Angle Jet', 'Weight: 138g']
    },

    // --- Cutters & Blades (9-16) ---
    {
      id: 'sku-09',
      category: 'cutters',
      name: 'VANTA Stainless Cigar Cutter',
      code: 'VNT-CTR-01',
      price: 24,
      badge: 'ESSENTIAL',
      finish: 'Obsidian PVD',
      desc: 'Precision double-blade guillotine cutter crafted with self-sharpening 440C stainless steel.',
      specs: ['Blades: Dual 440C Hardened Stainless', 'Capacity: Up to 60 Ring Gauge', 'Spring Release']
    },
    {
      id: 'sku-10',
      category: 'cutters',
      name: 'Titanium V-Cut Precision Blade',
      code: 'VNT-CTR-02',
      price: 35,
      badge: 'PRO CHOICE',
      finish: 'Brushed Titanium',
      desc: 'Inverted German steel V-cut blade creates a clean wedge for optimal draw without cap fracturing.',
      specs: ['Blade: German Surgical Steel', 'Angle: 60-Degree Wedge', 'Housing: Solid Titanium']
    },
    {
      id: 'sku-11',
      category: 'cutters',
      name: 'Gold-Accent Cigar Scissors',
      code: 'VNT-CTR-03',
      price: 55,
      badge: 'LUXURY',
      finish: 'Gold & Obsidian',
      desc: 'Ergonomic finger-loop cigar scissors offering surgical precision and vintage ceremonial flair.',
      specs: ['Material: Forged Stainless + Gold Trim', 'Length: 120mm', 'Includes Leather Sheath']
    },
    {
      id: 'sku-12',
      category: 'cutters',
      name: 'Bullet Punch & Draw Tool',
      code: 'VNT-CTR-04',
      price: 20,
      badge: 'COMPACT',
      finish: 'Matte Obsidian',
      desc: 'Keychain-ready dual-size screw punch and airflow draw enhancement needle.',
      specs: ['Sizes: 7mm & 9mm Punch', 'Needle: Stainless Airflow Rod', 'Weight: 45g']
    },
    {
      id: 'sku-13',
      category: 'cutters',
      name: 'Surgical Oval Cutter',
      code: 'VNT-CTR-05',
      price: 29,
      badge: 'NEW',
      finish: 'Gunmetal Gray',
      desc: 'Unique oval aperture cutter for torpedo and box-pressed formats.',
      specs: ['Aperture: Oval Contour', 'Blade: Hollow Ground Steel', 'Weight: 95g']
    },
    {
      id: 'sku-14',
      category: 'cutters',
      name: 'Heavyweight Tabletop Cutter',
      code: 'VNT-CTR-06',
      price: 68,
      badge: 'COLLECTOR',
      finish: 'Solid Obsidian Monolith',
      desc: 'Desk-mounted guillotine with weighted lever action and magnetic blade lock.',
      specs: ['Base Weight: 950g', 'Blade: Interchangeable 440C', 'Desk Stand Included']
    },
    {
      id: 'sku-15',
      category: 'cutters',
      name: 'Carbon Fiber Double Blade',
      code: 'VNT-CTR-07',
      price: 42,
      badge: 'MODERN',
      finish: 'Forged Carbon & Steel',
      desc: 'Aerospace forged carbon fiber inlay over a featherlight titanium chassis.',
      specs: ['Inlay: Real Forged Carbon Fiber', 'Weight: 72g', 'Self-Sharpening Edge']
    },
    {
      id: 'sku-16',
      category: 'cutters',
      name: 'Minimalist Cigar Punch Ring',
      code: 'VNT-CTR-08',
      price: 22,
      badge: 'DISCREET',
      finish: 'Brushed Silver',
      desc: 'Wearable finger ring incorporating a razor-sharp twist-out punch mechanism.',
      specs: ['Ring Sizes: Adjustable', 'Punch Diameter: 8mm', 'Weight: 32g']
    },

    // --- Ashtrays & Monoliths (17-22) ---
    {
      id: 'sku-17',
      category: 'ashtrays',
      name: 'VANTA Monolith Ashtray',
      code: 'VNT-ASH-01',
      price: 32,
      badge: 'SIGNATURE',
      finish: 'Anodized Aluminum',
      desc: 'Heavyweight solid anodized aluminum monolith designed with 4 precision-milled rests.',
      specs: ['Weight: 680g Solid Block', 'Rests: 4 Cigar Grooves', 'Silicone Acoustic Base']
    },
    {
      id: 'sku-18',
      category: 'ashtrays',
      name: 'Obsidian Deep Basin Ashtray',
      code: 'VNT-ASH-02',
      price: 48,
      badge: 'EXCLUSIVE',
      finish: 'Matte Obsidian Ceramic',
      desc: 'Deep ash receptacle with removable stainless center pillar and wind-resistant basin.',
      specs: ['Material: High-Temp Ceramic + Steel', 'Diameter: 160mm', 'Easy Clean Basin']
    },
    {
      id: 'sku-19',
      category: 'ashtrays',
      name: 'Titanium Travel Ashtray Pod',
      code: 'VNT-ASH-03',
      price: 38,
      badge: 'PORTABLE',
      finish: 'Brushed Titanium',
      desc: 'Screw-top airtight pocket pod with internal snuffer and ash containment chamber.',
      specs: ['Airtight O-Ring Seal', 'Weight: 210g', 'Carabiner Attachment']
    },
    {
      id: 'sku-20',
      category: 'ashtrays',
      name: 'Walnut & Obsidian Tray',
      code: 'VNT-ASH-04',
      price: 65,
      badge: 'ARTISAN',
      finish: 'American Walnut & PVD',
      desc: 'Hand-selected black walnut wood tray paired with removable magnetic obsidian rest.',
      specs: ['Wood: Certified Black Walnut', 'Insert: Magnetic Obsidian Alloy', 'Dimensions: 240x160mm']
    },
    {
      id: 'sku-21',
      category: 'ashtrays',
      name: 'Concrete Brutalist Monolith',
      code: 'VNT-ASH-05',
      price: 42,
      badge: 'BRUTALIST',
      finish: 'Architectural Slate Grey',
      desc: 'Hand-cast architectural fiber-reinforced concrete sealed with waterproof matte resin.',
      specs: ['Weight: 850g', 'Finish: Sealed Matte Concrete', 'Cork Base Padding']
    },
    {
      id: 'sku-22',
      category: 'ashtrays',
      name: 'Crystal Glass Dark Prism',
      code: 'VNT-ASH-06',
      price: 52,
      badge: 'PRISM',
      finish: 'Smoked Obsidian Crystal',
      desc: 'Optically clear smoked heavy crystal refracting light through geometric facets.',
      specs: ['Material: Optical Grade K9 Crystal', 'Weight: 1.1kg', 'Hand Polished Facets']
    },

    // --- Storage & Vaults (23-26) ---
    {
      id: 'sku-23',
      category: 'vaults',
      name: 'VANTA Waterproof Match Vault',
      code: 'VNT-VLT-01',
      price: 18,
      badge: 'ESSENTIAL',
      finish: 'Obsidian Brass',
      desc: 'O-ring sealed waterproof brass and obsidian tube with 25 long-stem cedar matches.',
      specs: ['Waterproof O-Ring', 'Includes 25 Cedar Matches', 'Bottom Strike Pad']
    },
    {
      id: 'sku-24',
      category: 'vaults',
      name: 'Airtight Travel Humidor Case',
      code: 'VNT-VLT-02',
      price: 58,
      badge: 'PROTECTION',
      finish: 'Crushproof Polymer & Foam',
      desc: 'Crushproof 5-cigar travel vault with integrated humidification disc and pressure valve.',
      specs: ['Capacity: 5 Cigars', 'Rating: IP67 Waterproof & Crushproof', 'Includes Humidifier']
    },
    {
      id: 'sku-25',
      category: 'vaults',
      name: 'Titanium Stash Cylinder',
      code: 'VNT-VLT-03',
      price: 34,
      badge: 'STEALTH',
      finish: 'Brushed Titanium',
      desc: 'Smell-proof medical grade titanium canister with threaded locking cap and lanyard loop.',
      specs: ['Material: Grade 2 Titanium', 'Gasket: Odor-Lock Silicone', 'Length: 95mm']
    },
    {
      id: 'sku-26',
      category: 'vaults',
      name: 'Leather Travel Folio Case',
      code: 'VNT-VLT-04',
      price: 45,
      badge: 'LEATHER',
      finish: 'Italian Calfskin',
      desc: 'Padded Italian calfskin folio designed to hold lighter, cutter, and 3 cigars securely.',
      specs: ['Leather: 100% Full-Grain Calfskin', 'Magnetic Flap Closure', 'Velvet Lining']
    },

    // --- Leather & Accessories (27-30) ---
    {
      id: 'sku-27',
      category: 'accessories',
      name: 'VANTA Leather Lighter Holster',
      code: 'VNT-ACC-01',
      price: 22,
      badge: 'POPULAR',
      finish: 'Black Italian Calfskin',
      desc: 'Hand-stitched full-grain leather sleeve custom-molded to house your lighter on your belt.',
      specs: ['Leather: Full-Grain Waxed', 'Hardware: Titanium Snap', 'Belt Loop Mount']
    },
    {
      id: 'sku-28',
      category: 'accessories',
      name: 'Aromatic Cedar Spill Pack (50ct)',
      code: 'VNT-ACC-02',
      price: 15,
      badge: 'RITUAL',
      finish: 'Natural Spanish Cedar',
      desc: 'Pure Spanish cedar spills for clean, chemical-free lighting preserving flavor integrity.',
      specs: ['Count: 50 Spills', 'Wood: Authentic Spanish Cedar', 'Burn Time: 60s Each']
    },
    {
      id: 'sku-29',
      category: 'accessories',
      name: 'Ultra-Refined Butane Fuel (300ml)',
      code: 'VNT-ACC-03',
      price: 14,
      badge: 'MAINTENANCE',
      finish: 'Black Steel Canister',
      desc: '9x purified zero-impurity ultra-refined butane gas formulated to prevent jet valve clogs.',
      specs: ['Purity: 99.999% Zero Impurities', 'Volume: 300ml', 'Includes 5 Adapter Nozzles']
    },
    {
      id: 'sku-30',
      category: 'accessories',
      name: 'VANTA Collector Coin & Token',
      code: 'VNT-ACC-04',
      price: 25,
      badge: 'LIMITED',
      finish: 'Solid Antique Bronze',
      desc: 'Heavy commemorative membership coin stamped with the VANTA architectural crest and serial.',
      specs: ['Material: Solid Antique Bronze', 'Weight: 60g Heavyweight', 'Certificate Included']
    }
  ];

  // Web Audio API Sound Synthesizer
  let audioCtx = null;
  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
  }

  function playMetallicClick() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {}
  }

  function playFlameWhoosh() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const bufferSize = audioCtx.sampleRate * 0.3;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.3);
      filter.Q.value = 3;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start();
    } catch (e) {}
  }

  // Sound Toggle Handler
  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      soundOnIcon.classList.remove('hidden');
      soundOffIcon.classList.add('hidden');
      showToast('Sound Enabled', 'Tactile audio feedback activated.');
      playMetallicClick();
    } else {
      soundOnIcon.classList.add('hidden');
      soundOffIcon.classList.remove('hidden');
      showToast('Sound Muted', 'Audio feedback disabled.');
    }
  });

  // Toast System
  let toastTimer = null;
  function showToast(title, message) {
    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  // Drawer Controls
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

  openCartBtn.addEventListener('click', openDrawer);
  closeCartBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  // Render Product Catalog Grid (30 Items)
  const productGrid = document.getElementById('productGrid');
  function renderCatalog(filterCategory = 'all') {
    if (!productGrid) return;

    const filtered = filterCategory === 'all'
      ? products
      : products.filter(p => p.category === filterCategory);

    productGrid.innerHTML = filtered.map(p => `
      <div class="card product-card" data-category="${p.category}">
        <div class="card-visual">
          <span class="badge ${p.badge.includes('LIMIT') || p.badge.includes('EXCLUSIVE') ? 'badge-limited' : 'badge-hero'}">${p.badge}</span>
          <span class="card-finish-indicator" title="${p.finish}"></span>
          <div class="visual-svg-container">
            <svg class="card-svg" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="55" y="110" width="90" height="135" rx="8" fill="url(#metalGradObsidian)" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/>
              <path d="M55 106 C55 85, 145 85, 145 106 L145 110 L55 110 Z" fill="url(#metalGradObsidian)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
              <line x1="55" y1="110" x2="145" y2="110" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
              <rect x="78" y="70" width="44" height="24" fill="#0A0C0E" stroke="#4A505B" stroke-width="1"/>
              <circle cx="88" cy="82" r="3" fill="#6B7280"/>
              <circle cx="100" cy="82" r="3" fill="#6B7280"/>
              <circle cx="112" cy="82" r="3" fill="#6B7280"/>
              <text x="100" y="170" fill="rgba(255,255,255,0.6)" font-family="Syne, sans-serif" font-size="10" font-weight="700" letter-spacing="3" text-anchor="middle">VANTA</text>
              <text x="100" y="190" fill="#D4AF37" font-family="'JetBrains Mono', monospace" font-size="7" letter-spacing="1" text-anchor="middle">${p.code}</text>
            </svg>
          </div>
          <div class="card-overlay-actions">
            <button class="btn-inspect" data-inspect-id="${p.id}">Inspect Object</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${p.code}</span>
            <span class="card-stock">IN ALLOCATION</span>
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="card-specs-mini">
            <span>• Finish: ${p.finish}</span>
            <span>• ${p.specs[0]}</span>
          </div>
          <div class="card-footer">
            <div class="price-block">
              <span class="price-currency">$</span>
              <span class="price-value">${p.price}</span>
            </div>
            <div class="card-btn-group">
              <button class="btn btn-sm btn-ghost inspect-trigger" data-inspect-id="${p.id}">Specs</button>
              <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-finish="${p.finish}">
                Reserve
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    bindCardEvents();
  }

  // Cart & Reservation Render
  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = `$${totalPrice}`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="empty-msg">No objects reserved yet.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${item.name} &times; ${item.qty}</div>
            <div class="cart-item-sub">Finish: ${item.finish} | $${item.price * item.qty}</div>
          </div>
          <button class="remove-btn" data-index="${idx}">Remove</button>
        </div>
      `
      )
      .join('');

    document.querySelectorAll('.remove-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        playMetallicClick();
        const idx = Number(e.target.dataset.index);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  function bindCardEvents() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playMetallicClick();
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        const finish = btn.dataset.finish;

        const existing = cart.find((item) => item.id === id && item.finish === finish);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({ id, name, price, qty: 1, finish });
        }

        renderCart();
        showToast('Object Reserved', `${name} added to reservation.`);
        openDrawer();
      });
    });

    // Inspect buttons
    document.querySelectorAll('[data-inspect-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const prodId = btn.dataset.inspectId;
        openInspector(prodId);
      });
    });
  }

  // Filtering Controls
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playMetallicClick();
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  });

  // Initial render
  renderCatalog('all');

  // Hero Lighter Flick Flame Interactive Demo
  const flickLighterBtn = document.getElementById('flickLighterBtn');
  const heroFlameGlow = document.getElementById('heroFlameGlow');
  if (flickLighterBtn && heroFlameGlow) {
    flickLighterBtn.addEventListener('click', () => {
      playFlameWhoosh();
      heroFlameGlow.classList.toggle('hidden');
      if (!heroFlameGlow.classList.contains('hidden')) {
        flickLighterBtn.querySelector('span').textContent = 'Extinguish Flame';
        showToast('Ignition Active', 'VANTA dual jet flame ignited.');
      } else {
        flickLighterBtn.querySelector('span').textContent = 'Flick Flame';
        showToast('Flame Extinguished', 'Safety cap secured.');
      }
    });
  }

  // Live Engraving Studio Sync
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
    liveEngraveInput.addEventListener('input', (e) => {
      updateEngravingText(e.target.value);
    });
  }

  if (applyEngraveBtn) {
    applyEngraveBtn.addEventListener('click', () => {
      playMetallicClick();
      showToast('Engraving Applied', `Text updated to: "${liveEngraveInput.value}"`);
    });
  }

  // Inspection Modal
  const inspectModal = document.getElementById('inspectModal');
  const inspectModalBackdrop = document.getElementById('inspectModalBackdrop');
  const closeInspectModalBtn = document.getElementById('closeInspectModalBtn');
  const inspectModalBody = document.getElementById('inspectModalBody');

  function openInspector(productId) {
    playMetallicClick();
    const p = products.find(item => item.id === productId);
    if (!p) return;

    inspectModalBody.innerHTML = `
      <div class="modal-visual-col">
        <span class="badge badge-hero">${p.code}</span>
        <div style="font-family:'Syne',sans-serif; font-size: 2rem; font-weight:800; color:var(--gold); letter-spacing:0.1em; text-align:center; padding: 2rem;">
          VANTA<br/><span style="font-size:0.85rem; color:var(--silver); font-family:'JetBrains Mono',monospace;">${p.finish}</span>
        </div>
      </div>
      <div class="modal-info-col">
        <span class="eyebrow" style="margin-bottom:0;">COLLECTION 001 SPECIFICATION</span>
        <h3>${p.name}</h3>
        <div class="modal-price">$${p.price}</div>
        <p style="color:var(--silver); font-size:0.92rem; line-height:1.6;">${p.desc}</p>
        <div class="modal-specs-list">
          ${p.specs.map((spec) => `<span>&bull; ${spec}</span>`).join('')}
        </div>
        <button class="btn btn-primary btn-full modal-reserve-btn" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-finish="${p.finish}">
          Reserve This Object ($${p.price})
        </button>
      </div>
    `;

    const modalAddBtn = inspectModalBody.querySelector('.modal-reserve-btn');
    if (modalAddBtn) {
      modalAddBtn.addEventListener('click', () => {
        const id = modalAddBtn.dataset.id;
        const name = modalAddBtn.dataset.name;
        const price = Number(modalAddBtn.dataset.price);
        const finish = modalAddBtn.dataset.finish;

        const existing = cart.find((item) => item.id === id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({ id, name, price, qty: 1, finish });
        }

        renderCart();
        closeInspectorModal();
        showToast('Object Reserved', `${name} added to reservation.`);
        openDrawer();
      });
    }

    inspectModal.classList.add('open');
    inspectModalBackdrop.classList.add('open');
  }

  function closeInspectorModal() {
    playMetallicClick();
    inspectModal.classList.remove('open');
    inspectModalBackdrop.classList.remove('open');
  }

  closeInspectModalBtn.addEventListener('click', closeInspectorModal);
  inspectModalBackdrop.addEventListener('click', closeInspectorModal);

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((qBtn) => {
    qBtn.addEventListener('click', () => {
      playMetallicClick();
      const item = qBtn.parentElement;
      const wasActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
      if (!wasActive) {
        item.classList.add('active');
      }
    });
  });

  // Order Form & WhatsApp Checkout Submission
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    playMetallicClick();

    if (cart.length === 0) {
      orderConfirmation.textContent = 'Please add at least one object to reserve.';
      orderConfirmation.classList.remove('hidden');
      return;
    }

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const city = document.getElementById('custCity').value.trim();
    const engrave = document.getElementById('engraveText').value.trim() || 'Standard';
    const method = document.getElementById('paymentMethod').value;
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const summary = cart.map((i) => `${i.name} (x${i.qty} - ${i.finish})`).join(', ');

    const refCode = `VANTA-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    const escapeHtml = (str) =>
      str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const safeName = escapeHtml(name);
    const safeCity = escapeHtml(city);

    const whishNotice =
      method.includes('Whish')
        ? `<br/><br/><strong>Whish Money Instructions:</strong> Send <strong>$${total}</strong> to Whish number <code>+961 71 875 240</code> with note <code>${refCode}</code>, then send your transfer screenshot on WhatsApp.`
        : method.includes('Delivery')
        ? `<br/><br/><strong>Cash on Delivery:</strong> Your order will be dispatched to <strong>${safeCity}</strong>. Please have exact cash ready upon courier arrival.`
        : `<br/><br/><strong>International Pre-Order:</strong> Our concierge will email you secure payment and tracking links within 2 hours.`;

    const waText = encodeURIComponent(
      `🖤 VANTA RESERVATION [${refCode}]\n\nCustomer: ${name}\nPhone: ${phone}\nCity/Country: ${city}\nPayment: ${method}\nCustom Engraving: ${engrave}\n\nObjects:\n${summary}\n\nTotal: $${total}`
    );

    orderConfirmation.innerHTML = `
      <strong>&check; RESERVATION LOGGED (${refCode})</strong><br/>
      Thank you, ${safeName}. Your pre-order allocation for <em>${summary}</em> ($${total}) via <strong>${method}</strong> to ${safeCity} has been registered.${whishNotice}
      <br/><br/>
      <a href="https://wa.me/96171875240?text=${waText}" target="_blank" rel="noopener" class="btn btn-primary btn-full btn-glow" style="text-align:center; display:flex; justify-content:center; align-items:center; gap:0.5rem;">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
        <span>Send WhatsApp Order Confirmation</span>
      </a>
    `;
    orderConfirmation.classList.remove('hidden');
    showToast('Reservation Confirmed', `Order ${refCode} successfully logged.`);

    cart.length = 0;
    renderCart();
  });
});

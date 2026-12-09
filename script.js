// tema tailwind
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E63946',
          dark: '#C92A36',
          light: '#FF6B6B'
        },
        secondary: {
          DEFAULT: '#FFB703',
          dark: '#E0A000',
          light: '#FFD166'
        },
        cream: '#FAFAFA',
        dark: {
          DEFAULT: '#2B2B2B',
          muted: '#666666',
          light: '#3D3D3D'
        }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      }
    }
  }
};

// interaktif
document.addEventListener('DOMContentLoaded', () => {
  const WA_NUMBER = '6281573758518';
  const cart = [];

  // aturan potongan promo per porsi menu terkait
  const PROMOS = {
    'promo-paket': {
      label: 'Paket Kenyang Original',
      menuId: 'paket-ori',
      menuName: 'Paket Kenyang Original',
      discountPerItem: 4000
    },
    'promo-mozza': {
      label: 'Paket Kenyang Mozza',
      menuId: 'paket-mozza',
      menuName: 'Paket Kenyang Mozzarella',
      discountPerItem: 4000
    },
    'promo-matah': {
      label: 'Geprek Sambal Matah',
      menuId: 'menu-matah',
      menuName: 'Geprek Sambal Matah',
      discountPerItem: 2000
    }
  };

  const filterButtons = document.querySelectorAll('#menu-filters button');
  const menuCards = document.querySelectorAll('#menu article');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const navCartCountEl = document.getElementById('nav-cart-count');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDiscountRowEl = document.getElementById('cart-discount-row');
  const cartDiscountEl = document.getElementById('cart-discount');
  const cartTotalEl = document.getElementById('cart-total');
  const cartPromoSelect = document.getElementById('cart-promo');
  const promoHintEl = document.getElementById('promo-hint');
  const cartNoteInput = document.getElementById('cart-note');
  const waCheckoutBtn = document.getElementById('wa-checkout');

  const popupEl = document.getElementById('testimoni-popup');
  const popupTitle = document.getElementById('popup-title');
  const popupMessage = document.getElementById('popup-message');
  const popupClose = document.getElementById('popup-close');
  let popupTimer;

  function formatRupiah(angka) {
    return 'Rp ' + Number(angka).toLocaleString('id-ID');
  }

  function closePopup() {
    if (!popupEl) return;
    popupEl.classList.add('hidden');
    popupEl.classList.remove('flex');
  }

  function showPopup(title, message) {
    if (!popupEl) return;
    if (popupTitle) popupTitle.textContent = title;
    if (popupMessage) popupMessage.textContent = message;
    popupEl.classList.remove('hidden');
    popupEl.classList.add('flex');
    clearTimeout(popupTimer);
    popupTimer = setTimeout(closePopup, 4000);
  }

  if (popupClose) {
    popupClose.addEventListener('click', closePopup);
  }

  // 1. filter kategori menu
  function applyFilter(category) {
    filterButtons.forEach(b => {
      const active = b.dataset.filter === category;
      b.classList.toggle('bg-primary', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('shadow', active);
      b.classList.toggle('bg-white', !active);
      b.classList.toggle('text-dark', !active);
    });

    menuCards.forEach(card => {
      const categories = (card.dataset.category || '').split(' ');
      const show = category === 'all' || categories.includes(category);
      card.classList.toggle('hidden', !show);
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // link promo langsung menuju ke card menu terkait & aktifkan promo
  document.querySelectorAll('.promo-link').forEach(link => {
    link.addEventListener('click', () => {
      applyFilter('all');

      const promoId = link.dataset.promo || '';
      if (cartPromoSelect && promoId) {
        cartPromoSelect.value = promoId;
        updateSummaryAndWhatsApp();
        const promoInfo = PROMOS[promoId];
        if (promoInfo) {
          showPopup('Promo Diaktifkan!', `Promo ${promoInfo.label} dipilih. Tambahkan ${promoInfo.menuName} ke keranjang.`);
        }
      }

      const targetId = link.getAttribute('href');
      const targetCard = targetId ? document.querySelector(targetId) : null;
      if (targetCard) {
        targetCard.classList.add('menu-highlight');
        setTimeout(() => targetCard.classList.remove('menu-highlight'), 2000);
      }
    });
  });

  // 2. hitung promo, ringkasan pembayaran & format teks WhatsApp
  function calculateTotals() {
    const totalQty = cart.reduce((sum, item) => sum + item.jumlah, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.harga * item.jumlah, 0);

    const promoKey = cartPromoSelect ? cartPromoSelect.value : '';
    const promo = PROMOS[promoKey] || null;
    let discount = 0;

    if (promo) {
      const matchedQty = cart
        .filter(item => item.id === promo.menuId)
        .reduce((sum, item) => sum + item.jumlah, 0);
      discount = matchedQty * promo.discountPerItem;
    }

    const totalHarga = Math.max(0, subtotal - discount);
    return { totalQty, subtotal, discount, totalHarga, promo };
  }

  function buildWhatsAppUrl({ subtotal, discount, totalHarga, promo }) {
    if (cart.length === 0) return `https://wa.me/${WA_NUMBER}`;

    const lines = ['Halo GEPREKEUN!, saya ingin memesan:', ''];
    cart.forEach((item, index) => {
      const itemSubtotal = item.harga * item.jumlah;
      lines.push(`${index + 1}. ${item.nama} (Level Pedas ${item.levelPedas}) x${item.jumlah} = ${formatRupiah(itemSubtotal)}`);
    });

    lines.push('', `Subtotal: ${formatRupiah(subtotal)}`);
    if (discount > 0 && promo) {
      lines.push(`Promo (${promo.label}): -${formatRupiah(discount)}`);
    }

    const catatan = cartNoteInput ? cartNoteInput.value.trim() : '';
    if (catatan) {
      lines.push(`Catatan: ${catatan}`);
    }

    lines.push(`Total Pembayaran: ${formatRupiah(totalHarga)}`);
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function updateSummaryAndWhatsApp() {
    const totals = calculateTotals();
    const { totalQty, subtotal, discount, totalHarga, promo } = totals;

    if (cartCountEl) cartCountEl.textContent = `${totalQty} Item`;
    if (navCartCountEl) navCartCountEl.textContent = String(totalQty);
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatRupiah(subtotal);
    if (cartTotalEl) cartTotalEl.textContent = formatRupiah(totalHarga);

    if (cartDiscountRowEl && cartDiscountEl) {
      if (discount > 0) {
        cartDiscountRowEl.classList.remove('hidden');
        cartDiscountRowEl.classList.add('flex');
        cartDiscountEl.textContent = `-${formatRupiah(discount)}`;
      } else {
        cartDiscountRowEl.classList.add('hidden');
        cartDiscountRowEl.classList.remove('flex');
      }
    }

    if (promoHintEl) {
      if (!promo) {
        promoHintEl.classList.add('hidden');
      } else if (discount > 0) {
        promoHintEl.textContent = `Promo "${promo.label}" aktif, hemat ${formatRupiah(discount)}!`;
        promoHintEl.className = 'text-[11px] text-green-600 font-semibold mt-1';
      } else {
        promoHintEl.textContent = `Tambahkan menu "${promo.menuName}" agar potongan ${formatRupiah(promo.discountPerItem)}/porsi terpakai.`;
        promoHintEl.className = 'text-[11px] text-primary mt-1';
      }
    }

    if (waCheckoutBtn) {
      waCheckoutBtn.href = buildWhatsAppUrl(totals);
    }
  }

  function renderCart() {
    if (!cartItemsEl) return;

    updateSummaryAndWhatsApp();
    cartItemsEl.innerHTML = '';

    if (cart.length === 0) {
      const emptyMsg = document.createElement('p');
      emptyMsg.className = 'text-xs text-dark-muted text-center bg-cream p-5 rounded-xl border border-dashed border-gray-300';
      emptyMsg.textContent = 'Keranjang masih kosong. Pilih menu di katalog untuk menambahkan pesanan.';
      cartItemsEl.appendChild(emptyMsg);
      return;
    }

    cart.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'flex justify-between items-center gap-2 bg-cream p-3 rounded-xl border border-gray-200 text-xs text-dark';

      const info = document.createElement('div');
      const title = document.createElement('p');
      title.className = 'font-bold text-dark';
      title.textContent = `${item.nama} `;

      const levelTag = document.createElement('span');
      levelTag.className = 'text-primary font-semibold';
      levelTag.textContent = `(Level ${item.levelPedas})`;
      title.appendChild(levelTag);

      const unitPrice = document.createElement('p');
      unitPrice.className = 'text-dark-muted text-[11px] mt-0.5';
      unitPrice.textContent = `${formatRupiah(item.harga)} / porsi`;

      info.append(title, unitPrice);

      const controls = document.createElement('div');
      controls.className = 'flex items-center gap-2 shrink-0';

      const qtyBox = document.createElement('div');
      qtyBox.className = 'flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.dataset.action = 'dec';
      minusBtn.dataset.index = String(idx);
      minusBtn.className = 'w-6 h-6 text-xs font-bold hover:bg-gray-100';
      minusBtn.textContent = '-';

      const qtyText = document.createElement('span');
      qtyText.className = 'w-6 text-center font-bold';
      qtyText.textContent = String(item.jumlah);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.dataset.action = 'inc';
      plusBtn.dataset.index = String(idx);
      plusBtn.className = 'w-6 h-6 text-xs font-bold hover:bg-gray-100';
      plusBtn.textContent = '+';

      qtyBox.append(minusBtn, qtyText, plusBtn);

      const subtotalEl = document.createElement('span');
      subtotalEl.className = 'font-bold text-dark min-w-[68px] text-right';
      subtotalEl.textContent = formatRupiah(item.harga * item.jumlah);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.dataset.action = 'remove';
      removeBtn.dataset.index = String(idx);
      removeBtn.className = 'text-gray-400 hover:text-primary p-1';
      removeBtn.setAttribute('aria-label', 'Hapus item');
      removeBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';

      controls.append(qtyBox, subtotalEl, removeBtn);
      row.append(info, controls);
      cartItemsEl.appendChild(row);
    });
  }

  // tambah item saat tombol pada card menu diklik
  document.querySelectorAll('#menu article button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('article');
      if (!card) return;

      const id = card.id || '';
      const nama = card.querySelector('h3') ? card.querySelector('h3').textContent.trim() : 'Menu';
      const harga = Number(card.dataset.price) || 0;
      const checkedLevel = card.querySelector('input[type="radio"]:checked');
      const levelPedas = checkedLevel ? checkedLevel.value : '3';

      const existing = cart.find(item => item.id === id && item.levelPedas === levelPedas);
      if (existing) {
        existing.jumlah += 1;
      } else {
        cart.push({ id, nama, harga, levelPedas, jumlah: 1 });
      }

      renderCart();
      showPopup('Ditambahkan ke Keranjang!', `${nama} (Level ${levelPedas}) masuk ke keranjang pesanan.`);
    });
  });

  // kontrol tambah/kurang/hapus pada keranjang
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const idx = Number(btn.dataset.index);
      const action = btn.dataset.action;
      if (!cart[idx]) return;

      if (action === 'inc') {
        cart[idx].jumlah += 1;
      } else if (action === 'dec') {
        cart[idx].jumlah -= 1;
        if (cart[idx].jumlah <= 0) cart.splice(idx, 1);
      } else if (action === 'remove') {
        cart.splice(idx, 1);
      }

      renderCart();
    });
  }

  // perbarui potongan & url whatsapp saat promo atau catatan berubah
  if (cartPromoSelect) {
    cartPromoSelect.addEventListener('change', updateSummaryAndWhatsApp);
  }
  if (cartNoteInput) {
    cartNoteInput.addEventListener('input', updateSummaryAndWhatsApp);
  }

  // cegah checkout jika keranjang masih kosong
  if (waCheckoutBtn) {
    waCheckoutBtn.addEventListener('click', (e) => {
      if (cart.length === 0) {
        e.preventDefault();
        showPopup('Keranjang Kosong', 'Pilih menu terlebih dahulu sebelum checkout ke WhatsApp.');
      }
    });
  }

  renderCart();

  // 3. form tambah testimoni (frontend) + pop up kanan bawah
  const testiForm = document.getElementById('testimoni-form');
  const testiList = document.getElementById('testimoni-list');
  const testiCount = document.getElementById('testimoni-count');

  if (testiForm && testiList) {
    testiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('testi-nama').value.trim();
      const status = document.getElementById('testi-status').value.trim();
      const rating = Number(document.getElementById('testi-rating').value) || 5;
      const pesan = document.getElementById('testi-pesan').value.trim();
      if (!nama || !pesan) return;

      const card = document.createElement('div');
      card.className = 'bg-cream p-3.5 rounded-xl border border-gray-200';

      const stars = document.createElement('div');
      stars.className = 'text-secondary text-xs mb-1.5';
      stars.innerHTML = '<i class="fa-solid fa-star"></i>'.repeat(rating);

      const quote = document.createElement('p');
      quote.className = 'text-xs text-dark-muted italic mb-2';
      quote.textContent = `"${pesan}"`;

      const author = document.createElement('p');
      author.className = 'font-heading font-bold text-xs text-dark';
      author.textContent = status ? `— ${nama} (${status})` : `— ${nama}`;

      card.append(stars, quote, author);
      testiList.prepend(card);

      if (testiCount) {
        testiCount.textContent = `${testiList.children.length} Ulasan`;
      }
      testiForm.reset();
      showPopup('Testimoni Terkirim!', `Terima kasih, ${nama}! Testimoni kamu berhasil dikirim.`);
    });
  }
});

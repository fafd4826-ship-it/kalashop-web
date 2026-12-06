const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const list = document.getElementById('list');
const input = document.getElementById('search');
const sortSelect = document.getElementById('sort');
let currentCategory = 'all';
let currentLang = 'ru';

const API_URL = "https://kalashop-server.onrender.com/api/catalog";
const BUY_URL = "https://kalashop-server.onrender.com/api/buy";
const PING_URL = "https://kalashop-server.onrender.com/api/ping";

// ... (СЛОВАРИ FLAGS, COUNTRY_NAMES, LANG_TEXTS оставь из предыдущего сообщения) ...

function getFlag(country) { return FLAGS[country.toUpperCase()] || "🌐"; }

function getCountryName(country) {
  const code = country.toUpperCase().trim();
  const names = COUNTRY_NAMES[code];
  return names ? names[currentLang] : country;
}

function switchLang(lang, btn) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (LANG_TEXTS[lang][key]) el.textContent = LANG_TEXTS[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (LANG_TEXTS[lang][key]) el.placeholder = LANG_TEXTS[lang][key];
  });
  load();
}

function switchTab(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  load();
}

async function load() {
  const q = encodeURIComponent(input.value.trim());
  list.innerHTML = '<div class="loading-msg">Загрузка...</div>';
  
  try {
    await fetch(PING_URL);
    const r = await fetch(`${API_URL}?category=${currentCategory}&country=${q}&q=${q}`);
    const data = await r.json();
    
    let items = data.items;
    
    // Фильтры для вкладок
    if (currentCategory === 'aged') {
      items = items.filter(i => i.age_days >= 90);
    } else if (currentCategory === 'premium') {
      items = items.filter(i => i.is_premium && i.premium_days >= 1);
    }
    
    if (sortSelect.value === 'low') items.sort((a, b) => a.price_stars - b.price_stars);
    else if (sortSelect.value === 'high') items.sort((a, b) => b.price_stars - a.price_stars);
    
    if (items.length === 0) {
      list.innerHTML = '<div class="empty-msg">Ничего не найдено</div>';
      return;
    }

    list.innerHTML = items.map(i => {
      const days = Math.floor(i.age_days);
      let ageText = `${days} дн.`;
      if (days >= 30 && days < 365) ageText = `${Math.floor(days / 30)} мес.`;
      else if (days >= 365) ageText = `${Math.floor(days / 365)} г.`;

      let spamBadge = i.spamblock 
        ? `<span class="badge spam">${LANG_TEXTS[currentLang].spam}</span>` 
        : `<span class="badge clean">${LANG_TEXTS[currentLang].clean}</span>`;

      let premHtml = i.is_premium ? `<span class="premium">⭐ Premium: ${Math.floor(i.premium_days)} дн.</span>` : '';
      
      let displayCode = i.country_code && i.country_code !== "+" ? i.country_code : "Код скрыт";

      return `
        <div class="card">
          <div class="card-header">
            <div class="country-info">
              <div class="flag">${getFlag(i.country)}</div>
              <div>
                <div class="country-name">${getCountryName(i.country)}</div>
                <div class="country-code">Код: ${displayCode}</div>
              </div>
            </div>
          </div>
          
          <div class="details">
            ${spamBadge}
            <span>${LANG_TEXTS[currentLang].age}: <span class="highlight">${ageText}</span></span>
            ${premHtml}
          </div>
          
          <div class="card-footer">
            <div class="price">${i.price_stars} <span>⭐</span></div>
            <button class="buy-btn" onclick="buy(${i.item_id}, ${i.price_stars})">${LANG_TEXTS[currentLang].buy}</button>
          </div>
        </div>
      `;
    }).join('');
  } catch (e) {
    list.innerHTML = `<div class="error-msg">Ошибка загрузки. Попробуйте позже.</div>`;
  }
}

async function buy(itemId, price) {
  tg.showPopup({
    title: 'Подтверждение',
    message: `Купить аккаунт за ${price} ⭐?`,
    buttons: [{id: 'cancel', type: 'cancel', text: 'Отмена'}, {id: 'ok', type: 'default', text: 'Купить'}]
  }, async function(id) {
    if (id === 'ok') {
      try {
        const res = await fetch(BUY_URL, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({user_id: tg.initDataUnsafe.user.id, username: tg.initDataUnsafe.user.username || "unknown", item_id: itemId, price: price})
        });
        const data = await res.json();
        if (data.error === "no_money") {
          tg.showAlert(`❌ Недостаточно средств.\nВаш баланс: ${data.msg}`);
        } else if (data.error) {
          tg.showAlert(`❌ Ошибка: ${data.msg}`);
        } else {
          tg.showAlert("✅ Запрос отправлен! Бот покупает аккаунт.");
          tg.close();
        }
      } catch (e) { tg.showAlert("❌ Ошибка сети. Попробуйте позже."); }
    }
  });
}

input.addEventListener('input', load);
load();

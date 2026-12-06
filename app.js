const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const list = document.getElementById('list');
const input = document.getElementById('search');
const sortSelect = document.getElementById('sort');
let currentCategory = 'all';

const API_URL = "https://kalashop-server.onrender.com/api/catalog";
const BUY_URL = "https://kalashop-server.onrender.com/api/buy";
const PING_URL = "https://kalashop-server.onrender.com/api/ping";

const FLAGS = { "RU": "🇷🇺", "UZ": "🇺🇿", "UA": "🇺🇦", "BY": "🇧🇾", "IN": "🇮🇳", "JP": "🇯🇵", "US": "🇺🇸", "DE": "🇩🇪", "GB": "🇬🇧", "TR": "🇹🇷", "KZ": "🇰🇿", "MM": "🇲🇲" };

function getFlag(country) {
  return FLAGS[country.toUpperCase()] || "🌐";
}

function switchTab(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  load();
}

async function load() {
  const q = encodeURIComponent(input.value.trim());
  list.innerHTML = '<div class="loading-msg">Загрузка каталога...</div>';
  
  try {
    await fetch(PING_URL);
    const r = await fetch(`${API_URL}?category=${currentCategory}&country=${q}&q=${q}`);
    const data = await r.json();
    
    let items = data.items;
    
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
        ? `<span class="badge spam">Спамблок</span>` 
        : `<span class="badge clean">Без спамблока</span>`;

      let premHtml = i.is_premium ? `<span class="premium">⭐ Premium: ${Math.floor(i.premium_days)} дн.</span>` : '';

      return `
        <div class="card">
          <div class="card-header">
            <div class="country-info">
              <div class="flag">${getFlag(i.country)}</div>
              <div>
                <div class="country-name">${i.country}</div>
                <div class="country-code">Код: ${i.country_code || i.phone_prefix || '+'}</div>
              </div>
            </div>
          </div>
          
          <div class="details">
            ${spamBadge}
            <span>Отлега: <span class="highlight">${ageText}</span></span>
            ${premHtml}
          </div>
          
          <div class="card-footer">
            <div class="price">${i.price_stars} <span>⭐</span></div>
            <button class="buy-btn" onclick="buy(${i.item_id}, ${i.price_stars})">Купить</button>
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
    buttons: [
      {id: 'cancel', type: 'cancel', text: 'Отмена'},
      {id: 'ok', type: 'default', text: 'Купить'}
    ]
  }, async function(id) {
    if (id === 'ok') {
      try {
        const res = await fetch(BUY_URL, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            user_id: tg.initDataUnsafe.user.id,
            username: tg.initDataUnsafe.user.username || "unknown",
            item_id: itemId,
            price: price
          })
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
      } catch (e) {
        tg.showAlert("❌ Ошибка сети. Попробуйте позже.");
      }
    }
  });
}

input.addEventListener('input', load);
load();

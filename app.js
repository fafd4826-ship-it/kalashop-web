const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const list = document.getElementById('list');
const input = document.getElementById('search');
const sortSelect = document.getElementById('sort');
let currentCategory = 'all';

let allItems = [];
let renderCount = 30;
const ITEMS_PER_PAGE = 30;

const API_URL = "https://kalashop-server.onrender.com/api/catalog";
const BUY_URL = "https://kalashop-server.onrender.com/api/buy";
const PING_URL = "https://kalashop-server.onrender.com/api/ping";

const FLAGS = {"RU":"🇷🇺","UZ":"🇺🇿","UA":"🇺🇦","BY":"🇧🇾","IN":"🇮🇳","JP":"🇯🇵","US":"🇺🇸","DE":"🇩🇪","GB":"🇬🇧","TR":"🇹🇷","KZ":"🇰🇿","BR":"🇧🇷","FR":"🇫🇷","IT":"🇮🇹","ES":"🇪🇸","CA":"🇨🇦","AU":"🇦🇺","NL":"🇳🇱","PL":"🇵🇱","SE":"🇸🇪","NO":"🇳🇴","FI":"🇫🇮","DK":"🇩🇰","CH":"🇨🇭","AT":"🇦🇹","BE":"🇧🇪","IE":"🇮🇪","PT":"🇵🇹","GR":"🇬🇷","CZ":"🇨🇿","RO":"🇷🇴","HU":"🇭🇺","BG":"🇧🇬","HR":"🇭🇷","RS":"🇷🇸","SK":"🇸🇰","SI":"🇸🇮","LT":"🇱🇹","LV":"🇱🇻","EE":"🇪🇪","MD":"🇲🇩","GE":"🇬🇪","AM":"🇦🇲","AZ":"🇦🇿","KG":"🇰🇬","TJ":"🇹🇯","TM":"🇹🇲","MN":"🇲🇳","CN":"🇨🇳","KR":"🇰🇷","TH":"🇹🇭","VN":"🇻🇳","MY":"🇲🇾","ID":"🇮🇩","PH":"🇵🇭","SG":"🇸🇬","BD":"🇧🇩","PK":"🇵🇰","LK":"🇱🇰","NP":"🇳🇵","AF":"🇦🇫","IR":"🇮🇷","IQ":"🇮🇶","SA":"🇸🇦","AE":"🇦🇪","QA":"🇶🇦","KW":"🇰🇼","BH":"🇧🇭","OM":"🇴🇲","JO":"🇯🇴","IL":"🇮🇱","LB":"🇱🇧","SY":"🇸🇾","YE":"🇾🇪","EG":"🇪🇬","LY":"🇱🇾","TN":"🇹🇳","DZ":"🇩🇿","MA":"🇲🇦","SD":"🇸🇩","ET":"🇪🇹","KE":"🇰🇪","TZ":"🇹🇿","UG":"🇺🇬","NG":"🇳🇬","GH":"🇬🇭","CI":"🇨🇮","SN":"🇸🇳","CM":"🇨🇲","ZA":"🇿🇦","ZW":"🇿🇼","MZ":"🇲🇿","AO":"🇦🇴","ZM":"🇿🇲","MW":"🇲🇼","MG":"🇲🇬","MX":"🇲🇽","GT":"🇬🇹","HN":"🇭🇳","SV":"🇸🇻","NI":"🇳🇮","CR":"🇨🇷","PA":"🇵🇦","CU":"🇨🇺","DO":"🇩🇴","HT":"🇭🇹","JM":"🇯🇲","TT":"🇹🇹","CO":"🇨🇴","VE":"🇻🇪","EC":"🇪🇨","PE":"🇵🇪","BO":"🇧🇴","CL":"🇨🇱","AR":"🇦🇷","UY":"🇺🇾","PY":"🇵🇾"};
const NAMES = {"RU":"Россия","UZ":"Узбекистан","UA":"Украина","BY":"Беларусь","IN":"Индия","JP":"Япония","US":"США","DE":"Германия","GB":"Великобритания","TR":"Турция","KZ":"Казахстан","BR":"Бразилия","FR":"Франция","IT":"Италия","ES":"Испания","CA":"Канада","AU":"Австралия","NL":"Нидерланды","PL":"Польша","SE":"Швеция","NO":"Норвегия","FI":"Финляндия","DK":"Дания","CH":"Швейцария","AT":"Австрия","BE":"Бельгия","IE":"Ирландия","PT":"Португалия","GR":"Греция","CZ":"Чехия","RO":"Румыния","HU":"Венгрия","BG":"Болгария","HR":"Хорватия","RS":"Сербия","SK":"Словакия","SI":"Словения","LT":"Литва","LV":"Латвия","EE":"Эстония","MD":"Молдова","GE":"Грузия","AM":"Армения","AZ":"Азербайджан","KG":"Кыргызстан","TJ":"Таджикистан","TM":"Туркменистан","MN":"Монголия","CN":"Китай","KR":"Южная Корея","TH":"Таиланд","VN":"Вьетнам","MY":"Малайзия","ID":"Индонезия","PH":"Филиппины","SG":"Сингапур","BD":"Бангладеш","PK":"Пакистан","LK":"Шри-Ланка","NP":"Непал","AF":"Афганистан","IR":"Иран","IQ":"Ирак","SA":"Саудовская Аравия","AE":"ОАЭ","QA":"Катар","KW":"Кувейт","BH":"Бахрейн","OM":"Оман","JO":"Иордания","IL":"Израиль","LB":"Ливан","SY":"Сирия","YE":"Йемен","EG":"Египет","LY":"Ливия","TN":"Тунис","DZ":"Алжир","MA":"Марокко","SD":"Судан","ET":"Эфиопия","KE":"Кения","TZ":"Танзания","UG":"Уганда","NG":"Нигерия","GH":"Гана","CI":"Кот-д'Ивуар","SN":"Сенегал","CM":"Камерун","ZA":"ЮАР","ZW":"Зимбабве","MZ":"Мозамбик","AO":"Ангола","ZM":"Замбия","MW":"Малави","MG":"Мадагаскар","MX":"Мексика","GT":"Гватемала","HN":"Гондурас","SV":"Сальвадор","NI":"Никарагуа","CR":"Коста-Рика","PA":"Панама","CU":"Куба","DO":"Доминикана","HT":"Гаити","JM":"Ямайка","TT":"Тринидад и Тобаго","CO":"Колумбия","VE":"Венесуэла","EC":"Эквадор","PE":"Перу","BO":"Боливия","CL":"Чили","AR":"Аргентина","UY":"Уругвай","PY":"Парагвай"};

function getFlag(c) { return FLAGS[c.toUpperCase()] || "🌐"; }
function getName(c) { return NAMES[c.toUpperCase()] || c; }

let debounceTimer;
function debouncedLoad() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => { load(); }, 500);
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
  renderCount = ITEMS_PER_PAGE;
  
  try {
    await fetch(PING_URL, { signal: AbortSignal.timeout(5000) }).catch(() => {});
    const r = await fetch(`${API_URL}?category=${currentCategory}&country=${q}&q=${q}`);
    const data = await r.json();
    
    allItems = data.items;
    
    // ЖЕСТКАЯ СОРТИРОВКА (Дополнительная страховка на фронтенде)
    if (currentCategory === 'new') {
      allItems = allItems.filter(i => i.age_days < 30);
    } else if (currentCategory === 'aged') {
      allItems = allItems.filter(i => i.age_days >= 30);
    } else if (currentCategory === 'premium') {
      allItems = allItems.filter(i => i.is_premium && i.premium_days >= 1);
    }
    
    if (sortSelect.value === 'low') allItems.sort((a, b) => a.price_stars - b.price_stars);
    else if (sortSelect.value === 'high') allItems.sort((a, b) => b.price_stars - a.price_stars);
    
    renderItems();
  } catch (e) {
    list.innerHTML = `<div class="error-msg">Ошибка загрузки. Попробуйте еще раз.</div>`;
  }
}

function renderItems() {
  if (allItems.length === 0) {
    list.innerHTML = '<div class="empty-msg">Ничего не найдено</div>';
    return;
  }

  const itemsToRender = allItems.slice(0, renderCount);

  let html = itemsToRender.map(i => {
    const days = Math.floor(i.age_days);
    let ageText = `${days} дн.`;
    if (days >= 30 && days < 365) ageText = `${Math.floor(days / 30)} мес.`;
    else if (days >= 365) ageText = `${Math.floor(days / 365)} г.`;

    let spamBadge = i.spamblock ? `<span class="badge spam">Спамблок</span>` : `<span class="badge clean">Без спамблока</span>`;
    let premHtml = i.is_premium ? `<span class="premium">⭐ Premium: ${Math.floor(i.premium_days)} дн.</span>` : '';
    let displayCode = i.country_code ? i.country_code : "Скрыт";

    return `
      <div class="card">
        <div class="card-header">
          <div class="country-info">
            <div class="flag">${getFlag(i.country)}</div>
            <div>
              <div class="country-name">${getName(i.country)}</div>
              <div class="country-code">Код: ${displayCode}</div>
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

  if (allItems.length > renderCount) {
    html += `<button class="load-more-btn" onclick="loadMore()">Показать еще (${allItems.length - renderCount})</button>`;
  }

  list.innerHTML = html;
}

function loadMore() {
  renderCount += ITEMS_PER_PAGE;
  renderItems();
}

async function buy(itemId, price) {
  tg.showPopup({ title: 'Подтверждение', message: `Купить аккаунт за ${price} ⭐?`, buttons: [{id: 'cancel', type: 'cancel', text: 'Отмена'}, {id: 'ok', type: 'default', text: 'Купить'}] }, async function(id) {
    if (id === 'ok') {
      try {
        const res = await fetch(BUY_URL, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({user_id: tg.initDataUnsafe.user.id, username: tg.initDataUnsafe.user.username || "unknown", item_id: itemId, price: price}) });
        const data = await res.json();
        if (data.error === "no_money") tg.showAlert(`❌ Недостаточно средств.\nВаш баланс: ${data.msg}`);
        else if (data.error) tg.showAlert(`❌ Ошибка: ${data.msg}`);
        else { tg.showAlert("✅ Запрос отправлен! Бот покупает аккаунт."); tg.close(); }
      } catch (e) { tg.showAlert("❌ Ошибка сети. Попробуйте позже."); }
    }
  });
}

input.addEventListener('input', debouncedLoad);
load();

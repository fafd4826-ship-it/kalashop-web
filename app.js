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

// ПОЛНЫЙ СЛОВАРЬ ФЛАГОВ
const FLAGS = {
  "RU": "🇷🇺", "UZ": "🇺🇿", "UA": "🇺🇦", "BY": "🇧🇾", "IN": "🇮🇳", "JP": "🇯🇵", "US": "🇺🇸",
  "DE": "🇩🇪", "GB": "🇬🇧", "TR": "🇹🇷", "KZ": "🇰🇿", "BR": "🇧🇷", "FR": "🇫🇷", "IT": "🇮🇹",
  "ES": "🇪🇸", "CA": "🇨🇦", "AU": "🇦🇺", "NL": "🇳🇱", "PL": "🇵🇱", "SE": "🇸🇪", "NO": "🇳🇴",
  "FI": "🇫🇮", "DK": "🇩🇰", "CH": "🇨🇭", "AT": "🇦🇹", "BE": "🇧🇪", "IE": "🇮🇪", "PT": "🇵🇹",
  "GR": "🇬🇷", "CZ": "🇨🇿", "RO": "🇷🇴", "HU": "🇭🇺", "BG": "🇧🇬", "HR": "🇭🇷", "RS": "🇷🇸",
  "SK": "🇸🇰", "SI": "🇸🇮", "LT": "🇱🇹", "LV": "🇱🇻", "EE": "🇪🇪", "MD": "🇲🇩", "GE": "🇬🇪",
  "AM": "🇦🇲", "AZ": "🇦🇿", "KG": "🇰🇬", "TJ": "🇹🇯", "TM": "🇹🇲", "MN": "🇲🇳", "CN": "🇨🇳",
  "KR": "🇰🇷", "TH": "🇹🇭", "VN": "🇻🇳", "MY": "🇲🇾", "ID": "🇮🇩", "PH": "🇵🇭", "SG": "🇸🇬",
  "BD": "🇧🇩", "PK": "🇵🇰", "LK": "🇱🇰", "NP": "🇳🇵", "AF": "🇦🇫", "IR": "🇮🇷", "IQ": "🇮🇶",
  "SA": "🇸🇦", "AE": "🇦🇪", "QA": "🇶🇦", "KW": "🇰🇼", "BH": "🇧🇭", "OM": "🇴🇲", "JO": "🇯🇴",
  "IL": "🇮🇱", "LB": "🇱🇧", "SY": "🇸🇾", "YE": "🇾🇪", "EG": "🇪🇬", "LY": "🇱🇾", "TN": "🇹🇳",
  "DZ": "🇩🇿", "MA": "🇲🇦", "SD": "🇸🇩", "ET": "🇪🇹", "KE": "🇰🇪", "TZ": "🇹🇿", "UG": "🇺🇬",
  "NG": "🇳🇬", "GH": "🇬🇭", "CI": "🇨🇮", "SN": "🇸🇳", "CM": "🇨🇲", "ZA": "🇿🇦", "ZW": "🇿🇼",
  "MZ": "🇲🇿", "AO": "🇦🇴", "ZM": "🇿🇲", "MW": "🇲🇼", "MG": "🇲🇬", "MX": "🇲🇽", "GT": "🇬🇹",
  "HN": "🇭🇳", "SV": "🇸🇻", "NI": "🇳🇮", "CR": "🇨🇷", "PA": "🇵🇦", "CU": "🇨🇺", "DO": "🇩🇴",
  "HT": "🇭🇹", "JM": "🇯🇲", "TT": "🇹🇹", "CO": "🇨🇴", "VE": "🇻🇪", "EC": "🇪🇨", "PE": "🇵🇪",
  "BO": "🇧🇴", "CL": "🇨🇱", "AR": "🇦🇷", "UY": "🇺🇾", "PY": "🇵🇾"
};

// ПОЛНЫЙ СЛОВАРЬ НАЗВАНИЙ
const COUNTRY_NAMES = {
  "RU": { ru: "Россия", en: "Russia" }, "UZ": { ru: "Узбекистан", en: "Uzbekistan" },
  "UA": { ru: "Украина", en: "Ukraine" }, "BY": { ru: "Беларусь", en: "Belarus" },
  "IN": { ru: "Индия", en: "India" }, "JP": { ru: "Япония", en: "Japan" },
  "US": { ru: "США", en: "USA" }, "DE": { ru: "Германия", en: "Germany" },
  "GB": { ru: "Великобритания", en: "UK" }, "TR": { ru: "Турция", en: "Turkey" },
  "KZ": { ru: "Казахстан", en: "Kazakhstan" }, "BR": { ru: "Бразилия", en: "Brazil" },
  "FR": { ru: "Франция", en: "France" }, "IT": { ru: "Италия", en: "Italy" },
  "ES": { ru: "Испания", en: "Spain" }, "CA": { ru: "Канада", en: "Canada" },
  "AU": { ru: "Австралия", en: "Australia" }, "NL": { ru: "Нидерланды", en: "Netherlands" },
  "PL": { ru: "Польша", en: "Poland" }, "SE": { ru: "Швеция", en: "Sweden" },
  "NO": { ru: "Норвегия", en: "Norway" }, "FI": { ru: "Финляндия", en: "Finland" },
  "DK": { ru: "Дания", en: "Denmark" }, "CH": { ru: "Швейцария", en: "Switzerland" },
  "AT": { ru: "Австрия", en: "Austria" }, "BE": { ru: "Бельгия", en: "Belgium" },
  "IE": { ru: "Ирландия", en: "Ireland" }, "PT": { ru: "Португалия", en: "Portugal" },
  "GR": { ru: "Греция", en: "Greece" }, "CZ": { ru: "Чехия", en: "Czechia" },
  "RO": { ru: "Румыния", en: "Romania" }, "HU": { ru: "Венгрия", en: "Hungary" },
  "BG": { ru: "Болгария", en: "Bulgaria" }, "HR": { ru: "Хорватия", en: "Croatia" },
  "RS": { ru: "Сербия", en: "Serbia" }, "SK": { ru: "Словакия", en: "Slovakia" },
  "SI": { ru: "Словения", en: "Slovenia" }, "LT": { ru: "Литва", en: "Lithuania" },
  "LV": { ru: "Латвия", en: "Latvia" }, "EE": { ru: "Эстония", en: "Estonia" },
  "MD": { ru: "Молдова", en: "Moldova" }, "GE": { ru: "Грузия", en: "Georgia" },
  "AM": { ru: "Армения", en: "Armenia" }, "AZ": { ru: "Азербайджан", en: "Azerbaijan" },
  "KG": { ru: "Кыргызстан", en: "Kyrgyzstan" }, "TJ": { ru: "Таджикистан", en: "Tajikistan" },
  "TM": { ru: "Туркменистан", en: "Turkmenistan" }, "MN": { ru: "Монголия", en: "Mongolia" },
  "CN": { ru: "Китай", en: "China" }, "KR": { ru: "Южная Корея", en: "South Korea" },
  "TH": { ru: "Таиланд", en: "Thailand" }, "VN": { ru: "Вьетнам", en: "Vietnam" },
  "MY": { ru: "Малайзия", en: "Malaysia" }, "ID": { ru: "Индонезия", en: "Indonesia" },
  "PH": { ru: "Филиппины", en: "Philippines" }, "SG": { ru: "Сингапур", en: "Singapore" },
  "BD": { ru: "Бангладеш", en: "Bangladesh" }, "PK": { ru: "Пакистан", en: "Pakistan" },
  "LK": { ru: "Шри-Ланка", en: "Sri Lanka" }, "NP": { ru: "Непал", en: "Nepal" },
  "AF": { ru: "Афганистан", en: "Afghanistan" }, "IR": { ru: "Иран", en: "Iran" },
  "IQ": { ru: "Ирак", en: "Iraq" }, "SA": { ru: "Саудовская Аравия", en: "Saudi Arabia" },
  "AE": { ru: "ОАЭ", en: "UAE" }, "QA": { ru: "Катар", en: "Qatar" },
  "KW": { ru: "Кувейт", en: "Kuwait" }, "BH": { ru: "Бахрейн", en: "Bahrain" },
  "OM": { ru: "Оман", en: "Oman" }, "JO": { ru: "Иордания", en: "Jordan" },
  "IL": { ru: "Израиль", en: "Israel" }, "LB": { ru: "Ливан", en: "Lebanon" },
  "SY": { ru: "Сирия", en: "Syria" }, "YE": { ru: "Йемен", en: "Yemen" },
  "EG": { ru: "Египет", en: "Egypt" }, "LY": { ru: "Ливия", en: "Libya" },
  "TN": { ru: "Тунис", en: "Tunisia" }, "DZ": { ru: "Алжир", en: "Algeria" },
  "MA": { ru: "Марокко", en: "Morocco" }, "SD": { ru: "Судан", en: "Sudan" },
  "ET": { ru: "Эфиопия", en: "Ethiopia" }, "KE": { ru: "Кения", en: "Kenya" },
  "TZ": { ru: "Танзания", en: "Tanzania" }, "UG": { ru: "Уганда", en: "Uganda" },
  "NG": { ru: "Нигерия", en: "Nigeria" }, "GH": { ru: "Гана", en: "Ghana" },
  "CI": { ru: "Кот-д'Ивуар", en: "Ivory Coast" }, "SN": { ru: "Сенегал", en: "Senegal" },
  "CM": { ru: "Камерун", en: "Cameroon" }, "ZA": { ru: "ЮАР", en: "South Africa" },
  "ZW": { ru: "Зимбабве", en: "Zimbabwe" }, "MZ": { ru: "Мозамбик", en: "Mozambique" },
  "AO": { ru: "Ангола", en: "Angola" }, "ZM": { ru: "Замбия", en: "Zambia" },
  "MW": { ru: "Малави", en: "Malawi" }, "MG": { ru: "Мадагаскар", en: "Madagascar" },
  "MX": { ru: "Мексика", en: "Mexico" }, "GT": { ru: "Гватемала", en: "Guatemala" },
  "HN": { ru: "Гондурас", en: "Honduras" }, "SV": { ru: "Сальвадор", en: "El Salvador" },
  "NI": { ru: "Никарагуа", en: "Nicaragua" }, "CR": { ru: "Коста-Рика", en: "Costa Rica" },
  "PA": { ru: "Панама", en: "Panama" }, "CU": { ru: "Куба", en: "Cuba" },
  "DO": { ru: "Доминикана", en: "Dominican Republic" }, "HT": { ru: "Гаити", en: "Haiti" },
  "JM": { ru: "Ямайка", en: "Jamaica" }, "TT": { ru: "Тринидад и Тобаго", en: "Trinidad and Tobago" },
  "CO": { ru: "Колумбия", en: "Colombia" }, "VE": { ru: "Венесуэла", en: "Venezuela" },
  "EC": { ru: "Эквадор", en: "Ecuador" }, "PE": { ru: "Перу", en: "Peru" },
  "BO": { ru: "Боливия", en: "Bolivia" }, "CL": { ru: "Чили", en: "Chile" },
  "AR": { ru: "Аргентина", en: "Argentina" }, "UY": { ru: "Уругвай", en: "Uruguay" },
  "PY": { ru: "Парагвай", en: "Paraguay" }
};

const LANG_TEXTS = {
  ru: { all: "Все", new: "Новорег", aged: "С отлегой", premium: "Premium", search: "Поиск (US, Россия, +7)", sort_default: "По умолч.", sort_low: "Дешевле", sort_high: "Дороже", buy: "Купить", spam: "Спамблок", clean: "Без спамблока", age: "Отлега" },
  en: { all: "All", new: "New", aged: "Aged", premium: "Premium", search: "Search (US, Russia, +7)", sort_default: "Default", sort_low: "Cheapest", sort_high: "Expensive", buy: "Buy", spam: "Spamblock", clean: "No spamblock", age: "Age" }
};

function getFlag(country) {
  return FLAGS[country.toUpperCase()] || "🌐";
}

function getCountryName(country) {
  // Приводим к верхнему регистру и убираем пробелы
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

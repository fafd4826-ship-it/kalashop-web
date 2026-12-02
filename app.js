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

// СЛОВАРЬ ФЛАГОВ
const EMOJI_FLAGS = {
  "RU": "5467784510756104319", "UZ": "5465199760782665460", "UA": "5465590473957582883", "BY": "5382296227566070960",
  "IN": "5465372890914369262", "JP": "5465267131639670204", "MC": "5465395830334696186", "US": "5465318847340882369",
  "AT": "5465607134135723504", "AR": "5465427522898372446", "AM": "5465432178642920010", "BS": "5465517790226032180",
  "BE": "5465324611186992203", "BJ": "5465122863688197331", "BG": "5465224770377230042", "BR": "5465207285565368761",
  "GB": "5467414838625969618", "HU": "5465424954507930083", "GA": "5465540824135641169", "GN": "5467826309377828703",
  "GW": "5465476373856400752", "DE": "5465161501213992321", "DJ": "5465493244487936531", "EH": "5465261041376045049",
  "JO": "5465296814158652014", "IE": "5465432389096318283", "ES": "5465201775122328014", "IT": "5465387605472323114",
  "YE": "5465325594734504284", "CN": "5465174222907122839", "CI": "5465538689536896530", "KW": "5465258584654750695",
  "LT": "5465564506585311311", "LU": "5467548154410837713", "MG": "5467684257629480929", "ML": "5465596727429965426",
  "MA": "5465343667956884554", "MZ": "5465324443683267030", "NG": "5465360302365221259", "AE": "5465244179334439792",
  "NL": "5465142358544754288", "PS": "5465527801794798559", "PE": "5467371193168307842", "PL": "5467795827994928572",
  "KR": "5467928327736010821", "RO": "5465385969089783712", "ST": "5465206366442366513", "SA": "5465447906813159441",
  "SG": "5465235215737693684", "SX": "5465210304927378403", "SD": "5465272156751406192", "SL": "5465179759119968096",
  "FR": "5465573070750099832", "CZ": "5465443440047171882", "GQ": "5465270447354422469", "EE": "5467655438398926490",
  "SS": "5465301495673006237", "VN": "5465129752815740797", "MM": "5474305735695281341", "SO": "5474408514262673156",
  "BF": "5188703557406172513", "CM": "5188528722172457287", "GH": "5188298052363903870", "AO": "5188425965079899387",
  "AZ": "5221959875726158193", "AQ": "5224731117474555599", "BD": "5222079129788099850", "BB": "5224543689396724715",
  "HN": "5222181758031637841", "HK": "5222435414505170615", "GL": "5222159467151371659", "IL": "5221967001076902658",
  "BA": "5330100486450196880", "KG": "5382345671229583569", "GR": "5404683216315497486", "PT": "5406720967844051144",
  "SK": "5406904135314321911", "FI": "5406937159317861097", "NO": "5406859759712219032", "SE": "5406888046366830373",
  "CA": "5404421811720958731", "AU": "5406651732971237123", "MX": "5407030003625899054", "RS": "5404565160549429073",
  "BH": "5235676029879597704", "GG": "5235792324709072861", "GI": "5235967254432070348", "JE": "5235522987309939343",
  "IS": "5235651389652220306", "LI": "5235618322699008828", "MT": "5235904784132748178", "IM": "5235771820535198853",
  "FO": "5233236840642788127", "CY": "5233491854325988341", "EG": "5233677332488667133", "EU": "5235777017445628344",
  "IQ": "5233603746813985126", "KZ": "5233631071395919657", "QA": "5233300539302755460", "SM": "5233326708538489224",
  "UN": "5235951315808433596", "VE": "5233198241771700887", "TR": "5235921989771736755", "EN": "5235698393774305564",
  "SC": "5235485646864266826", "WL": "5235800407837522657", "CD": "5305603955793869382", "CR": "5307911173570573850",
  "DZ": "5305464558335309907", "ET": "5307939559009431019", "IR": "5305571086409152543", "LV": "5307798933190225940",
  "MU": "5307668860105667738", "PK": "5305740445559570836", "PR": "5307868258257352986", "TZ": "5305594455326209203",
  "AF": "5343792215124625130", "KP": "5345818447550887188", "LK": "5346008491263799325", "MW": "5343968716805651863",
  "ZA": "5346101687759156853", "ZM": "5346164372806840651", "NE": "5343670169333939795", "TH": "5343688259736190970",
  "MY": "5344060633400753857", "BI": "5370647601949455837", "BO": "5368673029389826855", "CU": "5368624414655004139",
  "EC": "5368722382859023173", "GT": "5370728948630041081", "HT": "5368592898184985227", "KH": "5368383621608518472",
  "RW": "5370894764432438059", "TN": "5368693589398271353", "ZW": "5368506230039921627", "BT": "5422714678730045659",
  "BW": "5422879880352120715", "CF": "5422653260697712182", "CG": "5420212267574642236", "ER": "5422742480053353067",
  "GM": "5420437358220690530", "GY": "5420139893080737088", "JM": "5422669615933174767", "KM": "5422871135798706362",
  "LR": "5422472309430565696", "LS": "5422463216984798091", "MN": "5422389446626524013"
};

// СЛОВАРЬ ЦИФР
const EMOJI_NUMS = {
  "0": "5393456223343355253", "1": "5395463699647440535", "2": "5395758781080546425", "3": "5395813043697365091",
  "4": "5395425753611381482", "5": "5393581623503497089", "6": "5395872898361599402", "7": "5395483456497003640",
  "8": "5395816075944272909", "9": "5395519100430591187"
};

// СЛОВАРЬ АНГЛИЙСКИХ БУКВ
const EMOJI_LETTERS = {
  "A": "5060089352978170783", "B": "5057895191625598055", "C": "5059998669038683459", "D": "5057634890837656776",
  "E": "5060147721583723525", "F": "5057976293493048784", "G": "5057897227440096449", "H": "5060023747352724541",
  "I": "5059861620927235352", "J": "5057688346000622602", "K": "5059984710394971198", "L": "5060138251180835932",
  "M": "5059896281313313579", "N": "5060280809735324898", "O": "5060242399842796842", "P": "5060357127009207586",
  "Q": "5057897459368330516", "R": "5060283339471061897", "S": "5060165120496239687", "T": "5057835921076913077",
  "U": "5057998958035469512", "V": "5060331026492949862", "W": "5060041687431120084", "X": "5060214220562367689",
  "Y": "5057545937769989509", "Z": "5057660235439670341"
};

const EMOJI_STAR = "5429445545317907779"; // Звезда

function getCustomEmoji(char, type) {
  let id = null;
  if (type === 'flag') id = EMOJI_FLAGS[char.toUpperCase()];
  else if (type === 'num') id = EMOJI_NUMS[char];
  else if (type === 'letter') id = EMOJI_LETTERS[char.toUpperCase()];
  
  if (!id) return char; 
  return `<tg-emoji emoji-id="${id}">${char}</tg-emoji>`;
}

function formatPrice(price) {
  return String(price).split('').map(char => getCustomEmoji(char, 'num')).join('');
}

function formatCountry(country) {
  return country.split('').map(char => getCustomEmoji(char, 'letter')).join('');
}

function switchTab(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  load();
}

async function load() {
  const q = encodeURIComponent(input.value.trim());
  list.innerHTML = '<div class="loading">Загрузка каталога...</div>';
  
  try {
    await fetch(PING_URL);
    const r = await fetch(`${API_URL}?category=${currentCategory}&country=${q}&q=${q}`);
    const data = await r.json();
    
    let items = data.items;
    
    if (sortSelect.value === 'low') items.sort((a, b) => a.price_stars - b.price_stars);
    else if (sortSelect.value === 'high') items.sort((a, b) => b.price_stars - a.price_stars);
    
    if (items.length === 0) {
      list.innerHTML = '<div class="empty">Ничего не найдено</div>';
      return;
    }

    list.innerHTML = items.map(i => {
      const days = Math.floor(i.age_days);
      let ageText = `${days} дн.`;
      if (days >= 30 && days < 365) ageText = `${Math.floor(days / 30)} мес.`;
      else if (days >= 365) ageText = `${Math.floor(days / 365)} г.`;

      let premHtml = i.is_premium ? `<span class="premium">⭐ Premium: ${Math.floor(i.premium_days)} дн.</span>` : '';

      return `
        <div class="card">
          <div class="card-header">
            <div class="country-info">
              <div class="flag">${getCustomEmoji(i.country, 'flag')}</div>
              <div>
                <div class="country-name">${formatCountry(i.country)}</div>
                <div class="phone-prefix">${i.phone_prefix}</div>
              </div>
            </div>
          </div>
          
          <div class="details">
            <span>Отлега: <span class="highlight">${ageText}</span></span>
            ${premHtml}
          </div>
          
          <div class="card-footer">
            <div class="price">${formatPrice(i.price_stars)} <tg-emoji emoji-id="${EMOJI_STAR}">⭐</tg-emoji></div>
            <button class="buy-btn" onclick="buy(${i.item_id}, ${i.price_stars})">Купить</button>
          </div>
        </div>
      `;
    }).join('');
  } catch (e) {
    list.innerHTML = `<div class="error">Ошибка загрузки. Попробуйте позже.</div>`;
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

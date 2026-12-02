'use strict';

const theme = {
  accent: '#4b201f',
  background: '#f2f1ef',
  title: 'لكل حضورٍ\nأثرٌ من عطر',
  description: 'طبقات من الأخشاب والزهور والحمضيات. اختر العطر الذي يشبهك، واترك للرائحة بقية الحكاية.',
  currency: 'SAR',
  hero: [1, 0, 2],
  products: [
    {id:'cedar', name:'ظل الأرز', note:'٥٠ مل · خشبي ودافئ', price:285, tile:0, description:'خشب الأرز في القلب، مع لمسة فلفل وردي وقاعدة ناعمة من المسك.'},
    {id:'bergamot', name:'مطلع', note:'٥٠ مل · حمضي ومشرق', price:245, tile:1, description:'قشر البرغموت ونفحة زهر البرتقال فوق قاعدة خفيفة من خشب الصندل.'},
    {id:'neroli', name:'خيط ضوء', note:'٥٠ مل · زهري وخفيف', price:265, tile:2, description:'زهر النارنج مع أوراق البنفسج ولمسة هادئة من المسك الأبيض.'},
    {id:'amber', name:'آخر الليل', note:'٣٠ مل · عنبري وكثيف', price:320, tile:3, description:'عنبر راتنجي يتدرّج إلى اللبان ويستقر على خشب داكن.'}
  ],
  craft: [
    ['اختيار المادة', 'نختار المواد بحسب أثرها في التركيبة. من قشر الحمضيات إلى الجذور والأخشاب، لكل مكوّن دوره.', 4],
    ['موازنة الطبقات', 'نراجع الانتقال من الرشّة الأولى إلى قلب العطر وقاعدته على مدى ساعات.', 5],
    ['التجربة على البشرة', 'نتابع تطوّر التركيبة من الورق إلى البشرة حتى تتضح شخصية العطر مع الوقت.', 3]
  ],
  community: [
    {title:'ضوء الصباح',tile:6,video:''}, {title:'بعد المغيب',tile:7,video:''},
    {title:'في المرسم',tile:5,video:''}, {title:'بين الصفحات',tile:8,video:''}
  ],
  articles: [
    ['كيف تختار عطرك؟','جرّب عطرًا واحدًا على المعصم وانتظر حتى تهدأ المقدّمة. ارجع إليه بعد ساعة لتتعرف إلى قلبه وقاعدته.',8],
    ['طبقات الرائحة','تظهر الحمضيات عادةً في البداية. بعدها تتضح الزهور والتوابل، وتبقى الأخشاب والراتنجات في القاعدة مدة أطول.',4],
    ['أين تحتفظ بالعطر؟','احفظ الزجاجة محكمة الإغلاق في مكان معتدل بعيد عن الشمس ومصادر الحرارة.',0],
    ['من الشريط إلى البشرة','ابدأ بشريط ورقي للمقارنة بين التركيبات، ثم اختر الأقرب إليك وجرّبه على بشرتك قبل الشراء.',2]
  ],
  faq: [
    ['كيف أختار بين التركيبات؟','اقرأ وصف الطبقات وجرّب العطر على البشرة قبل أن تختار الحجم.'],
    ['كم يدوم العطر؟','تختلف مدة بقاء الرائحة باختلاف التركيبة والبشرة وطريقة الاستخدام.'],
    ['كيف أحفظ الزجاجة؟','احفظها في مكان جاف بعيد عن الحرارة والضوء المباشر.'],
    ['هل يمكن تجربة أكثر من عطر؟','استخدم شريطًا منفصلًا لكل تركيبة ثم اترك وقتًا بين التجارب.'],
    ['أين أجد معلومات الشحن؟','ستظهر خيارات الشحن وتكلفتها في متجر البيع عند ربطه بالمنصة.'],
    ['أين أجد سياسة الإرجاع؟','راجع سياسة الإرجاع المعتمدة في متجر البيع عند تفعيل بياناته.']
  ]
};

const $ = selector => document.querySelector(selector);
const money = new Intl.NumberFormat('ar-SA',{style:'currency',currency:theme.currency});
const digits = new Intl.NumberFormat('ar-SA-u-nu-arab');
const storageKey = 'madar-demo-cart-v1';
let cart;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  cart = Object.fromEntries(theme.products.flatMap(({id}) => {
    const qty = saved?.[id];
    return Number.isInteger(qty) && qty > 0 ? [[id,Math.min(qty,99)]] : [];
  }));
} catch { cart = {}; }

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function picture(tile) { return element('div','photo tile-'+tile); }
function button(text, classes, action) {
  const node = element('button',classes,text);
  node.type = 'button';
  node.addEventListener('click',action);
  return node;
}

function detail(title, text, tile, product) {
  const dialog = $('#detail');
  const heading = element('h2','',title);
  heading.id = 'detail-title';
  const body = $('#detail-body');
  body.replaceChildren(picture(tile),heading,element('p','',text));
  if (product) {
    body.append(element('p','',product.note+' · '+money.format(product.price)));
    body.append(button('أضف إلى السلة','pill primary',() => {
      changeQuantity(product.id,1);
      dialog.close();
      notify('أُضيف '+product.name+' إلى السلة التجريبية');
    }));
  }
  dialog.showModal();
}

function changeQuantity(id, delta) {
  const quantity = Math.min(99,(cart[id] ?? 0)+delta);
  if (quantity > 0) cart[id]=quantity;
  else delete cart[id];
  try { localStorage.setItem(storageKey,JSON.stringify(cart)); } catch { /* The current tab still works. */ }
  $('#count').textContent = digits.format(Object.values(cart).reduce((sum,qty)=>sum+qty,0));
  if ($('#cart').open) renderCart(id,delta);
}

function renderCart(focusId, delta) {
  const body = $('#cart-body');
  body.replaceChildren();
  let nextFocus;
  let total = 0;
  for (const product of theme.products) {
    const qty = cart[product.id];
    if (!qty) continue;
    total += product.price*qty;
    const row = element('div','cart-row');
    const controls = element('div','actions');
    const remove = button('−','pill round',()=>changeQuantity(product.id,-1));
    remove.setAttribute('aria-label','تقليل كمية '+product.name);
    const add = button('+','pill round',()=>changeQuantity(product.id,1));
    add.setAttribute('aria-label','زيادة كمية '+product.name);
    if (focusId === product.id) nextFocus = delta < 0 ? remove : add;
    controls.append(remove,element('span','',digits.format(qty)),add);
    row.append(element('span','',product.name+' · '+money.format(product.price*qty)),controls);
    body.append(row);
  }
  body.append(element('p','',total ? 'الإجمالي التجريبي '+money.format(total) : 'سلتك فارغة.'));
  if (total) body.append(element('p','','معاينة للسلة دون إرسال طلب أو دفع.'));
  if (focusId) (nextFocus ?? $('#cart [data-close]')).focus();
}

let noticeTimer;
function notify(message) {
  $('#notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>{$('#notice').textContent='';},3000);
}

function render() {
  document.documentElement.style.setProperty('--accent',theme.accent);
  document.documentElement.style.setProperty('--paper',theme.background);
  const title = $('#hero-title');
  title.textContent = theme.title;
  title.style.whiteSpace = 'pre-line';
  $('#hero-copy').textContent = theme.description;
  $('#hero-gallery').append(...theme.hero.map(picture));
  for (const product of theme.products) {
    const card = button('','card',()=>detail(product.name,product.description,product.tile,product));
    card.append(picture(product.tile),element('h3','',product.name),element('p','',product.note),element('strong','',money.format(product.price)));
    $('#catalog').append(card);
  }
  for (const [index,[heading,description,tile]] of theme.craft.entries()) {
    const row = element('article','craft-row reveal');
    const copy = element('div');
    copy.append(element('span','tag',digits.format(index+1)),element('h3','',heading),element('p','',description));
    row.append(copy,picture(tile));
    $('#craft-list').append(row);
  }
  for (const scene of theme.community) {
    const card = element('article','card');
    if (scene.video) {
      const video = element('video');
      video.src = scene.video;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('aria-label',scene.title);
      card.append(video);
      card.classList.add('has-video');
    } else card.append(picture(scene.tile));
    card.append(element('h3','',scene.title));
    $('#community-list').append(card);
  }
  for (const [heading,description,tile] of theme.articles) {
    const card = button('','card',()=>detail(heading,description,tile));
    card.append(picture(tile),element('h3','',heading),element('p','','اقرأ المقال ↗'));
    $('#journal-list').append(card);
  }
  for (const [question,answer] of theme.faq) {
    const item = element('details');
    item.name = 'madar-faq';
    item.append(element('summary','',question),element('p','',answer));
    $('#faq-list').append(item);
  }
  $('#count').textContent = digits.format(Object.values(cart).reduce((sum,qty)=>sum+qty,0));
}

render();

const menu = $('#menu');
const menuToggle = $('#menu-toggle');
function toggleMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded',String(open));
}
menuToggle.addEventListener('click',()=>toggleMenu(menu.hidden));
menu.addEventListener('click',event=>{ if(event.target.closest('a')) toggleMenu(false); });
document.addEventListener('click',event=>{ if(!event.target.closest('.bar')) toggleMenu(false); });
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && !menu.hidden) { toggleMenu(false); menuToggle.focus(); }
});
$('#cart-toggle').addEventListener('click',()=>{
  renderCart();
  $('#cart').showModal();
});
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{ if(event.target===dialog) dialog.close(); });
}
$('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  $('#contact-status').textContent='الحقول صالحة. هذه معاينة محلية ولم تُرسل الرسالة.';
});

for (const shell of document.querySelectorAll('[data-rail]')) {
  const rail = shell.querySelector('.rail');
  const previous = shell.querySelector('[data-step="-1"]');
  const next = shell.querySelector('[data-step="1"]');
  const direction = () => getComputedStyle(rail).direction==='rtl' ? -1 : 1;
  function updateControls() {
    const offset = Math.abs(rail.scrollLeft);
    previous.disabled = offset < 2;
    next.disabled = offset >= rail.scrollWidth-rail.clientWidth-2;
  }
  for (const control of [previous,next]) {
    control.addEventListener('click',()=>{
      const step = rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
      rail.scrollBy({left: step*direction()*Number(control.dataset.step)});
    });
  }
  rail.addEventListener('scroll',updateControls,{passive:true});
  new ResizeObserver(updateControls).observe(rail);
  updateControls();
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.remove('waiting');
      observer.unobserve(entry.target);
    }
  },{threshold:.08});
  document.querySelectorAll('.reveal').forEach(node=>{
    node.classList.add('waiting');
    observer.observe(node);
  });
}

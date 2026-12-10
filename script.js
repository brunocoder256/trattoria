// ============================================================
// CENTRAL CONFIGURATION
// Replace whatsappNumber with the restaurant's WhatsApp number in
// international format (country code first, digits only, no + or spaces).
// Every WhatsApp link on the site is generated from this value.
// ============================================================
const TRATTORIA_CONFIG={
  whatsappNumber:'256762399824',
  whatsappDisplay:'0762 399 824'
};
function waUrl(message){
  const base='https://wa.me/'+TRATTORIA_CONFIG.whatsappNumber;
  return message?base+'?text='+encodeURIComponent(message):base;
}

const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
const observer=new IntersectionObserver((entries)=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('visible'),Math.min(i*45,240));observer.unobserve(entry.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const header=document.querySelector('.site-header');let lastY=0;
window.addEventListener('scroll',()=>{const y=window.scrollY;if(y>60)header.style.background='rgba(18,13,11,.88)';else header.style.background='linear-gradient(180deg,rgba(18,13,11,.92),rgba(18,13,11,.25))';lastY=y},{passive:true});
const heroVideo=document.querySelector('.hero-video'); if(heroVideo){heroVideo.play().catch(()=>{});}
// Keep internal navigation smooth while respecting reduced-motion preferences.
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.style.scrollBehavior='auto';document.querySelectorAll('video').forEach(v=>v.pause());}

const bookingForm=document.querySelector('#bookingForm');
if(bookingForm){
  const dateInput=bookingForm.querySelector('input[name="date"]');
  if(dateInput){
    const now=new Date();
    const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);
    dateInput.min=local.toISOString().slice(0,10);
  }
  bookingForm.addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(bookingForm);
    const lines=[
      'Hello Trattoria! I would like to make a booking.',
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Booking: ${data.get('bookingType')}`,
      `Guests: ${data.get('guests')}`,
      `Date: ${data.get('date')}`,
      `Preferred time: ${data.get('time')}`,
      `Special request: ${data.get('message') || 'None'}`
    ];
    const url=waUrl(lines.join('\n'));
    window.open(url,'_blank','noopener');
  });
}

// Accommodation image preview.
const roomLightbox=document.querySelector('#roomLightbox');
const lightboxImage=document.querySelector('#lightboxImage');
const lightboxTitle=document.querySelector('#lightboxTitle');
const lightboxClose=document.querySelector('.lightbox-close');
const lightboxBook=document.querySelector('#lightboxBook');
function closeRoomLightbox(){
  if(!roomLightbox)return;
  roomLightbox.classList.remove('open');
  roomLightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
document.querySelectorAll('[data-lightbox]').forEach(card=>{
  card.addEventListener('click',()=>{
    if(!roomLightbox||!lightboxImage)return;
    lightboxImage.src=card.dataset.lightbox;
    lightboxImage.alt=card.querySelector('img')?.alt||'Trattoria accommodation';
    if(lightboxTitle)lightboxTitle.textContent=card.dataset.title||'Room preview';
    if(lightboxBook){
      const title=card.dataset.title||'accommodation';
      lightboxBook.href='https://wa.me/256762399824?text='+encodeURIComponent(
        `Hello Trattoria! I would like to enquire about ${title}. Please share availability and rates.`
      );
    }
    roomLightbox.classList.add('open');
    roomLightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  });
});
lightboxClose?.addEventListener('click',closeRoomLightbox);
roomLightbox?.addEventListener('click',e=>{if(e.target===roomLightbox)closeRoomLightbox();});
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeRoomLightbox();});
window.addEventListener('scroll',()=>{document.querySelector('.site-header')?.classList.toggle('scrolled',window.scrollY>60)},{passive:true});

// Free Wi-Fi advertisement dismissal.
document.querySelector('.wifi-close')?.addEventListener('click',()=>{
  const promo=document.querySelector('.wifi-promo');
  if(promo){
    promo.style.transition='opacity .25s ease, transform .25s ease';
    promo.style.opacity='0';
    promo.style.transform='translateY(-12px)';
    setTimeout(()=>promo.remove(),260);
  }
});


// Menu category filter.
const menuTabs=document.querySelectorAll('.menu-tab');
const menuCategories=document.querySelectorAll('.menu-category');
menuTabs.forEach(tab=>{
  tab.addEventListener('click',()=>{
    const filter=tab.dataset.filter;
    menuTabs.forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false')});
    tab.classList.add('active');tab.setAttribute('aria-selected','true');
    menuCategories.forEach(card=>{
      const show=filter==='all'||card.dataset.category===filter;
      card.classList.toggle('is-hidden',!show);
    });
  });
});

// ============================================================
// PIZZA MENU — size selection + prefilled WhatsApp orders
// ============================================================
const PIZZA_NIGHT_DAY=4; // Thursday (0 = Sunday)
function isPizzaNight(){return new Date().getDay()===PIZZA_NIGHT_DAY;}

function pizzaMessage(pizza,size,price){
  const amount=Number(price).toLocaleString('en-US');
  let message=`Hello Trattoria Della Nonna, I would like to order a ${size} ${pizza} Pizza at UGX ${amount}.`;
  if(isPizzaNight()){
    message+=' I am interested in your Thursday Pizza Night offer (buy 1 large pizza, get 1 small pizza free) — please confirm my eligibility for the free small pizza and delivery.';
  }else{
    message+=' Please assist me with my order and delivery.';
  }
  return message;
}

document.querySelectorAll('.pizza-card').forEach(card=>{
  const pizza=card.dataset.pizza||'Pizza';
  const sizes=Array.from(card.querySelectorAll('.pizza-size'));
  const order=card.querySelector('.pizza-order');
  if(!sizes.length)return;

  const sync=()=>{
    const active=card.querySelector('.pizza-size.is-selected')||sizes[0];
    sizes.forEach(btn=>{
      const on=btn===active;
      btn.classList.toggle('is-selected',on);
      btn.setAttribute('aria-pressed',on?'true':'false');
    });
    if(order){
      const size=active.dataset.size;
      order.href=waUrl(pizzaMessage(pizza,size,active.dataset.price));
      order.setAttribute('aria-label',`Order a ${size} ${pizza} Pizza on WhatsApp`);
    }
  };

  sizes.forEach(btn=>btn.addEventListener('click',sync));
  sync();
});

// Buffet booking button
const buffetLink=document.querySelector('[data-wa="buffet"]');
if(buffetLink){
  buffetLink.href=waUrl('Hello Trattoria Della Nonna, I would like to book your buffet package at UGX 25,000 per pack. Please share more information.');
}

// Thursday Pizza Night booking button
const thursdayLink=document.querySelector('[data-wa="thursday"]');
if(thursdayLink){
  thursdayLink.href=waUrl('Hello Trattoria Della Nonna, I would like to book for Thursday Pizza Night (buy 1 large pizza, get 1 small pizza free). Please confirm my eligibility for the free small pizza and let me know about delivery. I understand free delivery applies within Gulu City, while delivery outside Gulu City is chargeable.');
}

// Floating WhatsApp button
const waFloat=document.querySelector('.wa-float');
if(waFloat){
  waFloat.href=waUrl('Hello Trattoria Della Nonna, I would like to make an enquiry.');
}

// Keep every existing WhatsApp link on the site on the central number.
document.querySelectorAll('a[href*="wa.me/"]').forEach(link=>{
  const href=link.getAttribute('href');
  const match=href.match(/^(https?:\/\/wa\.me\/)(\d+)(.*)$/);
  if(match){
    link.setAttribute('href',match[1]+TRATTORIA_CONFIG.whatsappNumber+match[3]);
  }
});

// Reflect the configured display number where it is shown to guests.
document.querySelectorAll('.hero-meta a,.whatsapp-big strong,.form-note strong,.footer a').forEach(el=>{
  if(el.textContent&&el.textContent.indexOf('0762 399 824')!==-1){
    el.textContent=el.textContent.replace('0762 399 824',TRATTORIA_CONFIG.whatsappDisplay);
  }
});

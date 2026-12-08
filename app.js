'use strict';
// Figma: Rewards Wallet 34907:245353, Profile 34907:245247, offer 34907:245401.
// The shell and fit behavior match the existing Folders and Ads web previews.
const rewards = [
 {id:'coffee',vendor:'Starbucks',title:'Free Coffee',summary:'Your next coffee, on us',image:'starbucks.png',hero:'starbucks-cover.jpg',heroAlt:'Pour-over coffee being brewed',code:'BA-COFFEE-DEMO',url:'https://www.starbucks.com/',description:'Enjoy one complimentary tall handcrafted coffee at participating Starbucks stores. Take a moment for your usual, or try something new.'},
 {id:'blue',vendor:'Blue Bottle',title:'20% Off Your First Delivery',summary:'Save 20% on your first coffee subscription. Choose freshly roasted blends, delivered to your door. For new subscribers only.',image:'blue-bottle.png',hero:'blue-bottle-cover.jpg',heroAlt:'Freshly roasted coffee beans',code:'BA-BREW-DEMO',url:'https://bluebottlecoffee.com/',description:'Bring the café home with 20% off your first coffee subscription delivery. Choose a freshly roasted blend or single origin, delivered to your door.'},
 {id:'scoop',vendor:'Salt & Straw',title:'Free Scoop',summary:'A complimentary scoop at your local shop',image:'salt-straw.png',hero:'salt-hero.png',code:'BACODEFREE',url:'https://saltandstraw.com/',description:'We’re excited to partner with <strong>Salt &amp; Straw</strong> to give Bon Appétit subscribers a sweet treat on us. This December, <strong>subscribers can enjoy one complimentary scoop of ice cream at participating Salt &amp; Straw locations.</strong>'}
];
const past=[
 {id:'le-creuset',vendor:'Le Creuset',summary:'20% off your next kitchen essential',image:'le-creuset.png'},
 {id:'oxo',vendor:'OXO',summary:'Save 15% on everyday kitchen tools, from prep-day favorites to baking essentials. A little help for your next great meal.',image:'oxo.png',longCopy:true},
 {id:'graza',vendor:'Graza',summary:'A little extra olive oil for your next order',image:'graza.png'},
 {id:'king-arthur',vendor:'King Arthur Baking',summary:'15% off your next baking order',image:'king-arthur.png'}
];
const $=selector=>document.querySelector(selector),app=$('#app'),dialog=$('#redemption');
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={screen:'wallet',selected:'scoop',mode:'code',notifications:false,appearance:'Light',returnFocus:null};
const reward=()=>rewards.find(item=>item.id===state.selected);
const image=item=>`<img class="vendor-image" src="./assets/${item.image}" alt="">`;
const back=(screen,label)=>`<button class="back" data-screen="${screen}" aria-label="${label}"><img src="./assets/chevronback.svg" alt=""></button>`;
const bar=(title,screen)=>`<nav class="appbar" aria-label="${title}">${back(screen,screen==='profile'?'Back to Profile':'Back')}<span>${title}</span></nav>`;
function fit(){
 const desktop=innerWidth>=1000;
 const top=desktop?0:Math.ceil($('#review-controls').getBoundingClientRect().height)+20;
 document.documentElement.style.setProperty('--review-top-space',top+'px');
 const w=desktop?innerWidth-340:innerWidth-26,h=innerHeight-(desktop?56:top+16);
 const scale=Math.max(.2,Math.min(1,w/415,h/874));
 document.documentElement.style.setProperty('--device-scale',scale);
 $('.device-wrap').style.width=415*scale+'px';$('.device-wrap').style.height=874*scale+'px';
}
function controls(){
 document.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===state.mode)));
 document.querySelectorAll('.page-list [data-screen]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.screen===state.screen)));
 $('#scenario-note').textContent=({code:'Provided by vendor · Copy code at checkout',qr:'Provided by vendor · Scan QR at checkout',link:'Provided by vendor · Open in-app browser'})[state.mode];
}
function navigate(screen){closeSheet();state.screen=screen;render();app.scrollTop=0;}
function render(){
 if(state.screen==='profile')renderProfile();else if(state.screen==='wallet')renderWallet();else renderDetail();
 controls();fit();
}
function walletCard(item,isPast=false){
 const content=`${image(item)}<span class="card-copy"><strong>${esc(item.vendor)}</strong><small>${esc(item.summary)}</small></span><span class="claim">CLAIM</span>`;
 return isPast?`<div class="reward-card ${item.id==='blue'||item.longCopy?'long-copy':''}" aria-label="Past ${esc(item.vendor)} reward">${content}</div>`:`<button class="reward-card ${item.id==='blue'||item.longCopy?'long-copy':''}" data-reward="${item.id}" aria-label="View ${esc(item.vendor)} reward">${content}</button>`;
}
function renderWallet(){
 app.innerHTML=`<div class="wallet-page">${bar('Rewards Wallet','profile')}<h2 class="group-heading">Your rewards <span class="tag">3</span></h2><div class="cards">${rewards.map(item=>walletCard(item)).join('')}</div><h2 class="group-heading">Past Rewards <span class="tag past">${past.length}</span></h2><div class="cards past-cards">${past.map(item=>walletCard(item,true)).join('')}</div></div>`;
}
const row=(label,action,end,extra='')=>`<button class="profile-row" data-action="${action}" ${extra}><span>${label}</span>${end||''}</button>`;
function renderProfile(){
 app.innerHTML=`<div class="profile-page">${bar('Profile','wallet')}<section class="profile-section"><h2 class="group-heading">Account</h2><div class="account-container"><div class="account"><div class="profile-row"><span>reader@example.com</span><button data-action="signout"><small>SIGN OUT</small></button></div>${row('@maximumBA','username','<small>EDIT</small>')}${row('<span class="row-title">Subscription <span class="tag">ACTIVE</span></span>','subscription','<small>MANAGE</small>')}<button class="profile-row" data-screen="wallet"><span class="row-title">Rewards Wallet <span class="tag">3</span></span><small>SEE OFFERS</small></button></div></div></section><section class="profile-section"><h2 class="group-heading">Preferences</h2><div class="profile-row"><span>Push Notifications</span><button class="switch" role="switch" aria-label="Push Notifications" aria-checked="${state.notifications}" data-action="notifications"></button></div>${row('App Appearance','appearance','<small>CHANGE</small>')}</section><section class="profile-section"><h2 class="group-heading">General</h2>${row('Dietary Preferences','preferences','<small>MANAGE</small>')}${row('Your Privacy Choices','privacy','<span class="privacy"><img class="privacy-mark" src="./assets/privacy-mark.svg" alt=""><img class="privacy-toggle" src="./assets/privacy-toggle.svg" alt="Privacy choices"></span>')}${row('Privacy Policy','policy','<img class="icon" src="./assets/arrow-up-right.svg" alt="">')}${row('Community Guidelines','guidelines','<img class="icon" src="./assets/arrow-up-right.svg" alt="">')}${row('User Terms','terms','<img class="icon" src="./assets/arrow-up-right.svg" alt="">')}<div class="delete-row"><button data-action="delete">DELETE ACCOUNT</button></div></section><p class="version">VERSION: 00.00.00 +00</p></div>`;
}
function renderDetail(){
 const item=reward();
 const prose=item.id==='scoop'?`<p>${item.description}</p><p>Whether you’re trying one of Salt &amp; Straw’s inventive seasonal flavors or sticking with a favorite, your scoop is on us.</p>`:`<p>${item.description}</p>`;
 const instructions={code:`To redeem the offer, tap Redeem below and show your ${esc(item.vendor)} code at checkout.`,qr:`To redeem in store, tap Redeem below and show your QR code at checkout at a participating ${esc(item.vendor)} location.`,link:`To redeem the offer, access the ${esc(item.vendor)} Rewards sign-up link and follow the instructions on the vendor’s website.`};
 app.innerHTML=`<article class="detail-page">${item.hero?`<img class="hero" src="./assets/${item.hero}" alt="${esc(item.heroAlt||'Salt & Straw ice cream')}">`:`<div class="detail-logo-hero">${image(item)}</div>`}<div class="detail-back">${back('wallet','Back to Rewards Wallet')}</div><div class="detail-copy"><div class="offer-title">${image(item)}<div class="title-text"><h2>${esc(item.title)}</h2><div class="vendor-name">${esc(item.vendor)}</div></div></div><div class="expiry">OFFER ENDS IN <span class="tag">23 DAYS</span></div>${prose}<p>${instructions[state.mode]}</p><p>Available to Bon Appétit subscribers at participating locations. Each subscriber may receive one reward during the promotional period.</p><p class="terms">Offer is valid through December 31 at participating ${esc(item.vendor)} locations and is available with an active subscription. Offer is nontransferable, subject to availability, and has no cash value.</p></div></article><div class="sticky-cta"><button class="primary" data-action="redeem">Redeem</button></div>`;
}
function openSheet(title,content,className='settings-sheet'){
 state.returnFocus=document.activeElement;dialog.className=className;
 dialog.innerHTML=`<div class="grabber"></div><header class="sheet-bar"><h2 id="sheet-title">${esc(title)}</h2><button class="close" data-action="close" aria-label="Close"><img src="./assets/close.svg" alt=""></button></header><div class="sheet-content">${content}</div>`;
 dialog.removeAttribute('aria-label');dialog.setAttribute('aria-labelledby','sheet-title');
 if(!dialog.open)dialog.show();app.inert=true;dialog.querySelector('button')?.focus();
}
function closeSheet(){if(dialog.open)dialog.close();app.inert=false;}
function redeem(){
 const item=reward();
 if(state.mode==='code')openSheet(item.vendor,`<p>Use this code at checkout</p><div class="code">${esc(item.code)}</div><button class="copy" data-action="copy"><img src="./assets/copy.svg" alt=""><span>COPY</span></button>`,'code-sheet');
 if(state.mode==='qr')openSheet(item.vendor,'<p>Scan this QR code at checkout</p><img class="qr" src="./assets/sample-qr.png" alt="Sample vendor QR code">','qr-sheet');
 if(state.mode==='link'){
  openSheet(item.vendor,'','browser-sheet');
  dialog.innerHTML=`<div class="grabber"></div><button class="close vendor-close" data-action="close" aria-label="Close"><img src="./assets/close.svg" alt=""></button><div class="vendor-placeholder"><p>Vendor hosted redeem experience<br>In - app browser Placeholder</p></div>`;
  dialog.removeAttribute('aria-labelledby');dialog.setAttribute('aria-label',item.vendor+' in-app browser');
 }
}
function changeMode(mode){
 const open=dialog.open,scroll=app.scrollTop;closeSheet();state.mode=mode;render();app.scrollTop=scroll;
 if(open&&state.screen==='detail')redeem();
}
async function copyCode(button){
 try{await navigator.clipboard.writeText(reward().code);if(button.isConnected)button.querySelector('span').textContent='COPIED';$('#announcement').textContent='Code copied';}
 catch{if(button.isConnected)button.querySelector('span').textContent='SELECT CODE TO COPY';}
}
function message(title,text){openSheet(title,`<p style="margin-top:24px">${text}</p>`);}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.dataset.mode){changeMode(button.dataset.mode);return;}
 if(button.dataset.screen){navigate(button.dataset.screen);return;}
 if(button.dataset.reward){state.selected=button.dataset.reward;navigate('detail');return;}
 if(button.dataset.appearance){state.appearance=button.dataset.appearance;$('#phone').classList.toggle('dark-preview',state.appearance==='Dark');closeSheet();return;}
 switch(button.dataset.action){
  case 'redeem':redeem();break;case 'close':closeSheet();break;case 'copy':copyCode(button);break;
  case 'notifications':state.notifications=!state.notifications;button.setAttribute('aria-checked',String(state.notifications));break;
  case 'appearance':openSheet('Change appearance',`<div class="setting-options">${['Light','Dark','System'].map(option=>`<button data-appearance="${option}">${option}${state.appearance===option?' ✓':''}</button>`).join('')}</div>`);break;
  case 'username':openSheet('Edit username','<input class="sheet-input" aria-label="Username" value="maximumBA" maxlength="24"><button class="primary" data-action="save-username">Save</button>');break;
  case 'save-username':{const value=$('.sheet-input').value.trim();if(value){app.querySelector('[data-action=username]>span').textContent='@'+value.replace(/^@/,'');closeSheet();}break;}
  case 'subscription':message('Subscription','Your Bon Appétit subscription is active. Subscription management is handled by Apple in the app.');break;
  case 'preferences':openSheet('Dietary Preferences','<div class="setting-options"><label><input type="checkbox"> Vegetarian</label><label><input type="checkbox"> Gluten-free</label><label><input type="checkbox"> Dairy-free</label></div>');break;
  case 'privacy':message('Your Privacy Choices','Consent preferences are managed by the app’s existing privacy controls. No live consent settings are changed in this preview.');break;
  case 'policy':message('Privacy Policy','View Condé Nast’s privacy policy in the app’s in-app browser.');break;
  case 'guidelines':message('Community Guidelines','View Bon Appétit’s community guidelines in the app’s in-app browser.');break;
  case 'terms':message('User Terms','View Condé Nast’s user terms in the app’s in-app browser.');break;
  case 'delete':message('Delete account','Account deletion is disabled in this design preview.');break;
  case 'signout':message('Sign out','This is a sample account for reviewing the settings flow.');break;
 }
});
dialog.addEventListener('close',()=>{if(dialog.open)return;app.inert=false;if(state.returnFocus?.isConnected)state.returnFocus.focus();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&dialog.open)closeSheet();});
$('#reset').addEventListener('click',()=>{const mode=state.mode;closeSheet();state={screen:'wallet',selected:'scoop',mode,notifications:false,appearance:'Light',returnFocus:null};$('#phone').classList.remove('dark-preview');render();app.scrollTop=0;$('#announcement').textContent='Preview restarted';});
addEventListener('resize',fit);render();document.fonts.ready.then(fit);

(function(){
if(window.__siteUiReady)return;window.__siteUiReady=true;
var LANGS={uk:'UA',ru:'RU',en:'EN'};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function dict(){try{if(typeof I18N!=='undefined')return I18N;}catch(e){}return window.I18N||null;}
function applyLang(lang){
 if(!LANGS[lang])lang='uk';
 var d=dict();
 if(d&&d[lang]){var t=d[lang];document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(t[k]==null)return;if(el.tagName==='TITLE'){document.title=t[k];}else if(el.tagName==='INPUT'||el.tagName==='TEXTAREA'){el.placeholder=t[k];}else{el.textContent=t[k];}});
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){var k=el.getAttribute('data-i18n-placeholder');if(t[k]!=null)el.placeholder=t[k];});}
 document.documentElement.lang=lang;
 document.querySelectorAll('.lang-current').forEach(function(b){b.textContent=LANGS[lang];b.setAttribute('aria-expanded','false');});
 document.querySelectorAll('.lang-options').forEach(function(o){o.hidden=true;});
 document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===lang);b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===lang));});
 store('siteLang',lang);store('lang',lang);
}
function menuTarget(btn){var id=btn.getAttribute('aria-controls');var el=id&&document.getElementById(id);return el||document.querySelector('.mobile-menu')||document.querySelector('header nav');}
function setMenu(btn,open){var m=menuTarget(btn);if(!m)return;m.classList.toggle('is-open',open);m.classList.toggle('open',open);m.style.display=open?'block':'';m.removeAttribute('aria-hidden');btn.setAttribute('aria-expanded',String(open));btn.classList.toggle('is-active',open);}
var TOGGLES='.menu-toggle,.nav-toggle,.hamburger,.burger,.mobile-nav-toggle';
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var opt=t.closest('[data-lang]');
 if(opt){e.preventDefault();e.stopImmediatePropagation();applyLang(opt.getAttribute('data-lang'));return;}
 var cur=t.closest('.lang-current');
 if(cur){e.preventDefault();e.stopImmediatePropagation();var w=cur.closest('.lang-switch')||cur.parentNode;var o=w&&w.querySelector('.lang-options');if(o){var open=o.hidden;o.hidden=!open;cur.setAttribute('aria-expanded',String(open));}return;}
 var tg=t.closest(TOGGLES);
 if(tg){e.preventDefault();e.stopImmediatePropagation();setMenu(tg,tg.getAttribute('aria-expanded')!=='true');return;}
 document.querySelectorAll('.lang-options').forEach(function(o){if(!o.parentNode.contains(t)){o.hidden=true;}});
 var link=t.closest('.mobile-menu a, header nav a');if(link){document.querySelectorAll(TOGGLES).forEach(function(b){if(b.getAttribute('aria-expanded')==='true')setMenu(b,false);});}
},true);
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;document.querySelectorAll('.lang-options').forEach(function(o){o.hidden=true;});document.querySelectorAll(TOGGLES).forEach(function(b){if(b.getAttribute('aria-expanded')==='true')setMenu(b,false);});});
function init(){
 if(document.querySelector('.menu-toggle')){document.querySelectorAll('.mobile-nav-toggle').forEach(function(b){b.remove();});}
 document.querySelectorAll('.lang-options').forEach(function(o){o.hidden=true;});
 applyLang(store('siteLang')||store('lang')||(document.documentElement.lang||'uk').slice(0,2));
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){setTimeout(init,0);});}else{setTimeout(init,0);}
window.addEventListener('load',function(){if(document.querySelector('.menu-toggle')){document.querySelectorAll('.mobile-nav-toggle').forEach(function(b){b.remove();});}});
})();
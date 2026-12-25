/* SAHILEHA 2026 — moteur du site. Aucune donnée secrète ici, aucune bibliothèque extérieure. */
(function(){'use strict';
var D=window.S26D,R=document.getElementById('s26');if(!D||!R)return;
if(D.corps)R.innerHTML=D.corps; /* le vrai contenu vient de ce fichier signé (SRI) ; la page porte seulement le texte pour Google */
var L=D.lang,T=D.t,$=function(s,p){return(p||R).querySelector(s)},$$=function(s,p){return[].slice.call((p||R).querySelectorAll(s))};
var calme=matchMedia('(prefers-reduced-motion:reduce)').matches,petit=function(){return innerWidth<=820};
var U=function(k){return D.url?D.url[k]:D.base+'img/'+k+'.webp'};
function n(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,L==='en'?',':'\u00a0')}
function da(v){return n(v)+' '+T.da}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ic(k){var s=el('span','ic');s.setAttribute('aria-hidden','true');var g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.setAttribute('viewBox','0 0 24 24');(D.ic[k]||D.ic.circle).split('|').forEach(function(p){var m=p.split('~'),e=document.createElementNS('http://www.w3.org/2000/svg',m[0]);m.slice(1).forEach(function(a){var i=a.indexOf('=');e.setAttribute(a.slice(0,i),a.slice(i+1))});g.appendChild(e)});s.appendChild(g);return s}
function im(k,alt,p){var i=new Image();i.decoding='async';i.loading='lazy';i.alt=alt||'';if(p){i.width=520;i.height=293}else{i.width=1360;i.height=765}i.src=U(k+(p?'_p':''));return i}
function lire(k,d){try{return localStorage.getItem('s26_'+k)||d}catch(e){return d}}
function ecrire(k,v){try{localStorage.setItem('s26_'+k,v)}catch(e){}}
function net(s,m){return String(s||'').replace(/[<>\u0000-\u0008\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').trim().slice(0,m||300)}

/* ───────── ce que la page n'a pas besoin de porter : icônes, mur, carte, ondes ───────── */
$$('[data-i]').forEach(function(s){var g=ic(s.dataset.i).firstChild;s.replaceChildren(g)});
(function(){var m=$('.mur');if(!m)return;var c=petit()?3:4,h=petit()?4:6;for(var i=0;i<c;i++){var d=el('div'),l=[];for(var j=0;j<h;j++)l.push(D.mur[(i*h+j)%D.mur.length]);l.concat(l).forEach(function(k){var x=im(k,'',1);d.appendChild(x)});m.appendChild(d)}})();
(function(){var g=$('.carte .monde');if(!g)return;var N='http://www.w3.org/2000/svg';D.carte.p.forEach(function(w){var p=document.createElementNS(N,'path');p.setAttribute('d',w[1]);p.dataset.w=w[0];g.appendChild(p)});[['halo',26],['lum',7]].forEach(function(z){var c=document.createElementNS(N,'circle');c.setAttribute('class',z[0]);c.setAttribute('r',z[1]);g.appendChild(c)})})();
$$('.onde').forEach(function(o){var v=D.voix[$('button',o).dataset.voix],b=$('.bars',o);v.o.forEach(function(h){var i=el('i');i.style.setProperty('--h',h);b.appendChild(i)})});
(function(){var s=$('#cmd-w');if(s)D.wil.forEach(function(w){var o=el('option','',(w[0]<10?'0':'')+w[0]+' '+w[1]);o.value=w[1];s.appendChild(o)})})();

/* ───────── trace de la visite (dite dans le pied de page) ───────── */
var V={t0:Date.now(),pas:[],vus:{},envoye:0,pays:null,id:Math.random().toString(36).slice(2,10)};
function pas(x){var s=Math.round((Date.now()-V.t0)/1000);if(V.pas.length<60&&(!V.pas.length||V.pas[V.pas.length-1].x!==x))V.pas.push({s:s,x:x})}
function robot(){return navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|whatsapp|telegram/i.test(navigator.userAgent)}
function appareil(){var u=navigator.userAgent,m=/Android[^;)]*;\s*([^;)]+)/.exec(u),s=m?m[1].replace(/ Build.*/,''):/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Windows NT 10/.test(u)?'Windows 10/11':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':/Linux/.test(u)?'Linux':'?';
 var b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/FBAN|FBAV/.test(u)?'Facebook':/Instagram/.test(u)?'Instagram':/TikTok|musical_ly|BytedanceWebview/i.test(u)?'TikTok':/Firefox/.test(u)?'Firefox':/Chrome/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'?';return s+', '+b}
function source(){var r=document.referrer,q=new URLSearchParams(location.search),c=q.get('utm_source')||(q.get('fbclid')&&'Facebook')||(q.get('ttclid')&&'TikTok')||(q.get('gclid')&&'Google Ads');if(c)return net(c,40);if(!r)return T.direct;try{return new URL(r).hostname.replace(/^www\./,'')}catch(e){return'?'}}
var sess=lire('v',''),revient=!!sess;ecrire('v',new Date().toISOString().slice(0,10));
function fiche(type){var p=V.pays||{};return[
 {label:'Événement',value:type},{label:'Date',value:new Date().toLocaleString('fr-FR',{timeZone:'Africa/Algiers'})},
 {label:'Lieu approximatif',value:[p.city,p.region,p.country].filter(Boolean).join(', ')||'inconnu'},{label:'Adresse IP',value:p.ip||'inconnue'},{label:'Opérateur',value:p.organization_name||p.organization||'inconnu'},
 {label:'Appareil',value:appareil()+', écran '+screen.width+'×'+screen.height},{label:'Langue',value:L+' (navigateur '+(navigator.language||'?')+')'},
 {label:'Vient de',value:source()},{label:'Visiteur',value:revient?'déjà venu':'première visite'},{label:'Temps passé',value:Math.round((Date.now()-V.t0)/1000)+' s'},
 {label:'Métier regardé',value:etat.m?D.mt[etat.m].fr:'aucun'},{label:'Parcours',value:V.pas.map(function(p){return p.s+' s : '+p.x}).join('\n')||'arrivée'}]}
function envoyer(liste,form){return new Promise(function(ok,ko){try{if(window.MessagesSystem&&MessagesSystem.submit){var r=MessagesSystem.submit(liste.map(function(f){return{label:f.label,value:String(f.value),type:f.type||'text'}}),form||undefined);Promise.resolve(r).then(function(x){x===false||(x&&x.success===false)?ko(x):ok(x)},ko)}else ko('hors ligne')}catch(e){ko(e)}})}
function serveur(nom,d){return new Promise(function(ok,ko){try{if(window.ServerFunction&&ServerFunction.call)Promise.resolve(ServerFunction.call(nom,d)).then(ok,ko);else ko('absent')}catch(e){ko(e)}})}
function trace(type){var f=fiche(type),o={evenement:type,visite:V.id,langue:L};f.forEach(function(x){o[x.label]=x.value});return serveur('trace_visite',o)}
if(!robot()){fetch('https://get.geojs.io/v1/ip/geo.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(function(r){return r.json()}).then(function(j){V.pays=j}).catch(function(){});
 var une=function(){if(V.envoye||document.visibilityState==='prerender')return;V.envoye=1;trace('Visite du site').catch(function(){})};setTimeout(une,25000);
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&Date.now()-V.t0>6000)une()})}

/* ───────── en direct : la dernière mise à jour publiée, et les liens de téléchargement du moment ───────── */
var DEPOT='https://github.com/YassnaSahileha98/sahileha-pro-maj/releases/download/',direct=false;
function depot(p){var k='gh_'+p,c=null;try{c=JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){}if(c&&Date.now()-c.t<18e5)return Promise.resolve(c.d);return fetch('https://api.github.com/repos/YassnaSahileha98/sahileha-pro-maj/releases/'+p,{credentials:'omit',referrerPolicy:'no-referrer'}).then(function(r){return r.ok?r.json():null}).then(function(j){var d=j&&j.tag_name?{n:String(j.tag_name),d:j.published_at,f:(j.assets||[]).map(function(a){return{n:String(a.name),u:String(a.browser_download_url),s:+a.size,h:String(a.digest||'')}}).filter(function(a){return a.u.indexOf(DEPOT)===0}).slice(0,30)}:0;try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),d:d}))}catch(e){}return d})}
function ilya(d){var m=Math.max(1,Math.round((Date.now()-new Date(d))/6e4)),f;try{f=new Intl.RelativeTimeFormat(L==='ar'?'ar-u-nu-latn':L,{numeric:'auto'})}catch(e){return''}return m<60?f.format(-m,'minute'):m<1440?f.format(-Math.round(m/60),'hour'):f.format(-Math.round(m/1440),'day')}
if(!robot())setTimeout(function(){
 depot('latest').then(function(x){var m=x&&/^maj-0*(\d+)$/.exec(x.n);if(!m)return;$$('[data-maj]').forEach(function(e){e.textContent=e.dataset.maj.replace('%',m[1]).replace('@',ilya(x.d));e.hidden=false})}).catch(function(){});
 depot('tags/distr').then(function(x){var a=x&&x.f.filter(function(f){return/^SAHILEHA_DISTR_\d+\.apk$/.test(f.n)}).sort(function(p,q){return p.n<q.n?1:-1})[0];if(a){D.apk=a.u;$$('[data-dl=apk]').forEach(function(e){e.href=a.u})}}).catch(function(){});
 depot('tags/essai').then(function(x){var a=x&&x.f.filter(function(f){return f.n==='SAHILEHA_PRO_Essai.exe'&&f.s>2e8})[0];if(!a)return;direct=true;D.dl=a.u;var h=/^sha256:([0-9a-f]{64})$/.exec(a.h);if(h){D.sha=h[1];$$('.somme').forEach(function(e){e.textContent=h[1]})}$$('[data-dl=pc]').forEach(function(e){e.href=a.u;e.removeAttribute('target')})}).catch(function(){})},600);

/* ───────── petit message ───────── */
var tst;function dire(x,k){if(tst)tst.remove();tst=el('div','toast');tst.setAttribute('role','status');tst.appendChild(ic(k||'check'));tst.appendChild(el('span','',x));R.appendChild(tst);var m=tst;setTimeout(function(){m.remove()},5200)}

/* ───────── fenêtres ───────── */
function fenetre(cl,rempli){var d=el('dialog',cl);var x=el('button','fermer');x.type='button';x.setAttribute('aria-label',T.fermer);x.appendChild(ic('x'));x.onclick=function(){d.close()};d.appendChild(x);rempli(d);d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){d.remove()});R.appendChild(d);d.showModal();return d}
function yt(id,titre){pas('vidéo '+(titre||id));fenetre('film',function(d){var f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&hl='+L;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=titre||'YouTube';d.appendChild(f)})}
function film(k,titre){var m=D.films[k];if(!m)return false;if(m.yt)return yt(m.yt,titre),true;pas('film '+(titre||k));fenetre('film'+(m.h?' haut':''),function(d){var v=el('video');v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';if(m.p)v.poster=U(m.p);v.src=m.u;d.appendChild(v)});return true}

/* ───────── télécharger : direct, au premier clic ───────── */
function telecharge(e,quoi){var apk=quoi==='apk';pas(apk?'télécharge l’application Android':'télécharge la version d’essai');trace(apk?'Téléchargement application Android':'Téléchargement version d’essai').catch(function(){});try{if(window.fbq)fbq('track','Lead')}catch(x){}
 setTimeout(function(){fenetre('pt',function(d){var b=el('div','etapes');b.appendChild(el('h3','',apk?T.dlapk:direct?T.dlva:T.dlpr));var o=el('ol');(apk?T.apk:direct?T.pc:T.pcm).forEach(function(x){o.appendChild(el('li','',x))});b.appendChild(o);
  if(!apk){var w=/Android|iPhone|iPad/.test(navigator.userAgent);if(w)b.appendChild(el('p','menu-t',T.surpc));if(D.sha&&direct)b.appendChild(el('p','menu-t',T.sha))}
  var a=el('a','bt wa plein',T.aide1);a.href=wa(T.waaide);a.target='_blank';a.rel='noopener noreferrer';a.prepend(ic('message-circle'));b.appendChild(a);d.appendChild(b)})},700)}
R.addEventListener('click',function(e){var a=e.target.closest('[data-dl]');if(a)telecharge(e,a.dataset.dl);
 var f=e.target.closest('[data-film]');if(f&&film(f.dataset.film,f.dataset.titre)){e.preventDefault();return}
 var y=e.target.closest('[data-yt]');if(y&&y.dataset.yt){e.preventDefault();yt(y.dataset.yt,y.dataset.titre)}
 var k=e.target.closest('[data-tt]');if(k){e.preventDefault();pas('TikTok '+k.dataset.titre);fenetre('film haut',function(d){var f=el('iframe');f.src='https://www.tiktok.com/player/v1/'+encodeURIComponent(k.dataset.tt)+'?autoplay=1&rel=0&description=0&music_info=0';f.style.aspectRatio='9/16';f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;f.title=k.dataset.titre;d.appendChild(f)})}});
function wa(x){return'https://wa.me/213776950050?text='+encodeURIComponent(x)}

/* ───────── le métier choisi : tout le site le suit ───────── */
var etat={m:null,v:'pro',d:1,i:0};
function prixDe(c){return D.mt[c].p}
function teinte(c){R.style.setProperty('--m',c?D.mt[c].c:'#1F7AE0')}
function choisir(c,o){o=o||{};if(!D.mt[c])return;etat.m=c;teinte(c);ecrire('m',c);if(!o.muet)pas('métier « '+D.mt[c].fr+' »');
 $$('.mt').forEach(function(a){var on=a.dataset.c===c;a.classList.toggle('on',on);a.setAttribute('aria-current',on?'true':'false')});
 if(petit()&&o.ouvre)fenetre('fichem',function(d){d.appendChild(faitFiche(c))});else{var f=$('.duo .fiche');if(f)f.replaceWith(faitFiche(c))}
 jeu(D.mt[c].j||'sup',c);var s=$('#cmd-m');if(s&&s.value!==c){s.value=c;versionDe(c)}recu();
 $$('[data-wa]').forEach(function(a){a.href=wa(T.wametier.replace('%',D.mt[c].n))})}
function faitFiche(c){var m=D.mt[c],F=el('article','fiche');F.style.setProperty('--m',m.c);F.setAttribute('aria-live','polite');
 var t=el('div','toile'),pl=[];m.i.forEach(function(k,i){var p=el('div','plan'+(i?'':' on'));p.appendChild(im(k,m.n+' '+(i+1)));t.appendChild(p);pl.push(p)});
 if(m.i.length>1){var o=el('div','onglets');m.i.forEach(function(k,i){var b=el('button',i?'':'on');b.type='button';b.setAttribute('aria-label',T.ecran+' '+(i+1));b.appendChild(im(k,'',1));b.onclick=function(){pl.forEach(function(p,j){p.classList.toggle('on',i===j)});$$('button',o).forEach(function(x,j){x.classList.toggle('on',i===j)})};o.appendChild(b)});t.appendChild(o)}
 var fk=m.f&&D.films[m.f]?m.f:null;if(fk||m.y){var j=el('button','joue');j.type='button';j.style.top='auto';j.style.bottom='16px';j.setAttribute('aria-label',T.voirfilm);j.appendChild(ic('play'));if(fk){j.dataset.film=fk}else j.dataset.yt=m.y;j.dataset.titre=m.n;t.appendChild(j)}
 F.appendChild(t);var b=el('div','corps'),h=el('div');h.appendChild(el('h3','',m.n));h.appendChild(el('p','phrase',m.s));b.appendChild(h);
 var u=el('ul','fait');m.o.forEach(function(x){var l=el('li');l.appendChild(ic('check'));l.appendChild(el('span','',x));u.appendChild(l)});var w=el('div','oui');w.appendChild(el('h4','',T.dedans));w.appendChild(u);b.appendChild(w);
 if(m.x.length){var q=el('div','pas');q.appendChild(el('h4','',T.pasdedans));var z=el('ul');m.x.forEach(function(x){var l=el('li');l.appendChild(ic('minus'));l.appendChild(el('span','',x));z.appendChild(l)});q.appendChild(z);b.appendChild(q)}
 var p=el('div','prixf');p.appendChild(el('small','',m.p?T.apartir:T.votreprix));var g=el('strong','da',m.p?da(m.p):'');if(!m.p){g=el('strong','',T.devis)}p.appendChild(g);if(m.a)p.appendChild(el('span','',T.an));p.appendChild(el('em','',m.p?(m.u?T.unique:m.a?T.parAn:T.unefois):T.parlons));b.appendChild(p);
 var a=el('div','acts'),d=el('a','bt jaune',T.essaye);d.href=D.dl;d.dataset.dl='pc';if(!direct)d.target='_blank';d.prepend(ic('download'));a.appendChild(d);var k=el('a','bt nuit',T.commander);k.href='#commander';k.prepend(ic('shopping-cart'));k.onclick=function(){var x=k.closest('dialog');if(x)x.close();choisir(c,{muet:1})};a.appendChild(k);
 if(fk||m.y){var v=el('button','bt clair',T.voirfilm);v.type='button';v.prepend(ic('play'));if(fk)v.dataset.film=fk;else v.dataset.yt=m.y;v.dataset.titre=m.n;a.appendChild(v)}
 var q2=el('a','bt wa',T.question);q2.href=wa(T.wametier.replace('%',m.n));q2.target='_blank';q2.rel='noopener noreferrer';q2.prepend(ic('message-circle'));a.appendChild(q2);b.appendChild(a);F.appendChild(b);return F}
$$('.mt').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();choisir(a.dataset.c,{ouvre:1})})});
function simple(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')}
var fam='',mot='';function filtre(){var q=simple(mot).split(/\s+/).filter(Boolean),nb=0;$$('.mts li').forEach(function(l){var a=l.firstElementChild,m=D.mt[a.dataset.c],ok=(!fam||m.g===fam)&&q.every(function(w){return m.k.indexOf(w)>=0});l.hidden=!ok;if(ok)nb++});var r=$('.rien');if(r)r.hidden=nb>0;$('.mts').classList.toggle('tout',!!(fam||mot)||tout)}
var tout=false;$$('.fams button').forEach(function(b){b.onclick=function(){fam=b.dataset.f;$$('.fams button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});filtre()}});
var ch=$('#cherche');if(ch){var tm;ch.addEventListener('input',function(){mot=ch.value;filtre();clearTimeout(tm);tm=setTimeout(function(){if(mot.length>2)pas('cherche « '+net(mot,40)+' »')},900)});ch.form&&ch.form.addEventListener('submit',function(e){e.preventDefault();var a=$('.mts li:not([hidden]) .mt');if(a){choisir(a.dataset.c,{ouvre:1})}})}
var plus=$('#tout-voir');if(plus)plus.onclick=function(){tout=true;plus.remove();filtre()};

/* ───────── ouverture : l'écran passe d'un métier à l'autre ───────── */
var H=$('.hero .ecran .toile'),pl=$$('.hero .plan'),pu=$$('.hero .puce'),dit=$('.hero .dit-e span:last-child'),hi=0,ht,visible=true,DUR=7000;
function montre(i,main){if(!pl.length)return;hi=(i+pl.length)%pl.length;pl.forEach(function(p,j){p.classList.toggle('on',j===hi);var g=p.firstElementChild;if(j===hi||j===(hi+1)%pl.length){if(g.dataset.src){g.src=g.dataset.src;g.removeAttribute('data-src')}}g.style.setProperty('--z',j===hi&&!calme?p.dataset.z||1.35:1)});
 pu.forEach(function(p,j){p.classList.toggle('on',j===hi)});var P=pl[hi];dit.textContent=P.dataset.dit;if(!etat.m||main)teinteDouce(P.dataset.c);var c=pu[hi],b=c&&c.parentNode;if(b&&(main||!calme)&&b.scrollWidth>b.clientWidth)b.scrollTo({left:c.offsetLeft-b.offsetLeft-b.clientWidth/2+c.clientWidth/2,behavior:'smooth'});
 clearTimeout(ht);if(!calme&&visible)ht=setTimeout(function(){montre(hi+1)},DUR)}
function teinteDouce(c){if(!etat.m)R.style.setProperty('--m',D.mt[c].c)}
pu.forEach(function(p,j){p.onclick=function(){montre(j,1);choisir(p.dataset.c,{ouvre:0})}});
if('IntersectionObserver'in window&&H){new IntersectionObserver(function(x){visible=x[0].isIntersecting;$$('.mur div').forEach(function(d){d.style.animationPlayState=visible?'running':'paused'});clearTimeout(ht);if(visible&&!calme)ht=setTimeout(function(){montre(hi+1)},DUR)}).observe(H)}
montre(0);

/* ───────── la caisse à essayer ───────── */
var J={},son=lire('son','')==='1',ac;
function bip(f,d,t){if(!son)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.type=t||'square';o.frequency.value=f;g.gain.setValueAtTime(.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function jeu(k,c){var P=$('.prods');if(!P||J.k===k)return;J={k:k,l:{},s:D.jeu[k].map(function(p){return p.q}),caisse:J.caisse||48250,no:J.no||126,jour:J.jour||23};P.textContent='';D.jeu[k].forEach(function(p,i){var b=el('button','prod');b.type='button';b.appendChild(ic(p.i));b.appendChild(el('b','',p.n));b.appendChild(el('em','da',da(p.p)));var q=el('i','',n(p.q));b.appendChild(q);b.onclick=function(){if(J.s[i]-(J.l[i]||0)<1){dire(T.plus,'package-x');return}J.l[i]=(J.l[i]||0)+1;bip(1318,.09);ticket()};P.appendChild(b)});ticket()}
function totalJ(){return Object.keys(J.l).reduce(function(a,i){return a+J.l[i]*D.jeu[J.k][i].p},0)}
function ticket(){var o=$('.ticket ol'),k=Object.keys(J.l);o.textContent='';if(!k.length){o.appendChild(el('li','vide',T.videt));o.firstChild.style.background='none'}k.slice(-6).forEach(function(i){var p=D.jeu[J.k][i],l=el('li');l.appendChild(el('span','',J.l[i]+' × '+p.n));l.appendChild(el('b','num',n(J.l[i]*p.p)));var x=el('button');x.type='button';x.setAttribute('aria-label',T.retire+' '+p.n);x.appendChild(ic('x'));x.onclick=function(){if(--J.l[i]<1)delete J.l[i];ticket()};l.appendChild(x);o.appendChild(l)});
 $('.total b').textContent=da(totalJ());$('#encaisse').disabled=!k.length}
var efx=$$('.effet');
function effet(i,h,t,v){var e=efx[i];if(!e)return;e.querySelector('b').textContent=h;e.querySelector('span:not(.ic)').textContent=t;var S=e.querySelector('strong');S.textContent=v;S.className=/[A-Zد]/.test(v)?'da':'num';e.classList.add('vit');setTimeout(function(){e.classList.remove('vit')},1500)}
var enc=$('#encaisse');if(enc)enc.onclick=function(){var t=totalJ(),k=Object.keys(J.l),nb=0;if(!k.length)return;pas('essaie la caisse : '+t+' DA');k.forEach(function(i){nb+=J.l[i];J.s[i]-=J.l[i]});J.caisse+=t;J.no++;J.jour++;var fort=k.sort(function(a,b){return J.l[b]-J.l[a]})[0],p=D.jeu[J.k][fort],q=J.l[fort],reste=J.s[fort],gain=Math.round(t*.18),w=calme?0:420;
 $$('.prod i').forEach(function(x,i){x.textContent=n(J.s[i]);x.classList.toggle('bas',J.s[i]<4)});J.l={};ticket();bip(880,.12);setTimeout(function(){bip(1174,.2)},120);
 effet(0,T.e1.replace('%',J.no),T.e1b.replace('%',nb),da(t));setTimeout(function(){effet(1,p.n+' : '+T.e2.replace('%',n(reste)),reste<4?T.e2c:T.e2b,'−'+q)},w);setTimeout(function(){effet(2,T.e3,T.e3b,n(J.caisse))},w*2);setTimeout(function(){effet(3,T.e4,T.e4b,'+'+n(gain))},w*3);setTimeout(function(){effet(4,T.e5.replace('%',da(t)),T.e5b.replace('%',J.jour),'📱')},w*4)};
var bs=$('#son');if(bs){var ms=function(){bs.textContent=son?T.sonoff:T.sonon;bs.setAttribute('aria-pressed',son)};ms();bs.onclick=function(){son=!son;ecrire('son',son?'1':'');ms();bip(1318,.09)}}

/* ───────── clients : la carte suit la carte, et la bande va et vient ───────── */
var B=$('.bande'),K=$$('.cl'),svg=$('.carte svg'),ci=-1,sens=1,ct,au=null,mainB=0;
function client(i,defile){if(i===ci||!K[i])return;ci=i;var c=K[i],x=+c.dataset.x,y=+c.dataset.y,w=c.dataset.w;K.forEach(function(k,j){k.classList.toggle('on',j===i)});
 if(svg){$$('path',svg).forEach(function(p){p.classList.toggle('ici',p.dataset.w===w)});var lum=$('.lum',svg);lum.setAttribute('cx',x);lum.setAttribute('cy',y);$('.halo',svg).setAttribute('cx',x);$('.halo',svg).setAttribute('cy',y);var z=c.dataset.z||2.1,W=1000,Hh=+svg.dataset.h,tx=Math.min(0,Math.max(W-W*z,W/2-x*z)),ty=Math.min(0,Math.max(Hh-Hh*z,Hh*.42-y*z));$('.monde',svg).style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';$('.carte .leg b').textContent=c.dataset.v;$('.carte .leg span').textContent=c.dataset.n}
 var pr=$('.fleches .prog i');if(pr){pr.style.setProperty('--w',100/K.length+'%');pr.style.setProperty('--x',i*100/K.length+'%')}
 if(defile)B.scrollTo({left:c.offsetLeft-B.offsetLeft-(B.clientWidth-c.clientWidth)/2,behavior:calme?'auto':'smooth'})}
function va(){if(au||Date.now()-mainB<9000)return;var i=ci+sens;if(i>=K.length||i<0){sens=-sens;i=ci+sens}client(i,1)}
if(B){$$('.fleches button').forEach(function(b,j){b.onclick=function(){mainB=Date.now();client(Math.max(0,Math.min(K.length-1,ci+(j?1:-1))),1)}});K.forEach(function(c,i){c.addEventListener('click',function(e){if(!e.target.closest('a,button'))mainB=Date.now(),client(i,1)})});
 ['pointerdown','wheel','touchstart','focusin'].forEach(function(e){B.addEventListener(e,function(){mainB=Date.now()},{passive:true})});var st;B.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){if(Date.now()-mainB>9000)return;var m=B.getBoundingClientRect(),cx=m.left+m.width/2,b=0,bd=1e9;K.forEach(function(k,i){var r=k.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx);if(d<bd)bd=d,b=i});client(b)},120)},{passive:true});
 if('IntersectionObserver'in window)new IntersectionObserver(function(x){clearInterval(ct);if(x[0].isIntersecting){if(ci<0)client(0);if(!calme)ct=setInterval(va,5200)}else if(au){au.pause()}},{threshold:.12}).observe($('.pays'));else client(0)}
$$('.onde button').forEach(function(b){var c=b.closest('.cl'),k=b.dataset.voix,v=D.voix[k],a=null,bars=$$('i',c),q=$('blockquote',c),base=q.textContent;b.onclick=function(){if(a&&!a.paused){a.pause();return}if(au)au.pause();if(!a){a=new Audio(D.sons?D.sons[k]:D.base+'son/'+k+'.m4a');a.addEventListener('timeupdate',function(){var t=a.currentTime,r=t/(a.duration||v.d);bars.forEach(function(x,i){x.classList.toggle('lu',i/bars.length<=r)});var s='';v.l.forEach(function(l){if(l[0]<=t+.15)s=l[L==='ar'?1:L==='en'?3:2]});if(s)q.textContent='« '+s+' »'});
   var fin=function(){au=null;b.replaceChildren(ic('play'));b.setAttribute('aria-label',T.ecoute);if(a.ended||a.currentTime===0){q.textContent=base;bars.forEach(function(x){x.classList.remove('lu')});a.currentTime=0}};a.addEventListener('pause',fin);a.addEventListener('ended',fin)}
  a.play().then(function(){au=a;mainB=Date.now();b.replaceChildren(ic('pause'));b.setAttribute('aria-label',T.pause);client(K.indexOf(c),1);pas('écoute '+c.dataset.n)}).catch(function(){dire(T.sonko,'volume-x')})}});

/* ───────── prix ───────── */
var MUL={1:1,2:1.7,3:1.85,9:2};
function px(v,d){return Math.round(v*MUL[d]/100)*100}
function prixMaj(){$$('.offre[data-p]').forEach(function(o){var v=+o.dataset.p;if(!v)return;$('strong',o).textContent=da(px(v,etat.d));$('.jour',o).textContent=etat.d===9?T.vie:etat.d===1?T.an1:T.soit.replace('%',da(px(v,etat.d)/etat.d))});$$('.durees button').forEach(function(b){var on=+b.dataset.d===etat.d;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$$('.durees button').forEach(function(b){b.onclick=function(){etat.d=+b.dataset.d;prixMaj();var r=$('input[name=duree][value="'+etat.d+'"]');if(r)r.checked=true;recu();pas('durée '+b.textContent.trim())}});
$$('[data-offre]').forEach(function(b){b.addEventListener('click',function(){var r=$('input[name=version][value="'+b.dataset.offre+'"]');if(r)r.checked=true;pas('choisit la version '+b.dataset.offre);recu()})});
$$('.autres button').forEach(function(b){b.onclick=function(){choisir(b.dataset.c,{ouvre:0});aller('#commander')}});
prixMaj();

/* ───────── commande ───────── */
var F=$('#f-cmd');function val(k){var e=F&&F.elements[k];return e?(e.value||''):''}
function versionDe(c){var m=D.mt[c],r=$('input[name=version][value="'+m.v+'"]')||$('input[name=version][value="metier"]');if(r)r.checked=true}
function calcul(){var c=val('metier'),v=val('version'),d=+val('duree')||1,m=D.mt[c],b=0,an=false,dv=false;if(v==='metier'||!v){b=m?m.p:0;an=m&&m.a;dv=!b}else{b={base:15000,avancee:25000,pro:35000,gold:200000}[v]||0;dv=!b;if(m&&m.p>b&&!dv&&m.v===v)b=m.p}
 if(v==='perso')dv=true;var o=+val('app')||0,uni=!!(m&&m.u);return{b:dv?0:uni?b:px(b,d),o:o,dv:dv,uni:uni,d:d,m:m,v:v}}
function recu(){if(!F||!F.isConnected)return;var r=calcul(),dl=$('.recu dl');dl.textContent='';function lg(a,b){var x=el('div');x.appendChild(el('dt','',a));var y=el('dd','',b);x.appendChild(y);dl.appendChild(x)}
 lg(T.r1,r.m?r.m.n:'—');var vv=$('input[name=version]:checked');lg(T.r2,vv?vv.dataset.n:'—');var dd=$('input[name=duree]:checked');lg(T.r3,r.uni?T.unique:dd?dd.dataset.n:'—');if(r.o)lg(T.r4,da(r.o));lg(T.r5,val('livraison')==='usb'?T.usb:T.distance);lg(T.r6,T.compris);
 $('.recu .tt b').textContent=r.dv?T.devis:da(r.b+r.o);}
function verifie(f,ch){var ok=true;ch.forEach(function(k){var e=f.elements[k[0]],v=net(e.value,400),b=k[1](v);e.classList.toggle('faux',!b);e.setAttribute('aria-invalid',!b);if(!b&&ok){ok=false;$('.err',f).textContent=k[2];e.focus()}});if(ok)$('.err',f).textContent='';return ok}
var tel=function(v){return/^(\+?213|00213|0)?[567]\d{8}$/.test(v.replace(/[\s.\-()]/g,''))||/^\+\d{8,15}$/.test(v.replace(/[\s.\-()]/g,''))},nonv=function(v){return v.length>=2};
function piege(f){return(f.elements.site_web&&f.elements.site_web.value)||Date.now()-V.t0<4000}
function attend(k,s){var d=+lire(k,0);if(Date.now()-d<s*1000)return true;ecrire(k,Date.now());return false}
if(F){F.addEventListener('change',recu);F.elements.metier.addEventListener('change',function(){choisir(this.value,{ouvre:0});versionDe(this.value);recu()});
 F.addEventListener('submit',function(e){e.preventDefault();if(!verifie(F,[['nom',nonv,T.errnom],['telephone',tel,T.errtel],['wilaya',nonv,T.errwil]]))return;if(piege(F))return;if(attend('cmd',20)){dire(T.doucement,'clock');return}
  var r=calcul(),no='S'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),tot=r.dv?'sur devis':n(r.b+r.o)+' DA',b=$('button[type=submit]',F),lib=b.textContent;b.disabled=true;pas('envoie une commande '+tot);
  var L1=[{label:'NOUVELLE COMMANDE',value:no},{label:'Nom',value:net(val('nom'),80)},{label:'Téléphone',value:net(val('telephone'),30)},{label:'Wilaya',value:net(val('wilaya'),60)},{label:'Commerce',value:net(val('commerce'),80)||'non dit'},{label:'Métier',value:r.m?r.m.fr:'non choisi'},{label:'Version',value:(function(x){return x?x.value:'?'})($('input[name=version]:checked'))},{label:'Durée',value:r.uni?'paiement unique':{1:'1 an',2:'2 ans',3:'3 ans',9:'à vie'}[r.d]},{label:'Application mobile',value:r.o?n(r.o)+' DA':'non'},{label:'Livraison',value:val('livraison')==='usb'?'clé USB à domicile':'installation à distance'},{label:'Paiement',value:val('paiement')},{label:'TOTAL affiché',value:tot},{label:'Message',value:net(val('message'),600)||'aucun'}].concat(fiche('Commande').slice(1));
  var msg='SAHILEHA PRO '+no+'\n'+T.r1+' : '+(r.m?r.m.n:'')+'\n'+T.r2+' : '+(function(x){return x?x.dataset.n:''})($('input[name=version]:checked'))+'\n'+T.total+' : '+(r.dv?T.devis:da(r.b+r.o))+'\n'+net(val('nom'),80)+', '+net(val('telephone'),30)+', '+net(val('wilaya'),60);
  function fin(ok){b.disabled=false;b.textContent=lib;var M=el('div','merci');M.appendChild(ic(ok?'check':'message-circle'));M.appendChild(el('h3','',ok?T.merci:T.merci2));M.appendChild(el('p','',(ok?T.mercib:T.merci2b).replace('%',no)));var a=el('a','bt wa',T.wacmd);a.href=wa(msg);a.target='_blank';a.rel='noopener noreferrer';a.prepend(ic('message-circle'));M.appendChild(a);F.replaceWith(M);M.scrollIntoView({block:'center',behavior:calme?'auto':'smooth'});try{if(window.fbq)fbq('track','Purchase',{currency:'DZD',value:r.b+r.o})}catch(x){}}
  envoyer(L1,F).then(function(){fin(true)},function(){fin(false)})})}

/* ───────── avis ───────── */
var A=$('#f-avis'),et=0;if(A){var E=$$('.etoiles button',A);E.forEach(function(b,i){b.onclick=function(){et=i+1;E.forEach(function(x,j){x.classList.toggle('on',j<=i);x.setAttribute('aria-pressed',j<=i)})}});
 A.addEventListener('submit',function(e){e.preventDefault();if(!verifie(A,[['nom',nonv,T.errnom],['texte',function(v){return v.length>=6},T.erravis]]))return;if(piege(A))return;if(attend('avis',60)){dire(T.doucement,'clock');return}
  var b=$('button[type=submit]',A);b.disabled=true;var d={nom:net(A.elements.nom.value,60),commerce:net(A.elements.commerce.value,80),etoiles:et||0,texte:net(A.elements.texte.value,700),langue:L};pas('laisse un avis');
  var mail=[{label:'NOUVEL AVIS À VALIDER',value:et?et+' étoiles sur 5':'sans note'},{label:'Nom',value:d.nom},{label:'Commerce',value:d.commerce||'non dit'},{label:'Avis',value:d.texte},{label:'Téléphone',value:net(A.elements.telephone.value,30)||'non donné'}].concat(fiche('Avis').slice(1));
  serveur('avis_ajouter',d).catch(function(){});envoyer(mail,A).then(function(){A.reset();E.forEach(function(x){x.classList.remove('on')});et=0;b.disabled=false;dire(T.avisok)},function(){b.disabled=false;dire(T.avisko,'wifi-off')})});
 serveur('avis_liste',{langue:L}).then(function(r){var l=r&&(r.avis||(r.data&&r.data.avis)||r.result&&r.result.avis);if(!l||!l.length)return;var m=$('.murs');l.slice(0,12).forEach(function(a){var u=el('article','un-avis'),h=el('div','hd');h.appendChild(el('b','',net(a.nom,60)));if(a.commerce)h.appendChild(el('small','',net(a.commerce,80)));if(+a.etoiles)h.appendChild(el('span','','★'.repeat(Math.min(5,+a.etoiles))));u.appendChild(h);u.appendChild(el('p','',net(a.texte,700)));m.appendChild(u)});$('.murs .vide-a')&&$('.murs .vide-a').remove()}).catch(function(){})}

/* ───────── navigation ───────── */
function aller(h){var x=document.getElementById(h.slice(1));if(x)x.scrollIntoView({behavior:calme?'auto':'smooth',block:'start'})}
var tt=$('.tete');$('.menu').onclick=function(){var o=tt.classList.toggle('ouvert');this.setAttribute('aria-expanded',o)};$$('.tete nav a').forEach(function(a){a.addEventListener('click',function(){tt.classList.remove('ouvert')})});
var rq=0;addEventListener('scroll',function(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;var h=document.documentElement;tt.style.setProperty('--lu',Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)))})},{passive:true});
if('IntersectionObserver'in window){var o1=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('la');o1.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.vient').forEach(function(e){o1.observe(e)});
 var o2=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;var id=e.target.id;if(!V.vus[id]){V.vus[id]=1;pas('regarde « '+(e.target.dataset.fr||id)+' »')}$$('.tete nav a').forEach(function(a){a.classList.toggle('ici',a.getAttribute('href')==='#'+id)})})},{rootMargin:'-45% 0px -45% 0px'});$$('section[id]').forEach(function(s){o2.observe(s)})}else $$('.vient').forEach(function(e){e.classList.add('la')});
$$('.lan a').forEach(function(a){a.addEventListener('click',function(){ecrire('l',a.lang)})});

/* ───────── le guide ───────── */
var G=$('.aide'),gb=$('.aide>button'),g=null,ctx=null;
function parle(x,moi){var p=el('p',moi?'moi':'',x);g.fil.appendChild(p);g.fil.scrollTop=1e9;return p}
function reps(l){var d=el('div','rep');l.forEach(function(r){var b=el(r.h?'a':'button','',r.t);if(r.h){b.href=r.h;if(/^http/.test(r.h)&&!r.dl){b.target='_blank';b.rel='noopener noreferrer'}if(r.dl)b.dataset.dl=r.dl;if(r.h[0]==='#')b.addEventListener('click',function(e){e.preventDefault();if(petit())ferme();aller(r.h)})}else{b.type='button';b.onclick=function(){repond(r.q||r.t,r)}}d.appendChild(b)});g.fil.appendChild(d);g.fil.scrollTop=1e9}
function metierDit(q){var best=null,bs=0,w=q.split(/[^a-z0-9\u0600-\u06ff]+/).filter(function(x){return x.length>2});Object.keys(D.mt).forEach(function(c){var s=0;w.forEach(function(x){var k=D.mt[c].k;if(k.indexOf(x)>=0)s+=x.length;else if(x.length>4&&k.indexOf(x.slice(0,-1))>=0)s+=x.length-2;else if(/^ال/.test(x)&&k.indexOf(x.slice(2))>=0)s+=x.length-2});if(s>bs)bs=s,best=c});return bs>=3?best:null}
function repond(x,r){parle(x,1);pas('demande au guide : '+net(x,80));var q=simple(x);setTimeout(function(){
  var i=null;D.g.some(function(k){return k.m.some(function(w){return q.indexOf(w)>=0})&&(i=k)});var c=(r&&r.c)||metierDit(q);
  if(c&&(!i||i.id==='prix'||i.id==='bonjour')){ctx=c;choisir(c,{ouvre:0});var m=D.mt[c];parle(m.n+'\n'+m.s+'\n\n'+(m.p?T.apartir+' '+da(m.p)+(m.a?' '+T.an:''):T.devis)+'.');reps([{t:T.gvoir,h:'#metiers'},{t:T.essaye,h:D.dl,dl:'pc'},{t:T.commander,h:'#commander'},{t:T.gautre,q:T.gautre}]);return}
  if(i){parle(i.r);reps(i.a.map(function(a){return a==='dl'?{t:T.dl,h:D.dl,dl:'pc'}:a==='apk'?{t:T.dlapk2,h:D.apk,dl:'apk'}:a==='wa'?{t:'WhatsApp',h:wa(T.waaide)}:a==='tel'?{t:'0776 95 00 50',h:'tel:+213776950050'}:{t:T.gl[a],h:'#'+a}}));return}
  parle(T.gpas);reps([{t:'WhatsApp',h:wa(net(x,300))},{t:'0776 95 00 50',h:'tel:+213776950050'},{t:T.gl.metiers,h:'#metiers'},{t:T.gl.prix,h:'#prix'}])},calme?0:350)}
function ouvre(){if(g)return;g=el('div','guide');g.setAttribute('role','dialog');g.setAttribute('aria-label',T.gtitre);var h=el('header');h.appendChild(ic('sparkles'));var d=el('div');d.appendChild(el('b','',T.gtitre));d.appendChild(el('small','',T.gsous));h.appendChild(d);var x=el('button');x.type='button';x.setAttribute('aria-label',T.fermer);x.appendChild(ic('x'));x.onclick=ferme;h.appendChild(x);g.appendChild(h);g.fil=el('div','fildit');g.fil.setAttribute('aria-live','polite');g.appendChild(g.fil);
 var f=el('form'),i=el('input');i.placeholder=T.gphrase;i.setAttribute('aria-label',T.gphrase);i.maxLength=200;i.autocomplete='off';var b=el('button');b.type='submit';b.setAttribute('aria-label',T.genvoi);b.appendChild(ic('send'));f.appendChild(i);f.appendChild(b);f.onsubmit=function(e){e.preventDefault();var v=net(i.value,200);if(v){i.value='';repond(v)}};g.appendChild(f);G.insertBefore(g,gb);gb.hidden=true;parle(T.gbon);reps(T.gch.map(function(t){return{t:t}}));if(!petit())i.focus();pas('ouvre le guide')}
function ferme(){if(g){g.remove();g=null;gb.hidden=false;gb.focus()}}
if(gb)gb.onclick=ouvre;addEventListener('keydown',function(e){if(e.key==='Escape'&&g&&!R.querySelector('dialog[open]'))ferme()});

/* ───────── départ ───────── */
var h=decodeURIComponent(location.hash.slice(1)),dep=/^metier-/.test(h)?h.slice(7):null;jeu('sup');recu();
if(dep&&D.mt[dep]){choisir(dep,{ouvre:0});setTimeout(function(){aller('#metiers')},60)}else{var a0=lire('m','');if(D.mt[a0])choisir(a0,{muet:1});else{var f0=$('.duo .fiche');if(f0){f0.replaceWith(faitFiche('superette'));var c0=$('.mt[data-c=superette]');c0&&c0.classList.add('on')}}}
filtre();R.classList.add('pret');pas('arrive ('+source()+')');
})();

/*§§ =========================================================================
   40. Team, Greenhouse and plant detail pages    (src/js/40-ui-team-green.js)
   stats line, buildTeam (team editor), buildGreen (collection) and
   detail() (one plant page).
   ========================================================================= §§*/
function stats(u){return `${u.cost?`<span class="c">${u.cost} water</span>`:''}<span>HP ${u.hp}</span><span>Attack ${u.atk}${u.area?' (area)':''}</span><span>Reach ${u.rng}</span><span>Speed ${u.spd}</span>`}
$('#goTeam').onclick=()=>{buildTeam();show('team')};$('#teamBack').onclick=()=>show('home');
/*§ preTeam(go): team screen shown before a battle; Next runs go(), Back returns home. Only 'Next stage' skips it. */
let PRE=null;
function preTeam(go){PRE={go};buildTeam();show('team');$('#teamTitle').textContent='Pick your team';$('#teamNext').style.display=''}
function preEnd(){PRE=null;const t=$('#teamTitle'),n=$('#teamNext');if(t)t.textContent='Your team';if(n)n.style.display='none'}
$('#teamNext').onclick=()=>{if(!PRE)return;if(!S.team.length){buildTeam('Pick at least one plant first.');return}const g=PRE.go;preEnd();g()};
function buildTeam(msg){$('#teamHint').textContent=msg||`${S.team.length} of ${TEAMMAX} picked. Tap a plant to add or remove it. Hold a plant to see everything it does. One version of each Mythic.${wbuffN()?` World bonus: +${Math.round((wbuff()-1)*100)}% HP and Attack.`:''}`;
 $('#teamBar').innerHTML=[...Array(TEAMMAX)].map((_,i)=>{const e=S.team[i];if(!e)return'<div class="e"></div>';const id=unitId(e),T=TIERS[P[id].tier];return`<div style="--tc:${T.c};--tb:${T.l}"><img alt="${P[id].n}" src="${portrait(id)}">${(pt=>`<span class="tpot${pt>=7?' mx':''}" aria-label="Potential ${pt} of 7">${pt>=7?'MAX':'P'+pt}</span>`)((S.inv[e.k]||{}).pot||0)}<button data-rm="${i}" aria-label="Remove ${P[id].n}">✕</button></div>`}).join('');
 $('#teamBar').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{if(S.team.length>1){S.team.splice(+b.dataset.rm,1);save();buildTeam()}else buildTeam('Keep at least one plant in your team.')});
 filterBar($('#tFilt'),FST.team,()=>buildTeam(),false);
 const owned=applyFilt(CARDS.filter(k=>S.inv[k]&&hasArt(k)),FST.team);
 $('#teamList').innerHTML=owned.length?owned.map((k,n)=>{const e=S.team.find(e=>e.k===k),on=!!e,f=FORMS[k],form=e&&e.form||'normal',id=f?f[form]:k,pot=S.inv[k].pot,T=TIERS[P[k].tier];
  const vers=f&&Object.keys(f).length>1?`<div class="fr">${['normal','flowering','fruiting'].filter(v=>f[v]).map(v=>`<button data-v="${v}" aria-pressed="${on&&form===v}" ${pot<FORM_UNLOCK[v]?'disabled':''} aria-label="${FORM_NAME[v]}">${{normal:'Base',flowering:'Bloom',fruiting:'Fruit'}[v]}</button>`).join('')}</div>`:'';
  return`<div role="button" tabindex="0" class="gc pick${on?' in':''}${pot>=7?' maxp'+(n%2?' alt':''):''}" data-k="${k}" aria-pressed="${on}" style="--tc:${T.c};--tb:${T.l}">${gBadge(k)}<img alt="" src="${portrait(id)}"><b>${P[id].n}</b>${tagsHtml(built(id))}<span class="sm">${built(id).cost} water</span>${pips(pot)}${vers}</div>`}).join(''):'<p class="hint">No plants match these filters.</p>';
 document.querySelectorAll('.pick').forEach(b=>{let lpT=0;b.onpointerdown=e=>{b._lp=0;clearTimeout(lpT);lpT=setTimeout(()=>{b._lp=1;detail(b.dataset.k)},500)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(lpT);b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}};
  b.onclick=ev=>{if(b._lp){b._lp=0;return}const k=b.dataset.k,i=S.team.findIndex(e=>e.k===k),vb=ev.target.closest('[data-v]');let m;
   if(vb){if(vb.disabled)return;const v=vb.dataset.v;if(i>=0)S.team[i].form=v;else if(S.team.length<TEAMMAX)S.team.push({k,form:v});else m='Your team is full. Remove a plant from the bar at the top first.'}
   else if(i>=0){if(S.team.length>1)S.team.splice(i,1);else m='Keep at least one plant in your team.'}
   else if(S.team.length<TEAMMAX)S.team.push(FORMS[k]?{k,form:'normal'}:{k});else m='Your team is full. Remove a plant from the bar at the top first.';
   save();play('tap');const y=$('#teamList').scrollTop;buildTeam(m);$('#teamList').scrollTop=y}})}
/* ---------- Greenhouse ---------- */
function buildGreen(){try{ketSync()}catch(e){}const got=CARDS.filter(k=>S.inv[k]).length;$('#greenCnt').textContent=`${got} / ${CARDS.length} plants`;
 filterBar($('#gFilt'),FST.green,buildGreen,true);
 const ks=applyFilt(CARDS.filter(k=>P[k].tier!=='secret'||S.inv[k]||FST.green.tier==='secret'),FST.green);
 $('#gGrid').innerHTML=ks.length?ks.map((k,n)=>{const it=S.inv[k],T=TIERS[P[k].tier],f=FORMS[k];
  return`<div class="gc${it&&it.pot>=7?' maxp'+(n%2?' alt':''):''}" role="button" tabindex="0" data-k="${k}" style="--tc:${it?T.c:'#b5a88f'};--tb:${it?T.l:'#efe6d2'}">${gBadge(k)}<img alt="" src="${it?cardArt(k):silhouette(k)}"><b>${it?P[k].n:'???'}</b>${it?tagsHtml(P[k])+pips(it.pot):`<span class="sm">${T.n}</span>`}${it&&f&&Object.keys(f).length>1?`<span class="vers">${['flowering','fruiting'].filter(v=>it.pot>=FORM_UNLOCK[v]).map(v=>FORM_NAME[v]).join(', ')||'Normal only'}</span>`:''}</div>`}).join(''):'<p class="hint">No plants match these filters.</p>';
 document.querySelectorAll('#gGrid .gc').forEach(c=>{c.onclick=()=>detail(c.dataset.k);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();detail(c.dataset.k)}}})}
function detail(k,form='normal'){try{ketSync()}catch(e){}const it=S.inv[k];if(!it){modal(`<h2>Not grown yet</h2><p>This ${TIERS[P[k].tier].n} plant hasn't come out of a Seed Pod yet.</p>`,[['OK','',()=>{}]]);return}
 const f=FORMS[k],id=f?f[form]:k,u=P[id],b=built(id),T=TIERS[u.tier],my=u.tier==='mythic';
 const txt=POT_SEC[u.k]||POT_TXT[u.k==='rimba'?'secret':u.tier==='secret'?'secretG':u.tier];
 $('#dbox').innerHTML=`<div class="dhead"><img alt="" src="${cardArt(id)}"><div><h2>${u.n}</h2><p class="sm"><i>${u.sci||''}</i></p><span class="tierTag" style="background:${T.c}">${T.n}</span> ${pips(it.pot)}</div></div>
  ${f&&Object.keys(f).length>1?`<div class="vtabs">${['normal','flowering','fruiting'].filter(v=>f[v]).map(v=>`<button data-v="${v}" aria-pressed="${v===form}">${FORM_NAME[v]}${it.pot<FORM_UNLOCK[v]?' (locked)':''}</button>`).join('')}</div>`:''}
  <p>${u.d}</p>${typeof SECINFO!=='undefined'&&SECINFO[k]?`<p class="sm"><b>In your team:</b> ${SECINFO[k].pas}</p><p class="sm"><b>Awakened (on the field):</b> ${SECINFO[k].awk}</p><p class="sm"><b>Its own power:</b> ${SECINFO[k].own}</p>`:''}${tagsHtml(b)}
  <div class="dstats"><span>Water ${b.cost}</span><span>HP ${b.hp}</span><span>Atk ${b.atk}</span><span>Reach ${u.rng}</span><span>Speed ${u.spd}</span><span>Cooldown ${b.cd}s</span></div>
  ${k==='theketapang'?ketGrowthHtml():`<p class="sm">Copies: ${it.copies}. ${it.pot>=7?'Max potential reached. More copies turn into Sap.':`${1} more cop${''}y for the next level.`}</p>`}
  <h3 style="margin:4px 0">Potential</h3><ol class="plist">${txt.map((t,i)=>`<li class="${it.pot>i?'ok':''}">Level ${i+1}: ${t}</li>`).join('')}</ol>
  ${my&&u.maxPotential?`<p class="sm"><b>${u.maxPotential.name}</b> ${it.pot>=7?'(unlocked)':'(unlocks at level 7)'}${u.maxPotential.d?'<br>'+u.maxPotential.d:''}</p>`:''}`;
 const close=document.createElement('button');close.className='btn';close.textContent='Close';close.onclick=()=>$('#detail').classList.remove('on');close.style.cssText='position:sticky;bottom:0;z-index:2;box-shadow:0 -4px 14px #0003';$('#dbox').append(close);const x=document.createElement('button');x.className='dX';x.textContent='✕';x.setAttribute('aria-label','Close');x.onclick=close.onclick;$('#dbox').prepend(x);
 document.querySelectorAll('#dbox .vtabs button').forEach(bt=>bt.onclick=()=>detail(k,bt.dataset.v));$('#detail').classList.add('on')}
/* ---------- Seed Pods ---------- */


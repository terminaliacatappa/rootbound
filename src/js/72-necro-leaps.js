/*§§ =========================================================================
   72. Necrollante leaps    (src/js/72-necro-leaps.js)
   Build 36.17: Necrollante leaps and slow secrets walking at their
   garden's speed.
   ========================================================================= §§*/
/* ---------- Build 36.17: Necrollante leaps; slow secrets walk as fast as the fastest Mythic of their garden ---------- */
(function(){const T={rimba:{mode:'front',range:620,time:.95,arc:85,sw:120,gap:9,near:200,landR:200,landPct:9,stun:1.1,push:120,shake:.35,col:'130,60,150',t:'It leaps toward the front line, and every landing splashes the humans around it.'}};
 for(const k in T){const {t,...H}=T[k];for(const o of [P[k],UNITS.find(x=>x.k===k)]){if(!o)continue;o.fx=Object.assign({},o.fx,{hop:Object.assign({},H)});if(o.d&&!o.d.includes(t))o.d+=' '+t}}
 /* movement speed (not attack rate): raised to the fastest Mythic form of the secret's own garden; never lowered */
 const SPD={catsugi:15,oasis:10,gaia:40,mire:11,cloudweaver:58,livingmtn:10,driftbloom:10,hollowredwood:22};
 for(const k in SPD)for(const o of [P[k],UNITS.find(x=>x.k===k)])if(o&&o.spd<SPD[k])o.spd=SPD[k];
 /* support secrets walk, but never ahead of the leading plant */
 for(const k of ['catsugi','oasis','gaia','cloudweaver','driftbloom','tidewalker'])for(const o of [P[k],UNITS.find(x=>x.k===k)]){if(!o)continue;o.fx=Object.assign({},o.fx,{stayBehind:1});const t='It walks, but never ahead of the front line.';if(o.d&&!o.d.includes(t))o.d+=' '+t}})();

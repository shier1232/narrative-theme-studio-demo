(function(root) {
  'use strict';
  function artwork(theme, palette, seedText) {
    let seed = 2166136261;
    for (const ch of String(seedText)) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const stars = Array.from({length:125}, () => {
      const x = (random()*1000).toFixed(1), y = (random()*230).toFixed(1);
      return '<circle cx="'+x+'" cy="'+y+'" r="'+(random()*1.15+.2).toFixed(1)+'" opacity="'+(random()*.55+.15).toFixed(2)+'"/>';
    }).join('');
    const ridges = Array.from({length:4}, (_,layer) => {
      let y = 203 + layer*22, d = 'M-20 '+y;
      for (let x=-20; x<1020; x+=65) {
        const y1 = y - random()*(26-layer*3), y2 = y + random()*10;
        d += ' Q'+(x+32)+' '+y1.toFixed(1)+' '+(x+65)+' '+y2.toFixed(1);
      }
      return '<path d="'+d+' L1050 410 H-20 Z" fill="'+palette.ground[Math.min(2,Math.floor(layer/1.5))]+'" opacity="'+(.7+layer*.09).toFixed(2)+'"/>';
    }).join('');
    const ripples = Array.from({length:74}, (_,i) => {
      const x = random()*1040-20, y = 272 + random()*120, w = 9+random()*80;
      return '<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+' q'+(w/2).toFixed(1)+' -2 '+w.toFixed(1)+' 0" fill="none" stroke="'+palette.accent+'" stroke-width="'+(i%3===0?1.2:.65)+'" opacity="'+(random()*.22+.035).toFixed(2)+'"/>';
    }).join('');
    const skyDetail = Array.from({length:14}, (_,i) => {
      const y=32+i*13, x=30+random()*280, w=100+random()*260;
      return '<path d="M'+x.toFixed(1)+' '+y+' q'+(w*.45).toFixed(1)+' -12 '+w.toFixed(1)+' -3" fill="none" stroke="'+palette.orb+'" stroke-width="'+(i%3+1)*.7+'" opacity="'+(.025+random()*.035).toFixed(3)+'"/>';
    }).join('');
    const glints = Array.from({length:42}, () => {
      const y=272+random()*107, spread=(y-250)*.5, x=722+(random()-.5)*spread;
      return '<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+' h'+(3+random()*18).toFixed(1)+'" stroke="'+palette.orb+'" stroke-width="'+(.5+random()).toFixed(1)+'" opacity="'+(.06+random()*.23).toFixed(2)+'"/>';
    }).join('');
    const ground = theme === 'orbit'
      ? '<circle cx="692" cy="160" r="145" fill="url(#planet)"/><path d="M532 185 Q686 233 849 155" fill="none" stroke="'+palette.accent+'" stroke-width="2" opacity=".4"/><path d="M-30 295 Q330 220 560 296 T1040 290 V410 H-30Z" fill="'+palette.ground[2]+'"/>'
      : '<circle cx="725" cy="101" r="43" fill="url(#orb)"/>'+ridges+ripples;
    const building = theme === 'orbit'
      ? '<g transform="translate(695 228) rotate(-12)"><path d="M-56 0 L-34 -35 39 -35 62 0 37 17 -39 17Z" fill="#252b49" stroke="#8b85bd"/><path d="M-34 -35 L-10 -47 26 -47 39 -35Z" fill="#6f6897"/><path d="M-91 -13 L-57 -13 -45 3 -91 3Z M59 -13 L95 -13 95 3 50 3Z" fill="#60688f" stroke="#969bc5"/><path d="M-20 -21 H25" stroke="'+palette.accent+'" stroke-width="3" stroke-dasharray="5 5"/></g>'
      : '<g transform="translate(670 0)"><path d="M-72 253 L-37 239 91 239 122 252 92 261 -63 263Z" fill="'+palette.ground[2]+'"/><path d="M-37 244 L-22 174 18 174 35 244Z" fill="#172b36" stroke="#78958c" stroke-width="1.4"/><path d="M-22 174 L-14 162 15 162 18 174Z" fill="#405c5d"/><path d="M-16 159 V137 L13 137 17 159Z" fill="#29444a" stroke="#8da99a"/><path d="M-21 137 L-2 124 20 137Z" fill="#526b66"/><path d="M-11 142 H10 V155 H-11Z" fill="'+palette.accent+'" opacity=".9"/><path d="M-1 139 V157 M-25 178 L-34 232 M20 178 L30 232" stroke="#9db4a5" opacity=".55"/><path d="M-29 199 H26 M-34 222 H31" stroke="#7b9890" opacity=".5"/><path d="M38 238 L49 215 89 215 101 239Z" fill="#21363c" stroke="#718d85"/><path d="M55 222 H78 V230 H55Z" fill="'+palette.accent+'" opacity=".5"/><path d="M-68 258 L-105 280 -108 284 -59 265" fill="#223b41" stroke="#6c8d82"/><path d="M-92 271 L-86 274 M-78 263 L-72 268" stroke="#86a092"/></g>';
    const lighthouse = '<g transform="translate(680 260) scale(1.28) translate(0 -260)">'+
      '<path d="M-4 144 L-300 114 Q-354 126 -380 153 L-6 155Z" fill="url(#beam)" opacity=".55"/>'+
      '<ellipse cx="2" cy="256" rx="116" ry="14" fill="#091b25" opacity=".52"/>'+
      '<path d="M-100 257 -68 244 -28 245 20 239 90 244 118 253 82 260 -23 265Z" fill="#344952" stroke="#64817e" stroke-width="1"/>'+
      '<path d="M-60 249 -24 171 17 171 38 249Z" fill="url(#tower)" stroke="#7b938b" stroke-width="1.3"/>'+
      '<path d="M-24 171 17 171 38 249 11 249Z" fill="#233b45" opacity=".85"/>'+
      '<path d="M-40 209 -6 209 26 210 M-49 232 -2 232 32 233 M-32 190 -3 190 22 191" fill="none" stroke="#8ea197" stroke-width="1" opacity=".67"/>'+
      '<path d="M-17 173 -27 238 M-9 173 -10 240 M2 174 7 239" fill="none" stroke="#9db2a4" opacity=".44"/>'+
      '<path d="M-19 251v-13q7-9 14 0v13Z" fill="#13252e" stroke="#68817d"/>'+
      '<path d="M-27 172 -25 163 17 163 24 172Z" fill="#526e6b" stroke="#90a89c"/>'+
      '<path d="M-20 163 -18 139 11 139 15 163Z" fill="#203a43" stroke="#91aaa0"/>'+
      '<path d="M-15 143 H9 V157 H-15Z" fill="'+palette.accent+'"/>'+
      '<path d="M-9 140 V161 M2 140 V161 M-21 158 H14" stroke="#557f78" stroke-width="1.2"/>'+
      '<path d="M-26 140 -4 124 20 140Z" fill="#4a6664" stroke="#91a59a"/>'+
      '<path d="M-4 124v-8 M-7 118h6" stroke="#8ea799"/>'+
      '<path d="M42 246 49 225 91 225 104 246Z" fill="url(#tower)" stroke="#718985"/>'+
      '<path d="M44 226 55 217 89 217 96 226Z" fill="#586d68"/>'+
      '<path d="M56 231h26v8H56Z" fill="'+palette.accent+'" opacity=".46"/>'+
      '<path d="M60 230v10 M68 230v10 M76 230v10 M86 228l7 14" stroke="#324b51"/>'+
      '<path d="M-79 250 -107 275 -101 278 -69 255" fill="#304c50" stroke="#789187"/>'+
      '<path d="M-94 264l8 4 M-86 256l8 5 M-101 270l9 3" stroke="#90a59a"/>'+
      '</g>';
    const desertStation = '<g transform="translate(690 251)">'+
      '<path d="M-108 14 -89 -30 -54 -43 58 -46 102 -14 112 12Z" fill="#49323a" stroke="#c08766"/>'+
      '<path d="M-82 3 -72 -47 26 -58 80 -33 85 7Z" fill="url(#tower)" stroke="#d39770"/>'+
      '<path d="M-72 -47 -34 -72 55 -68 80 -33 26 -58Z" fill="#aa765d" stroke="#e2a679"/>'+
      '<path d="M-37 5v-28q14-25 28 0V5Z" fill="#392d39" stroke="#d0926e" stroke-width="2"/>'+
      '<path d="M3 -28h27v17H3Z M41 -24h23v14H41Z" fill="'+palette.accent+'" opacity=".6"/>'+
      '<path d="M-65 -35h29 M-69 -18h26 M-71 -5h29 M-3 -43h62 M-3 -35h76 M-2 -5h77 M16 -43v8 M48 -35v9" stroke="#d49974" opacity=".55"/>'+
      '<path d="M-16 -70v-23m-8 8h16 M42 -70l10 -19 10 19" stroke="#dba27a" fill="none"/>'+
      '<path d="M-110 15q85-14 225-1" stroke="#e1a777" fill="none"/></g>';
    const structure = theme === 'ocean' ? lighthouse : theme === 'desert' ? desertStation : building;
    const foreground = '<path d="M0 357 54 348 99 351 145 342 184 355 236 354 272 369 326 365 400 391 H0Z" fill="'+palette.ground[2]+'" opacity=".72"/>'+
      '<path d="M0 357 54 348 99 351 145 342 184 355 236 354 272 369" fill="none" stroke="'+palette.accent+'" opacity=".16"/>';
    return '<svg viewBox="0 0 1000 390" preserveAspectRatio="xMidYMid slice" role="img" aria-label="场景概念插画" xmlns="http://www.w3.org/2000/svg"><defs>'+
      '<linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+palette.sky[0]+'"/><stop offset=".62" stop-color="'+palette.sky[1]+'"/><stop offset="1" stop-color="'+palette.sky[2]+'"/></linearGradient>'+
      '<radialGradient id="orb"><stop stop-color="'+palette.orb+'"/><stop offset=".73" stop-color="'+palette.orb+'" stop-opacity=".85"/><stop offset="1" stop-color="'+palette.orb+'" stop-opacity=".12"/></radialGradient>'+
      '<radialGradient id="planet" cx=".25" cy=".2"><stop stop-color="'+palette.orb+'"/><stop offset=".26" stop-color="'+palette.glow+'"/><stop offset="1" stop-color="'+palette.ground[2]+'"/></radialGradient>'+
      '<linearGradient id="tower"><stop stop-color="'+palette.ground[2]+'"/><stop offset=".46" stop-color="'+palette.ground[0]+'"/><stop offset="1" stop-color="'+palette.ground[2]+'"/></linearGradient>'+
      '<linearGradient id="beam"><stop stop-color="'+palette.accent+'" stop-opacity="0"/><stop offset="1" stop-color="'+palette.accent+'" stop-opacity=".7"/></linearGradient>'+
      '<linearGradient id="shade" x2="0" y2="1"><stop offset=".55" stop-color="#07121b" stop-opacity="0"/><stop offset="1" stop-color="#07121b" stop-opacity=".58"/></linearGradient></defs>'+
      '<path fill="url(#sky)" d="M0 0H1000V390H0Z"/><g fill="'+palette.orb+'">'+stars+'</g>'+skyDetail+ground+
      (theme === 'ocean' ? glints : '')+structure+foreground+
      '<path d="M0 330 Q185 290 390 345 T740 328 T1030 320 V410 H0Z" fill="'+palette.ground[2]+'" opacity=".55"/>'+
      '<path d="M0 0H1000V390H0Z" fill="url(#shade)"/></svg>';
  }
  function portrait(theme, p) {
    const face = theme === 'orbit' ? '#6a6483' : theme === 'desert' ? '#a06b53' : '#54746f';
    return '<svg viewBox="0 0 330 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="巡航员概念角色">'+
      '<defs><linearGradient id="pCoat" x1="0" x2="1" y2=".8"><stop stop-color="'+p.glow+'"/><stop offset=".28" stop-color="#344952"/><stop offset=".7" stop-color="#172730"/><stop offset="1" stop-color="#0d1b24"/></linearGradient>'+
      '<linearGradient id="pGlass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p.accent+'"/><stop offset=".32" stop-color="#456b70"/><stop offset="1" stop-color="#152b37"/></linearGradient></defs>'+
      '<path d="M23 440 40 331 77 288 111 272 130 246 203 246 223 271 269 294 300 338 322 440Z" fill="url(#pCoat)" stroke="#75928b" stroke-width="2"/>'+
      '<path d="M50 337 83 295 116 283 134 313 93 352 74 440H28Z M225 282 268 302 296 343 320 440 255 440 242 352Z" fill="#21353e" stroke="#57736e"/>'+
      '<path d="M93 352 131 304 171 328 213 304 246 352 257 440H74Z" fill="#243a42" stroke="#68867b"/>'+
      '<path d="M129 247 127 281 169 310 206 279 201 244Z" fill="'+face+'" stroke="#86a397"/>'+
      '<path d="M109 281 130 267 170 304 204 267 225 281 206 318 172 337 133 318Z" fill="#30494e" stroke="#82a195"/>'+
      '<path d="M128 275 166 310 145 314 119 290 M206 274 173 310 196 314 215 291" fill="none" stroke="'+p.accent+'" opacity=".62"/>'+
      '<path d="M116 121 138 93 190 89 221 117 231 168 219 222 198 250 162 263 131 241 109 200Z" fill="#1e3038" stroke="#78948d" stroke-width="2"/>'+
      '<path d="M114 139 131 107 166 98 205 107 225 131 228 175 214 199 120 196Z" fill="url(#pGlass)" stroke="#92aca0" stroke-width="2"/>'+
      '<path d="M122 143 143 118 185 110 211 126 219 151 190 138 148 139Z" fill="#a3d8c5" opacity=".22"/>'+
      '<path d="M116 163 132 181 145 215 165 238 193 232 211 211 222 181 221 209 207 235 190 251 158 254 134 237 116 208 108 183Z" fill="url(#pCoat)" stroke="#708b83"/>'+
      '<path d="M135 196 145 217 164 235 192 229 207 210 213 190 181 205 157 204Z" fill="'+face+'" opacity=".82"/>'+
      '<path d="M130 180q41 21 88-6l-6 22q-45 21-77 0Z" fill="#152933" stroke="#71988c"/>'+
      '<path d="M137 183q40 17 75-4" stroke="'+p.accent+'" stroke-width="2" fill="none" opacity=".8"/>'+
      '<path d="M103 154 115 147 123 161 119 190 108 195 101 185Z M222 147 235 156 238 184 228 195 218 187Z" fill="#2a4148" stroke="#728d85"/>'+
      '<path d="M104 161l8-5 5 9 M226 158l7 5 2 17" stroke="'+p.accent+'" opacity=".65" fill="none"/>'+
      '<path d="M84 300 105 308 88 345 59 363 47 347 M239 300 263 312 284 348 265 359 245 341" fill="#3c5155" stroke="#708e83"/>'+
      '<path d="M96 348 110 357 97 440 83 440Z M236 348 221 359 239 440 252 440Z" fill="#152830" stroke="#68857a"/>'+
      '<path d="M125 361 158 350 158 384 120 389Z M182 351 215 360 219 387 184 382Z" fill="#1b3038" stroke="#69867c"/>'+
      '<path d="M137 365l12-3 M191 362l13 3 M167 331v103 M47 378l35-14 M253 364l36 17" stroke="#8aa093" opacity=".62"/>'+
      '<path d="M108 405h116l5 17H105Z" fill="#17272d" stroke="#5d796e"/><rect x="158" y="402" width="25" height="19" rx="3" fill="#354c4c" stroke="#86a295"/>'+
      '<path d="M171 408h7" stroke="'+p.accent+'" stroke-width="2"/>'+
      '</svg>';
  }
  if (typeof module === 'object' && module.exports) module.exports = {artwork,portrait};
  else root.StoryArt = {artwork,portrait};
})(typeof globalThis !== 'undefined' ? globalThis : this);

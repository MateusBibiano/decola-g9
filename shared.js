/* Decola G9 · dados e conexão compartilhados entre telão e celular */
const S=[{"id":"ei","nome":"Educação Infantil","cor":"#ff9ec4","x":-95,"titulo":"Pequenos Astronautas, Grandes Descobertas: Sentindo o Céu e Cuidando do Nosso Jardim","itens":[{"id":"pm","curto":"Pré-Mat. e Mat. I","ano":"Pré-Maternal e Maternal I · 1 a 2 anos","corpo":"Asteroide das Luzes","sub":"Luzes, sombras e texturas do céu: sentindo o brilho da Lua, a maciez das nuvens e o calor do Sol."},{"id":"m2","curto":"Maternal II","ano":"Maternal II · 3 anos","corpo":"Asteroide-Jardim","sub":"O pequeno jardim do nosso planeta: cuidando da rosa, da água e dos amigos da Terra."},{"id":"j1","curto":"Jardim I","ano":"Jardim I · 4 anos","corpo":"Asteroide de Lançamento","sub":"Brincando de astronauta: contagem regressiva, caminhada leve na Lua e foguetes de sucata."},{"id":"j2","curto":"Jardim II","ano":"Jardim II · 5 anos","corpo":"Asteroide das Fases","sub":"O céu de dia e o céu de noite: desenhando as fases da Lua e inventando planetas."}]},{"id":"f1","nome":"Ensino Fundamental I","cor":"#5fe1ff","x":-30,"titulo":"De Planeta em Planeta: Uma Viagem Literária e Científica pelo Sistema Solar","itens":[{"id":"terra","curto":"1º ano","ano":"1º ano","corpo":"Terra","sub":"Nossa casa no espaço: o dia, a noite, a água e o cuidado com o planeta vivo."},{"id":"venus","curto":"2º ano","ano":"2º ano","corpo":"Vênus","sub":"A \"Estrela D'Alva\": luz solar, sombras, temperatura e os vizinhos da Terra."},{"id":"marte","curto":"3º ano","ano":"3º ano","corpo":"Marte","sub":"O Planeta Vermelho: solo, rochas, paisagens e a busca por água e vida."},{"id":"saturno","curto":"4º ano","ano":"4º ano","corpo":"Saturno","sub":"Os gigantes gasosos, os anéis de gelo e rocha e os pontos cardeais da observação celeste."},{"id":"jupiter","curto":"5º ano","ano":"5º ano","corpo":"Júpiter","sub":"O gigante do Sistema Solar, constelações, instrumentos ópticos e a corrida pela astronomia."}]},{"id":"f2","nome":"Ensino Fundamental II","cor":"#b49bff","x":30,"titulo":"Da Ficção Científica à Engenharia Cósmica: Desvendando os Mundos e as Tecnologias do Espaço","itens":[{"id":"urano","curto":"6º ano","ano":"6º ano","corpo":"Urano","sub":"O Sistema Solar, corpos celestes, inclinação dos eixos planetários e o papel da ciência."},{"id":"mercurio","curto":"7º ano","ano":"7º ano","corpo":"Mercúrio e Lua","sub":"A conquista tecnológica do espaço: vácuo, ausência de atmosfera, crateras e trajes de sobrevivência."},{"id":"netuno","curto":"8º ano","ano":"8º ano","corpo":"Netuno","sub":"Balística, gravitação, cálculo matemático e a geografia dos lançamentos espaciais."},{"id":"exo","curto":"9º ano","ano":"9º ano","corpo":"Exoplanetas e Cinturão de Kuiper","sub":"Satélites, ondas eletromagnéticas, fronteiras do Sistema Solar e mundos além do Sol."}]},{"id":"em","nome":"Ensino Médio · 1ª e 2ª séries","cor":"#ffb53d","x":95,"titulo":"A Travessia da Imensidão: 70 Anos de Ciência, Geopolítica e Humanidade entre a Lua e o Sol","itens":[{"id":"m11","curto":"M11","ano":"M11 · 1ª série · Matemática","corpo":"Lua","sub":"A Geometria da Travessia Lunar: do sonho balístico ao cálculo das órbitas de transferência (1957–2027)."},{"id":"m12","curto":"M12","ano":"M12 · 1ª série · Física","corpo":"Polo Sul Lunar","sub":"Gravidade, Vácuo e Propulsão: a engenharia de pisar na Lua e a nova corrida pelo polo sul lunar."},{"id":"m21","curto":"M21","ano":"M21 · 2ª série · Matemática","corpo":"Sol","sub":"O Problema dos Três Corpos e a Imensidão Estelar: modelagem orbital, clima espacial e a era das constelações de satélites."},{"id":"m22","curto":"M22","ano":"M22 · 2ª série · Biologia","corpo":"Luz e Radiação do Sol","sub":"Sob a Luz e a Radiação do Sol: astrobiologia, ciclos circadianos e os limites da vida humana no espaço."}]}];
const CATS=[
 {t:'Algo que brilha no céu',c:'sol lua estrela estrelas aviao raio relampago',m:'cometa venus satelite meteoro estrela cadente planeta jupiter marte arco-iris arco iris constelacao via lactea eclipse vaga-lume vagalume'},
 {t:'Sucata para construir um foguete',c:'garrafa garrafa pet pet papelao caixa caixa de papelao rolo de papel lata latinha',m:'tampinha tampa canudo fita fita adesiva cola jornal isopor copo copo descartavel cd pote tubo palito arame barbante'},
 {t:'Algo que se encontra num quintal',c:'arvore cachorro grama flor planta terra varal',m:'mangueira balde horta pedra formiga minhoca vaso regador bicicleta bola gato galinha passaro folha muro portao'},
 {t:'Uma palavra ligada à Lua',c:'cratera fase lua cheia minguante crescente lua nova nova astronauta noite',m:'apollo mare eclipse gravidade poeira satelite luar lobisomem pegada armstrong foguete orbita'},
 {t:'Um instrumento para observar ou medir',c:'luneta telescopio regua binoculo lupa',m:'bussola microscopio termometro relogio trena balanca camera gnomon sextante periscopio fita metrica cronometro'},
 {t:'Algo que um astronauta leva na missão',c:'capacete traje roupa oxigenio comida agua',m:'luva bota radio camera bandeira foto computador lanterna remedio escova de dente livro'},
 {t:'Um nome ligado à história do espaço',c:'neil armstrong armstrong galileu galileu galilei einstein gagarin yuri gagarin marcos pontes',m:'newton isaac newton copernico hubble carl sagan sagan stephen hawking hawking buzz aldrin aldrin kepler valentina tereshkova tereshkova laika santos dumont nasa'}
];

const TOTAL_ROUNDS=7,ROUND_SEC=25,MAXP=190;
const nrm=w=>String(w||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 -]/g,'').replace(/\s+/g,' ').trim();
const base=w=>{const n=nrm(w);return n.length>3?n.replace(/(oes|aes|es|s)$/,m=>m==='oes'?'ao':m==='aes'?'ao':m==='es'&&/[rz]es$/.test(n)?'':m==='es'?'e':''):n};
CATS.forEach(c=>{const sp=x=>{const out=new Set(),tok=x.split(' ');for(let i=0;i<tok.length;i++){out.add(base(tok[i]));if(tok[i+1])out.add(base(tok[i]+' '+tok[i+1]));if(tok[i+2])out.add(base(tok[i]+' '+tok[i+1]+' '+tok[i+2]))}return out};c.C=sp(c.c);c.M=sp(c.m);c.ALL=[...c.c.split(' '),...c.m.split(' ')]});
// teto de pontos pela lista: comum 10, conhecida 40, fora das listas 80
function listCap(cat,w){const b=base(w);if(!b)return 0;if(cat.C.has(b))return 10;if(cat.M.has(b))return 40;return 80}
// pontos pela raridade dentro da sala (estilo Decola/Krillion)
function shareScore(count,total){if(total<=0)return 0;if(count<=1)return 80;const f=count/total;return f<.05?60:f<.15?40:f<.3?20:10}
const LABEL=p=>p>=80?'Raríssima!':p>=60?'Rara':p>=40?'Boa':p>=20?'Conhecida':p>0?'Comum':'Sem pontos';
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[...Array(n+1).keys()];for(let i=1;i<=m;i++){let p=d[0];d[0]=i;for(let j=1;j<=n;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[n]}
// "Você quis dizer…?"
function suggest(cat,w){const n=nrm(w);if(n.length<4)return null;const pool=[...new Set([...cat.c.split(' '),...cat.m.split(' ')].concat(multi(cat.c),multi(cat.m)))];let best=null,bd=9;
 for(const p of pool){if(p.length<4)continue;if(p===n)return null;const d=lev(n,p);if(d<bd&&d<=(p.length>6?2:1)){bd=d;best=p}}return best}
function multi(x){const t=x.split(' '),o=[];for(let i=0;i<t.length-1;i++)o.push(t[i]+' '+t[i+1]);return o}
const BG='#070b1c',W='#f3f5ff',Y='#ffc14d',D='stroke-linecap="round" stroke-linejoin="round"';
const ILL={
pm:`<circle cx="150" cy="52" r="24" fill="${Y}"/><g stroke="${Y}" stroke-width="6" ${D}>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${150+34*Math.cos(a*Math.PI/180)}" y1="${52+34*Math.sin(a*Math.PI/180)}" x2="${150+44*Math.cos(a*Math.PI/180)}" y2="${52+44*Math.sin(a*Math.PI/180)}"/>`).join('')}</g>
 <g fill="${W}"><circle cx="58" cy="70" r="20"/><circle cx="82" cy="60" r="26"/><circle cx="108" cy="72" r="18"/><rect x="40" y="70" width="86" height="20" rx="10"/></g>
 <polygon points="80,128 192,104 192,182 86,152" fill="${Y}" opacity=".3"/><rect x="22" y="128" width="60" height="26" rx="8" fill="#ff9ec4" transform="rotate(-10 52 141)"/><rect x="74" y="124" width="12" height="32" rx="3" fill="#ffd0e3" transform="rotate(-10 80 140)"/><circle cx="140" cy="146" r="11" fill="#b49bff"/><circle cx="168" cy="132" r="7" fill="#5fe1ff"/>`,
m2:`<path d="M100 175 V95" stroke="#3f9b4a" stroke-width="8" ${D}/><path d="M100 140 q-30 -5 -38 -25 q28 0 38 20" fill="#4fae55"/><path d="M100 125 q28 -8 36 -28 q-28 2 -36 22" fill="#4fae55"/>
 <g fill="#ff5f86"><circle cx="100" cy="78" r="22"/><circle cx="84" cy="86" r="14"/><circle cx="116" cy="86" r="14"/></g><path d="M92 76 q8 -12 16 0 q-8 10 -16 0" fill="#d93a62"/>
 <path d="M18 120 h46 l8 30 h-62 z" fill="#5fa8ff"/><path d="M64 128 l28 -22" stroke="#5fa8ff" stroke-width="7" ${D}/><path d="M24 120 q8 -22 30 -4" stroke="#5fa8ff" stroke-width="6" fill="none"/>
 <g fill="#9fe6ff"><circle cx="98" cy="112" r="3"/><circle cx="92" cy="122" r="3"/></g><rect x="20" y="175" width="160" height="8" rx="4" fill="#8a6a4c"/>`,
j1:`<path d="M60 170 l12 -26 h56 l12 26 z" fill="#ff7a3c"/><path d="M78 176 q22 -10 44 0 q-8 18 -22 24 q-14 -6 -22 -24" fill="${Y}"/>
 <rect x="72" y="70" width="56" height="84" rx="4" fill="#c8955a"/><path d="M72 70 l28 -44 l28 44 z" fill="#ff4a3c"/><circle cx="100" cy="100" r="12" fill="#5fe1ff" stroke="#8a6a4c" stroke-width="4"/>
 <path d="M72 120 h56 M72 140 h56" stroke="#a87a48" stroke-width="3"/><text x="150" y="70" fill="${W}" font-family="Fredoka" font-size="34" font-weight="700">3</text><text x="160" y="110" fill="${W}" font-family="Fredoka" font-size="28" font-weight="700" opacity=".75">2</text><text x="168" y="145" fill="${W}" font-family="Fredoka" font-size="22" font-weight="700" opacity=".5">1</text>`,
j2:`${[[30,0],[78,.55],[126,1],[174,2]].map(([x,p])=>p===0?`<circle cx="${x}" cy="90" r="20" fill="#2a3150" stroke="#8a93b8" stroke-width="2"/>`:p===2?`<circle cx="${x}" cy="90" r="20" fill="#e9ecf6"/>`:p===1?`<path d="M${x} 70 a20 20 0 0 1 0 40 z" fill="#e9ecf6"/><circle cx="${x}" cy="90" r="20" fill="none" stroke="#8a93b8" stroke-width="2"/>`:`<circle cx="${x}" cy="90" r="20" fill="#e9ecf6"/><circle cx="${x-9}" cy="90" r="19" fill="${BG}"/>`).join('')}
 <path d="M20 150 q80 -20 160 0" stroke="#ff9ec4" stroke-width="5" fill="none" stroke-dasharray="2 12" ${D}/><path d="M40 168 l22 -8 l-6 22 z" fill="#ff9ec4"/><rect x="66" y="160" width="70" height="14" rx="7" fill="#ff9ec4" opacity=".6"/>`,
terra:`<circle cx="100" cy="100" r="64" fill="#1d5fb4"/><path d="M60 70 q20 -14 34 4 q-6 22 -26 20 q-14 -6 -8 -24 M108 120 q20 -8 30 10 q-10 22 -30 14 z" fill="#4fae55"/><path d="M100 36 a64 64 0 0 1 0 128 z" fill="#0b1a40" opacity=".78"/>
 <circle cx="26" cy="40" r="16" fill="${Y}"/><g fill="${W}"><circle cx="176" cy="40" r="3"/><circle cx="160" cy="170" r="2.5"/><circle cx="186" cy="110" r="2"/></g><path d="M40 160 q10 -18 20 0 a10 10 0 0 1 -20 0" fill="#5fa8ff"/>`,
venus:`<circle cx="40" cy="44" r="22" fill="${Y}"/><path d="M118 80 V160" stroke="${W}" stroke-width="7" ${D}/><path d="M118 160 L186 176 L184 166 z" fill="#4a5480"/><rect x="10" y="160" width="180" height="6" rx="3" fill="#c49a5a"/>
 <path d="M50 60 L118 80" stroke="${Y}" stroke-width="2" stroke-dasharray="4 6"/><path d="M168 30 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="#ffe9b0"/><rect x="20" y="108" width="54" height="36" rx="4" fill="#ffd27a" transform="rotate(-8 47 126)"/><path d="M26 116 h30 M26 124 h40" stroke="#94632a" stroke-width="3" transform="rotate(-8 47 126)"/>`,
marte:`<circle cx="160" cy="40" r="20" fill="#ffb48c" opacity=".7"/><path d="M0 150 q50 -40 100 -10 q50 -30 100 6 V200 H0 z" fill="#c9532d"/><path d="M0 170 q60 -18 120 0 q40 10 80 -4 V200 H0z" fill="#8a2e15"/>
 <rect x="62" y="104" width="72" height="30" rx="6" fill="#e8e8ee"/><rect x="74" y="96" width="44" height="10" rx="3" fill="#5fe1ff"/><path d="M120 104 V74" stroke="#e8e8ee" stroke-width="5"/><rect x="110" y="62" width="22" height="14" rx="3" fill="#e8e8ee"/><circle cx="126" cy="69" r="3" fill="#1d2440"/>
 <g fill="#2a3150" stroke="#9aa3c8" stroke-width="3"><circle cx="72" cy="140" r="10"/><circle cx="98" cy="140" r="10"/><circle cx="124" cy="140" r="10"/></g>`,
saturno:`<ellipse cx="130" cy="64" rx="56" ry="15" fill="none" stroke="#e6d2a0" stroke-width="7" transform="rotate(-14 130 64)"/><circle cx="130" cy="64" r="28" fill="#f0cf86"/><path d="M104 56 h52 M104 70 h52" stroke="#cda663" stroke-width="5"/><path d="M80 66 a56 15 -14 0 0 100 -30" fill="none" stroke="#e6d2a0" stroke-width="7"/>
 <circle cx="62" cy="152" r="34" fill="none" stroke="#5fe1ff" stroke-width="3"/><path d="M62 112 l8 40 l-8 40 l-8 -40 z" fill="#5fe1ff"/><path d="M22 152 l40 -8 l40 8 l-40 8 z" fill="#5fe1ff" opacity=".55"/><text x="56" y="106" fill="${W}" font-family="Fredoka" font-weight="700" font-size="16">N</text>`,
jupiter:`<circle cx="150" cy="56" r="34" fill="#e8d1ad"/><path d="M118 44 h64 M116 60 h68 M120 74 h60" stroke="#c17f4d" stroke-width="6"/><ellipse cx="160" cy="68" rx="8" ry="5" fill="#c0442b"/>
 <rect x="40" y="96" width="92" height="22" rx="6" fill="#5fe1ff" transform="rotate(-28 86 107)"/><rect x="118" y="70" width="16" height="30" rx="3" fill="#2a3150" transform="rotate(-28 126 85)"/><path d="M78 122 L56 186 M78 122 L100 186 M78 122 V186" stroke="${W}" stroke-width="5" ${D}/>
 <g fill="${W}"><circle cx="30" cy="30" r="2.5"/><circle cx="70" cy="44" r="2"/><circle cx="96" cy="22" r="3"/></g>`,
urano:`<circle cx="100" cy="80" r="40" fill="#a7e3e6"/><path d="M60 72 q40 10 80 0 M62 92 q38 8 76 -2" stroke="#8fcbd2" stroke-width="5" fill="none"/><ellipse cx="100" cy="80" rx="12" ry="58" fill="none" stroke="#bfe9ff" stroke-width="4" transform="rotate(8 100 80)"/>
 <path d="M28 76 L172 86" stroke="${W}" stroke-width="3" stroke-dasharray="8 6"/><circle cx="62" cy="160" r="16" fill="none" stroke="${Y}" stroke-width="8"/><path d="M78 160 H150 M136 160 v16 M120 160 v12" stroke="${Y}" stroke-width="8" ${D}/>`,
mercurio:`<path d="M0 168 q100 -26 200 0 V200 H0z" fill="#9a8b7c"/><g fill="#6e6357"><ellipse cx="50" cy="178" rx="16" ry="5"/><ellipse cx="150" cy="182" rx="22" ry="6"/></g>
 <circle cx="100" cy="86" r="56" fill="${W}"/><rect x="62" y="62" width="76" height="50" rx="24" fill="#1d2b5a"/><path d="M74 76 q14 -10 30 -4" stroke="#7fb8ff" stroke-width="5" fill="none" ${D}/><rect x="64" y="134" width="72" height="16" rx="6" fill="#b49bff"/>
 <circle cx="168" cy="40" r="14" fill="#c4c4cc"/>`,
netuno:`<circle cx="164" cy="40" r="22" fill="#e9ecf6"/><circle cx="158" cy="34" r="5" fill="#b9b9c2"/><path d="M60 128 Q110 20 150 50" stroke="${W}" stroke-width="3" fill="none" stroke-dasharray="6 7"/>
 <rect x="22" y="118" width="86" height="26" rx="10" fill="#4a5480" transform="rotate(-38 65 131)"/><circle cx="48" cy="158" r="20" fill="#2f57c9" stroke="#9aa3c8" stroke-width="5"/><rect x="10" y="176" width="180" height="6" rx="3" fill="#4a5480"/>
 <path d="M150 182 q8 -14 0 -30 q-8 16 0 30" fill="#ff6f59"/><rect x="144" y="118" width="12" height="36" rx="4" fill="${W}"/><path d="M144 118 l6 -14 l6 14z" fill="#ff6f59"/>`,
exo:`<rect x="76" y="40" width="34" height="34" rx="4" fill="#d8b04a"/><rect x="20" y="48" width="50" height="18" fill="#3c6ae0" stroke="#9fc0ff" stroke-width="2"/><rect x="116" y="48" width="50" height="18" fill="#3c6ae0" stroke="#9fc0ff" stroke-width="2"/><path d="M93 40 V24" stroke="${W}" stroke-width="3"/><circle cx="93" cy="22" r="5" fill="${W}"/>
 <path d="M14 140 H70 q6 0 10 14 q8 20 30 0 q4 -14 10 -14 H186" stroke="#5ad1b0" stroke-width="5" fill="none" ${D}/><path d="M14 176 H186 M14 104 V176" stroke="#4a5480" stroke-width="3"/><circle cx="95" cy="118" r="8" fill="#7b5fd6"/>`,
m11:`<circle cx="44" cy="120" r="22" fill="#1d5fb4"/><path d="M34 112 q10 -8 18 2 q-4 12 -14 8z" fill="#4fae55"/><circle cx="160" cy="70" r="26" fill="#e9ecf6"/><circle cx="152" cy="62" r="5" fill="#b9b9c2"/>
 <ellipse cx="100" cy="98" rx="82" ry="38" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="7 7" transform="rotate(-18 100 98)"/>
 <text x="22" y="186" fill="${W}" font-family="Nunito" font-weight="800" font-size="19">Δv = vₑ · ln(m₀/m₁)</text>`,
m12:`<path d="M0 170 q100 -30 200 0 V200 H0z" fill="#bdbdc5"/><path d="M150 158 V128" stroke="${W}" stroke-width="3"/><path d="M150 128 h18 v12 h-18z" fill="#2f9e5a"/>
 <rect x="78" y="22" width="30" height="40" rx="4" fill="${W}"/><path d="M78 22 l15 -18 l15 18z" fill="#ff6f59"/><rect x="78" y="70" width="30" height="34" rx="3" fill="#dfe3f2"/><rect x="74" y="112" width="38" height="30" rx="3" fill="#c9cde0"/>
 <path d="M82 150 q11 26 22 0" fill="${Y}"/><path d="M68 66 h8 M110 66 h8 M66 108 h8 M112 108 h8" stroke="#ff6f59" stroke-width="4" ${D}/>`,
m21:`<circle cx="100" cy="100" r="14" fill="${Y}"/><circle cx="52" cy="64" r="10" fill="#ff6f59"/><circle cx="148" cy="148" r="8" fill="#5fe1ff"/>
 <path d="M100 100 C40 20 20 120 80 120 S170 40 150 140 S40 180 52 64" stroke="#ffd27a" stroke-width="2.5" fill="none" opacity=".8"/><ellipse cx="100" cy="100" rx="86" ry="40" fill="none" stroke="#b49bff" stroke-width="2" stroke-dasharray="4 6"/>
 ${[20,60,140,180].map(x=>`<rect x="${x-4}" y="${100+(x<100?-30:28)}" width="8" height="5" fill="${W}"/>`).join('')}`,
m22:`<circle cx="100" cy="44" r="26" fill="${Y}"/><g stroke="${Y}" stroke-width="5" ${D}>${[200,240,270,300,340].map(a=>`<line x1="${100+34*Math.cos(a*Math.PI/180)}" y1="${44-34*Math.sin(a*Math.PI/180)}" x2="${100+46*Math.cos(a*Math.PI/180)}" y2="${44-46*Math.sin(a*Math.PI/180)}"/>`).join('')}</g>
 <path d="M70 90 C130 110 70 130 130 150 S70 170 130 190" stroke="#ff9ec4" stroke-width="6" fill="none" ${D}/><path d="M130 90 C70 110 130 130 70 150 S130 170 70 190" stroke="#5fe1ff" stroke-width="6" fill="none" ${D}/>
 <path d="M84 100 h32 M84 140 h32 M84 180 h32 M92 120 h16 M92 160 h16" stroke="#e8ecff" stroke-width="3" opacity=".7"/>`
};
const ill=id=>`<svg viewBox="0 0 200 200" role="img" aria-label="Ilustração" xmlns="http://www.w3.org/2000/svg">${ILL[id]||''}</svg>`;

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ITEMS=[];S.forEach((s,si)=>s.itens.forEach((it,ii)=>{it.si=si;it.ii=ii;it.seg=s;ITEMS.push(it)}));
const shortSeg=s=>s.nome.replace(' · 1ª e 2ª séries','');

/* ---------- Conexão: Supabase (oficial) ou modo ensaio (mesmo navegador) ---------- */
const CFG=window.G9_CONFIG||{};
const ONLINE=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase);
function makeNet(code){
 if(ONLINE){const sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{realtime:{params:{eventsPerSecond:20}}});
  return {online:true,
   async setState(st){const {error}=await sb.from('g9_games').upsert({id:code,state:st,updated_at:new Date().toISOString()});if(error)throw error},
   async getState(){const {data}=await sb.from('g9_games').select('state').eq('id',code).maybeSingle();return data?data.state:null},
   onState(cb){sb.channel('st-'+code).on('postgres_changes',{event:'*',schema:'public',table:'g9_games',filter:'id=eq.'+code},p=>{if(p.new&&p.new.state)cb(p.new.state)}).subscribe();
    setInterval(async()=>{try{const s=await this.getState();if(s)cb(s)}catch(e){}},4000)},
   async join(p){const {error}=await sb.from('g9_players').upsert({id:p.id,game:code,name:p.name,seg:p.seg});if(error)throw error},
   async answer(a){const {error}=await sb.from('g9_answers').upsert({game:code,round:a.round,player:a.player,seg:a.seg,word:a.word},{onConflict:'game,round,player'});if(error)throw error},
   async players(){const {data}=await sb.from('g9_players').select('id,name,seg').eq('game',code);return data||[]},
   async answers(round){const {data}=await sb.from('g9_answers').select('player,seg,word').eq('game',code).eq('round',round);return data||[]},
   onPlayer(cb){sb.channel('pl-'+code).on('postgres_changes',{event:'INSERT',schema:'public',table:'g9_players',filter:'game=eq.'+code},p=>cb(p.new)).subscribe()},
   onAnswer(cb){sb.channel('an-'+code).on('postgres_changes',{event:'*',schema:'public',table:'g9_answers',filter:'game=eq.'+code},p=>{if(p.new)cb(p.new)}).subscribe()}};
 }
 // modo ensaio: telão e celulares em abas do mesmo navegador
 const bc=('BroadcastChannel' in window)?new BroadcastChannel('g9-'+code):{postMessage(){},addEventListener(){}};
 const K='g9ens-'+code,get=k=>{try{return JSON.parse(localStorage.getItem(K+k)||'null')}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}};
 return {online:false,
  async setState(st){put('st',st);bc.postMessage({t:'st',st})},
  async getState(){return get('st')},
  onState(cb){bc.addEventListener('message',e=>{if(e.data.t==='st')cb(e.data.st)});setInterval(()=>{const s=get('st');if(s)cb(s)},2000)},
  async join(p){const l=get('pl')||[];if(!l.find(x=>x.id===p.id))l.push(p);put('pl',l);bc.postMessage({t:'pl',p})},
  async answer(a){const l=get('an'+a.round)||[];const i=l.findIndex(x=>x.player===a.player);if(i>-1)l[i]=a;else l.push(a);put('an'+a.round,l);bc.postMessage({t:'an',a})},
  async players(){return get('pl')||[]},
  async answers(r){return get('an'+r)||[]},
  onPlayer(cb){bc.addEventListener('message',e=>{if(e.data.t==='pl')cb(e.data.p)})},
  onAnswer(cb){bc.addEventListener('message',e=>{if(e.data.t==='an')cb(e.data.a)})},
  local:{get,put}};
}

/* classificação final com desempate (sempre há uma campeã):
 1) pontuação total 2) rodadas vencidas 3) palavras exclusivas 4) participação 5) melhor rodada 6) última rodada 7) sorteio */
const CRIT=['pontuação total','mais rodadas vencidas','mais palavras exclusivas','maior participação','melhor rodada','última rodada','sorteio'];
function rankSegs(score,hist,tb){hist=hist||[];tb=tb||{};const K=[0,1,2,3];
 const wins=K.map(k=>hist.filter(h=>{const m=Math.max(...h);return m>0&&h[k]===m}).length),best=K.map(k=>Math.max(0,...hist.map(h=>h[k]))),last=K.map(k=>hist.length?hist[hist.length-1][k]:0);
 const uni=tb.uni||[0,0,0,0],part=tb.part||[0,0,0,0],draw=tb.draw||[.4,.3,.2,.1];
 const key=k=>[score[k],wins[k],uni[k],part[k],best[k],last[k],draw[k]];
 const cmp=(a,b)=>{const x=key(a),y=key(b);for(let i=0;i<7;i++)if(x[i]!==y[i])return y[i]-x[i];return 0};
 const order=[...K].sort(cmp),place=[];order.forEach((k,i)=>{place[k]=i+1});
 let why=null;const a=key(order[0]),b=key(order[1]);if(a[0]===b[0]){const i=a.findIndex((v,j)=>v!==b[j]);why=CRIT[i<0?6:i]}
 return {order,place,wins,best,last,uni,part,why,champs:[order[0]]}}

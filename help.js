/* Interactieve leerhulp — © 2026 Jan Brink */
(()=>{
  'use strict';
  const style=document.createElement('style');
  style.textContent=`
    .coach{background:#f1f8ff;border:3px solid #9dbce9;border-radius:18px;padding:16px;margin:14px 0;text-align:left}
    .coach h3{margin:.1rem 0 .4rem}.coach-stage{background:#fff;border-radius:14px;padding:14px;margin:12px 0;text-align:center}
    .coach-track{display:flex;gap:4px;overflow-x:auto;padding:18px 4px 8px;justify-content:center}
    .coach-dot{min-width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#e4edff;color:#253991;font-weight:800;border:2px solid #9eb4df}
    .coach-dot.done{background:#bff0db;border-color:#168366;color:#075b45}.coach-dot.here{background:#ffcf4a;border-color:#c28b00;color:#413000;transform:translateY(-8px)}
    .coach-groups{display:flex;flex-wrap:wrap;gap:9px;justify-content:center}.coach-group{min-width:88px;border:3px dashed #91a9d8;border-radius:14px;padding:9px;background:#fff}.coach-group.active{border-color:#10a27a;background:#e9fff7}
    .coach-items{font-size:1.55rem;letter-spacing:3px;line-height:1.5}.coach-equation{font-size:1.5rem;font-weight:850;color:#293d9a}.coach-question{font-weight:750}
    .coach-controls{display:flex;gap:9px;flex-wrap:wrap;justify-content:center}.coach-controls button{min-width:130px}.coach-reflect{background:#eafaf4;border-radius:12px;padding:12px;margin-top:12px}
    @media(max-width:520px){.coach-track{justify-content:flex-start}.coach-dot{min-width:38px;height:38px}.coach-group{min-width:72px}}
  `;
  document.head.append(style);

  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const helpRoot=()=>document.querySelector('#help');
  const questionText=()=>document.querySelector('h2.big')?.textContent.trim()||'';
  const button=(id,label,kind='')=>`<button type="button" id="${id}" class="${kind}">${label}</button>`;
  function finish(root,answer,why){
    root.querySelector('.coach-result').innerHTML=`<div class="coach-reflect"><p class="coach-equation">Dus het antwoord is ${esc(answer)}.</p><p>${esc(why)}</p><p class="coach-question">Kun je uitleggen waarom?</p><div class="coach-controls">${button('coachUnderstood','👍 Ik snap het','good')}${button('coachAgain','🔁 Nog een keer','secondary')}</div></div>`;
    root.querySelector('#coachUnderstood').onclick=()=>{root.querySelector('.coach-reflect').innerHTML='<p><b>Mooi!</b> Probeer de som nu zelf in te vullen.</p>'};
  }
  function numberCoach(root,a,b,op,answer,context=''){
    let step=0,total=Math.abs(b),dir=op==='+'?1:-1,current=a;
    root.innerHTML=`<div class="coach"><h3>🧭 Los het zelf stap voor stap op</h3><p>${context||`Start bij <b>${a}</b>. Maak daarna <b>${total}</b> sprong${total===1?'':'en'} ${dir>0?'vooruit':'terug'}.`}</p><div class="coach-stage"><div class="coach-equation" id="coachEq">${a} ${op} ${b}</div><div class="coach-track" id="coachTrack"></div><p id="coachSay">Je staat op ${a}. Nog ${total} sprongen.</p></div><div class="coach-controls">${button('coachBack','Vorige stap','secondary')}${button('coachNext',dir>0?'Stap vooruit':'Stap terug')}</div><div class="coach-result"></div></div>`;
    const draw=()=>{current=a+dir*step;const lo=Math.max(0,Math.min(a,answer)-1),hi=Math.max(a,answer)+1,vals=[];if(hi-lo<=22){for(let n=lo;n<=hi;n++)vals.push(n)}else{vals.push(a);for(let i=1;i<=step;i++)vals.push(a+dir*i);if(step<total)vals.push('…');vals.push(answer)}root.querySelector('#coachTrack').innerHTML=vals.map(n=>`<span class="coach-dot ${n===current?'here':typeof n==='number'&&((dir>0&&n>=a&&n<current)||(dir<0&&n<=a&&n>current))?'done':''}">${n}</span>`).join('');root.querySelector('#coachSay').textContent=step===total?`Je bent aangekomen op ${current}.`:`Je staat op ${current}. Nog ${total-step} sprong${total-step===1?'':'en'}.`;root.querySelector('#coachBack').disabled=step===0;root.querySelector('#coachNext').disabled=step===total;if(step===total)finish(root,answer,`${a} ${op} ${b} = ${answer}`)};
    root.querySelector('#coachNext').onclick=()=>{if(step<total){step++;draw()}};root.querySelector('#coachBack').onclick=()=>{if(step>0){step--;root.querySelector('.coach-result').innerHTML='';draw()}};draw();
  }
  function groupsCoach(root,groups,per,answer){
    let shown=0;root.innerHTML=`<div class="coach"><h3>🔴 Bouw de keersom met groepjes</h3><p>Maak <b>${groups} gelijke groepjes</b> met telkens <b>${per}</b> stippen. Tel na ieder groepje verder.</p><div class="coach-stage"><div class="coach-groups" id="coachGroups"></div><p class="coach-equation" id="coachCount">0 stippen</p></div><div class="coach-controls">${button('coachLess','Groepje weg','secondary')}${button('coachMore','Groepje erbij')}</div><div class="coach-result"></div></div>`;
    const draw=()=>{root.querySelector('#coachGroups').innerHTML=Array.from({length:groups},(_,i)=>`<div class="coach-group ${i<shown?'active':''}"><b>Groep ${i+1}</b><div class="coach-items">${i<shown?'● '.repeat(per):'○ '.repeat(per)}</div></div>`).join('');root.querySelector('#coachCount').textContent=`${shown} × ${per} = ${shown*per}`;root.querySelector('#coachLess').disabled=shown===0;root.querySelector('#coachMore').disabled=shown===groups;if(shown===groups)finish(root,answer,`${groups} groepjes van ${per} zijn samen ${answer}.`)};
    root.querySelector('#coachMore').onclick=()=>{shown++;draw()};root.querySelector('#coachLess').onclick=()=>{shown--;root.querySelector('.coach-result').innerHTML='';draw()};draw();
  }
  function divideCoach(root,total,groups,answer,label='verdeel'){
    let placed=0;root.innerHTML=`<div class="coach"><h3>🧺 Verdeel eerlijk</h3><p>${label==='breuk'?`Verdeel ${total} stippen over ${groups} gelijke vakken. Eén vak is 1/${groups}.`:`Verdeel ${total} stippen één voor één over ${groups} vakken.`}</p><div class="coach-stage"><div class="coach-groups" id="coachGroups"></div><p id="coachSay">Nog ${total} te verdelen.</p></div><div class="coach-controls">${button('coachUndo','Eén terug','secondary')}${button('coachPlace','Verdeel één')}</div><div class="coach-result"></div></div>`;
    const draw=()=>{const buckets=Array.from({length:groups},()=>0);for(let i=0;i<placed;i++)buckets[i%groups]++;root.querySelector('#coachGroups').innerHTML=buckets.map((n,i)=>`<div class="coach-group ${placed===total?'active':''}"><b>Vak ${i+1}</b><div class="coach-items">${'● '.repeat(n)||'–'}</div><small>${n}</small></div>`).join('');root.querySelector('#coachSay').textContent=placed===total?`Elk vak heeft ${answer}.`:`Nog ${total-placed} te verdelen.`;root.querySelector('#coachUndo').disabled=placed===0;root.querySelector('#coachPlace').disabled=placed===total;if(placed===total)finish(root,answer,label==='breuk'?`Eén van de ${groups} gelijke vakken bevat ${answer}.`:`${total} eerlijk verdeeld over ${groups} vakken geeft ${answer} per vak.`)};
    root.querySelector('#coachPlace').onclick=()=>{placed++;draw()};root.querySelector('#coachUndo').onclick=()=>{placed--;root.querySelector('.coach-result').innerHTML='';draw()};draw();
  }
  function genericCoach(root,text){
    const steps=['Wat weet ik al?','Welke bewerking past erbij?','Kan ik mijn antwoord controleren?'];let i=0;root.innerHTML=`<div class="coach"><h3>🧠 Denkplan</h3><p>Beantwoord de vragen hardop. Tik daarna op de volgende stap.</p><div class="coach-stage"><p class="coach-question" id="coachPrompt">${steps[0]}</p><p id="coachTip">Noem de getallen en wat er gevraagd wordt.</p></div><div class="coach-controls">${button('coachThink','Volgende denkstap')}</div><div class="coach-result"></div></div>`;root.querySelector('#coachThink').onclick=()=>{i++;if(i===1){root.querySelector('#coachPrompt').textContent=steps[i];root.querySelector('#coachTip').textContent=/groter|meeste/i.test(text)?'Vergelijk de getallen.':/klok|laat/i.test(text)?'Kijk eerst naar de korte wijzer.':'Let op woorden zoals erbij, eraf, samen of verdelen.'}else if(i===2){root.querySelector('#coachPrompt').textContent=steps[i];root.querySelector('#coachTip').textContent='Reken terug of gebruik een andere voorstelling.'}else{root.querySelector('#coachThink').disabled=true;root.querySelector('.coach-result').innerHTML='<div class="coach-reflect"><b>Nu jij:</b> vul je antwoord in en controleer of jouw denkplan klopt.</div>'}};
  }
  function openCoach(){
    const root=helpRoot();if(!root)return;const text=questionText();let m;
    if((m=text.match(/^(\d+) \+ (\d+)/)))return numberCoach(root,+m[1],+m[2],'+',+m[1]+ +m[2]);
    if((m=text.match(/^(\d+) − (\d+)/)))return numberCoach(root,+m[1],+m[2],'-',+m[1]- +m[2]);
    if((m=text.match(/^(\d+) × (\d+)/)))return groupsCoach(root,+m[2],+m[1],+m[1]* +m[2]);
    if((m=text.match(/^(\d+) : (\d+)/)))return divideCoach(root,+m[1],+m[2],+m[1]/ +m[2]);
    if((m=text.match(/^(\d+) = (\d+) \+ \?/)))return numberCoach(root,+m[2],+m[1]- +m[2],'+',+m[1],`Start bij ${m[2]}. Hoeveel stappen zijn nodig om ${m[1]} te bereiken?`);
    if((m=text.match(/Wat is 1\/(\d+) van (\d+)/i)))return divideCoach(root,+m[2],+m[1],+m[2]/ +m[1],'breuk');
    if((m=text.match(/Je hebt €(\d+) en betaalt €(\d+)/)))return numberCoach(root,+m[1],+m[2],'-',+m[1]- +m[2],'Leg het betaalde bedrag stap voor stap weg.');
    if((m=text.match(/Welk getal komt na (\d+)/)))return numberCoach(root,+m[1],1,'+',+m[1]+1);
    genericCoach(root,text);
  }
  document.addEventListener('rekenhulp',openCoach);
})();

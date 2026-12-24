// Visual comparison of published design studies.
(() => {
  const section = document.querySelector('#creative');
  const pairs = [
    {label:'카드뉴스', title:'같은 카피, 다른 첫인상', text:'같은 문구를 두고 배경 사진과 구도를 바꿨습니다. 표지와 본문을 넘기며 어느 쪽에서 제목이 먼저 읽히는지 비교해 보세요.',
     ids:['social','mz'], names:['A안','B안'], pages:[1,3,5,7], labels:['표지','과자 패키지','팬의 조합','지하철 광고']},
    {label:'브랜드 프로필', title:'작은 원 안에 이름을 담는 법', text:'DEAR VALUE의 이름을 두 줄과 한 줄로 배치했습니다. 글자가 작아질 때를 고려해 필기체와 이니셜도 함께 비교했습니다.',
     ids:['brand','brand'], names:['A안','B안'], pages:[1,3], labels:['워드마크','필기체와 이니셜']}
  ];
  section.innerHTML = `
    <div class="eyebrow">AI CREATIVE STUDIO</div>
    <div class="cs-head"><h2 id="creative-title">생각한 것을, 직접 만들어 봅니다.</h2>
      <div class="cs-toggle">${pairs.map((p,i)=>`<button data-study="${i}">${p.label}</button>`).join('')}</div>
    </div>
    <div class="cs-study">
      <div class="cs-notes"><small>DESIGN STUDY</small><h3></h3><p></p>
        <div class="cs-options"></div><button class="cs-open">전체 시안 보기 ${icon('arrow')}</button>
      </div>
      <div class="cs-pair"></div>
    </div>`;
  const find = s => section.querySelector(s);
  function select(index) {
    const p = pairs[index];
    section.querySelectorAll('[data-study]').forEach((b,i)=>b.setAttribute('aria-pressed',index===i));
    find('h3').textContent=p.title;
    find('.cs-notes p').textContent=p.text;
    find('.cs-options').innerHTML=p.labels.map((l,i)=>`<button data-pair="${i}">${l}</button>`).join('');
    find('.cs-open').onclick=()=>show(p.ids[0],0);
    function compare(k){
      section.querySelectorAll('[data-pair]').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
      const box=find('.cs-pair');
      box.classList.toggle('cs-round',index===1);
      box.innerHTML=p.ids.map((id,i)=>{
        const n=p.pages[k]+(index===1?i:0);
        return `<button aria-label="${p.labels[k]} ${p.names[i]} 확대"><img loading="lazy" alt="${p.labels[k]} ${p.names[i]}" src="${album(id,n)}"><span>${p.names[i]} ${icon('external')}</span></button>`;
      }).join('');
      box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(p.ids[i],p.pages[k]-1+(index===1?i:0)));
    }
    find('.cs-options').onclick=e=>{if(e.target.hasAttribute('data-pair'))compare(+e.target.dataset.pair)};
    compare(0);
  }
  section.querySelectorAll('[data-study]').forEach((b,i)=>b.onclick=()=>select(i));
  select(0);
})();

const paths={
 left:'M15 6l-6 6 6 6', right:'M9 6l6 6-6 6', down:'M12 4v16m-6-6 6 6 6-6',external:'M5 19 19 5M6 5h13v13',
 play:'M6 4 20 12 6 20Z',close:'M5 5 19 19M5 19 19 5',plus:'M5 12h14M12 5v14',save:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
 reset:'M3 4v6h6M3 10A9 9 0 1 1 5 18',chart:'M4 4v16h16M8 15l4-5 3 2 5-7',file:'M5 3h10l4 4v14H5zM9 11h6M9 15h4M14 3v5h5',
 bag:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v3',check:'M21 12a9 9 0 1 1-5-8M8 11l4 4 9-10',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 arrow:'M4 12h16M14 6l6 6-6 6', calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4'
};
const icon=n=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9"><path d="${paths[n]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const imageSet={social:[1,3,5],mz:[1,3,5],trend:[1,5,3],weekly:[3,5,1],search:[1,3,7],brand:[1,3,4],reel:[7,1,3]};
const projects=[
 ['social','MZ 마케팅 사례 카드뉴스','콘텐츠','제작 이미지','브랜드에 내 이름을 찾는 순간부터 팬들의 자발적인 참여까지. 세 사례를 9장으로 엮었습니다.','card',9],
 ['geo','AI 검색 브랜드 진단','분석','실측 자료 재구성','2026.09.01 아웃도어 브랜드 진단 보고서에서 발췌했습니다. 질문을 던진 당시의 관측값으로, 현재 순위나 사업 성과를 뜻하지 않습니다.','geo',3],
 ['brief','주간 세일즈 브리핑','기획','원문 발췌','2026.12.07 발행본입니다. 한 주간의 매체 소식을 영업 미팅에서 꺼낼 질문으로 바꿨습니다. 당시 공지 기준입니다.','lead',4],
 ['pipeline','입찰공고 통합 트래커','분석','실제 집계 재구성','2026.10.14~12.10 트래커 13개 시점의 행 수를 옮겼습니다. 시점마다 수집 범위가 달라질 수 있으며 수주 건수나 누적 실적과는 다릅니다.','bid',2],
 ['reel','카드뉴스를 10초 릴스로','콘텐츠','제작 영상','같은 원고로 만든 모션, 오브젝트 모션, 기본 전환 버전입니다. 무음으로 재생됩니다.','card',3],
 ['pitch','공기청정기 렌탈 제안서','기획','가상 프로젝트','제안서 준비 체험의 선택지를 바탕으로 만든 예시 장표입니다. 상담 신청을 단순화했을 때 계약까지 이어지는지 확인하는 안입니다.','proposal',4],
 ['search','마케터를 깨운 한 주','콘텐츠','제작 이미지','AI 검색과 인스타그램의 변화, 광고 검수 이슈를 실무에서 점검할 세 가지 질문으로 정리했습니다.','card',9],
 ['check','캠페인 성과 검증표','분석','가상 프로젝트','개별 소재와 채널 전체를 구분해야 다음 예산을 결정할 수 있습니다. 실제 검증 절차를 예시 수치로 재현했습니다.','comment',2],
 ['brand','DEAR VALUE 프로필 시안','콘텐츠','제작 이미지','작은 원형 프로필에서도 글자가 어떻게 읽히는지 비교하기 위해 워드마크부터 이니셜까지 네 가지로 만들었습니다.','card',4],
 ['trend','마케팅 위클리 20호','콘텐츠','제작 이미지','검색, 플랫폼, 광고 문구를 한 호에 담았습니다. 2026년 5월 제작 당시의 콘텐츠 시안입니다.','card',9],
 ['insight','광고주 분석 도구 결과','기획','도구 실행 발췌','직접 만든 광고주 분석 도구에 가상의 두 상품을 입력한 결과입니다. 확인 질문은 원문을 살리고 제안 내용은 줄였습니다.','insight',2],
 ['invoice','월말 인보이스 검산','운영','가상 프로젝트','인보이스 6건을 검산하고 미분류 계정을 배정한 뒤 정산표를 작성합니다. 화면의 금액과 담당은 모두 예시입니다.','invoice',2],
 ['mz','MZ 마케팅 사례 디자인 B안','콘텐츠','제작 이미지','같은 원고에 다른 사진과 구도를 적용했습니다. 이미지 아래 비교 버튼으로 같은 장의 다른 시안을 볼 수 있습니다.','card',9],
 ['meeting','리더 회의 안건지','운영','가상 프로젝트','목표 달성률과 광고주 의견을 함께 보고 다음 회의에서 결정할 일을 추렸습니다.','lead',2],
 ['weekly','마케팅 위클리 17호','콘텐츠','제작 이미지','검색 점유율, 라이브 광고, 프롬프트 관리가 주제인 2026년 4월 제작 시안입니다.','card',9],
 ['todo','광고주 대화 후속 업무','운영','가상 프로젝트','가상 대화 18줄을 읽고 우리 팀이 답할 일과 광고주에게 확인할 일을 분리했습니다.','chat',2]
];
const findProject=id=>projects.find(p=>p[0]===id);
function graph(idx=12){
 const rows=snapshots.slice(0,idx+1),val=r=>r[1]+r[2],x=i=>32+440*i/(snapshots.length-1),y=n=>128-116*n/250;
 const d=rows.map((r,i)=>`${i?'L':'M'}${x(i)},${y(val(r))}`).join(' ');
 return `<svg class="graph" viewBox="0 0 497 156" role="img" aria-label="검토 공고 추이, 10월 14일 48건부터 ${rows.at(-1)[0]} ${val(rows.at(-1))}건까지">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#795cff" stop-opacity=".32"/><stop offset="1" stop-color="#795cff" stop-opacity=".02"/></linearGradient></defs>
 ${[0,50,100,150,200,250].map(n=>`<text x="23" y="${y(n)+3}" text-anchor="end">${n}</text><path stroke="#e3e6f0" stroke-dasharray="3 3" d="M32 ${y(n)}H474"/>`).join('')}
 <path fill="url(#wash)" d="${d} V128 H32 Z"/><path d="${d}" stroke="#6946f6" stroke-width="3" fill="none" stroke-linejoin="round"/>
 ${snapshots.map((r,i)=>`${i%2?'':`<text x="${x(i)}" y="150" text-anchor="middle">${r[0]}</text>`}${i>idx?'':`<circle cx="${x(i)}" cy="${y(val(r))}" r="${i===idx?5:3}" fill="${i===idx?'#6845ff':'white'}" stroke="${i===idx?'white':'#6845ff'}" stroke-width="2"/>`}`).join('')}
 ${rows.map((r,i)=>`<rect class="point" data-at="${i}" x="${x(i)-17}" width="34" y="0" height="135" fill="transparent"><title>${r[0]} · ${val(r)}건</title></rect>`).join('')}</svg>`;
}
let day=12;
function dashboard(){
 const [date,a,b]=snapshots[day];
 return `<div class="dash"><div class="dashHead"><strong>${icon('chart')} 영업 파이프라인</strong><label>${icon('calendar')}<select id="date" aria-label="집계 기준일">${snapshots.map(([d],i)=>`<option value="${i}" ${day===i?'selected':''}>2026.${d}</option>`).join('')}</select></label></div>
 <div class="stats">${[['검토 공고',a+b,'layers'],['공식 RFP',a,'file'],['민간 의뢰',b,'bag']].map(([label,v,ic])=>`<div><span>${label}</span><b>${v}<small>건</small></b><i>${icon(ic)}</i></div>`).join('')}</div>
 <div class="charttitle"><b>검토 공고 추이</b><small>공식 RFP + 민간 의뢰</small></div>${graph(day)}
 <div class="dashFoot"><span>실제 집계 · ${date} 기준</span><button data-open="pipeline">상세 보기 ${icon('arrow')}</button></div></div>`;
}
const album=(id,idx)=>`media/${id}${idx}.webp`;
function thumb(id){
 if(imageSet[id])return `<div class="fan ${id}">${imageSet[id].map(n=>`<img loading="lazy" alt="" src="${album(id==='reel'?'social':id,n)}">`).join('')}${id==='reel'?`<span class="film">${icon('play')}</span>`:''}</div>`;
 const t={
 geo:`<div class="geoPoster"><small>GEO / AEO &nbsp; • &nbsp; 2026.09</small><b>AI 검색 브랜드 진단</b><div class="geoRow"><div class="ring"><strong>50.8<small>%</small></strong>브랜드 언급률</div><div>${platforms.slice(0,4).map(([k,v])=>`<span>${k}<em>${v}%</em></span><i style="--w:${v}%"></i>`).join('')}</div></div></div>`,
 brief:`<div class="paperStack"><article><small>MARKETING &nbsp; / &nbsp; DEC 07</small><b>Weekly<br>Briefing<span>.</span></b><i></i><strong>이번 주, 고객에게 물을 네 가지</strong></article></div>`,
 pipeline:`<div class="chartPoster"><small>SALES &nbsp; / &nbsp; 2026.12.10</small><b>검토 공고 227건</b>${graph()}</div>`,
 pitch:`<div class="pitchPoster"><small>A AIR &nbsp; / &nbsp; RENTAL</small><b>상담 신청,<br>어디까지 물어볼까?</b><i>11 → 6</i></div>`,
 check:`<div class="checkPoster"><small>PERFORMANCE REPORT</small><b>영상 광고 CPI</b><s>−41.3%</s> → <strong>−10.0%</strong><p>소재 B → 영상 광고 전체</p></div>`,
 invoice:`<div class="checkPoster"><small>INVOICE &nbsp; / &nbsp; A-05</small><b>합계 불일치</b><strong>₩54,000</strong><p>공급가액 + 부가세 대조</p></div>`,
 insight:`<div class="pitchPoster"><small>STRATEGY &nbsp; / &nbsp; 02</small><b>다음 주에도<br>구독을 이어갈까?</b><i>모닝박스</i></div>`,
 meeting:`<div class="chartPoster"><small>TEAM &nbsp; / &nbsp; WEEKLY</small><b>이번 주 결정할 일</b><div class="micro">${[102,91,97,74,98].map(n=>`<i style="height:${n/1.3}%;background:${n===74?'#ff704e':'#856dfb'}">${n}%</i>`).join('')}</div></div>`,
 todo:`<div class="checkPoster"><small>CLIENT &nbsp; / &nbsp; FOLLOW-UP</small><b>메시지 18줄에서</b><strong>후속 업무 8건</strong><p>팀 결정 · 진행 · 고객 확인 · 정기 보고</p></div>`
 };return t[id];
}
let feature=0;
function renderFeature(){
 const id=['pipeline','social','geo','reel'][feature],p=findProject(id);
 $('#preview').innerHTML=feature?`<button class="showcase ${id}" data-open="${id}"><div class="art">${thumb(id)}</div><span>${p[1]} ${icon('external')}</span></button>`:dashboard();
 $('#dots').innerHTML=['입찰공고','카드뉴스','GEO 진단','릴스'].map((n,i)=>`<button aria-label="${n} 미리보기" data-index="${i}" aria-pressed="${feature===i}"></button>`).join('');
}
$('#prev').onclick=()=>{feature=(feature+3)%4;renderFeature()};
$('#next').onclick=()=>{feature=(feature+1)%4;renderFeature()};
$('#dots').onclick=e=>{if(e.target.matches('button')){feature=+e.target.dataset.index;renderFeature();$('#dots button[aria-pressed=true]').focus({preventScroll:true})}};
$('#preview').onchange=e=>{day=+e.target.value;renderFeature();$('#date').focus({preventScroll:true})};
$('#preview').onclick=e=>{if(e.target.matches('[data-at]')){day=+e.target.dataset.at;renderFeature()}};
renderFeature();
let filter='전체',expanded=false;
const filters=['전체','실제 작업','콘텐츠','기획','분석','운영'];
$('#filters').innerHTML=filters.map(c=>`<button aria-pressed="${c===filter}">${c}</button>`).join('');
function grid(){
 const match=projects.filter(p=>filter==='전체'||(filter==='실제 작업'?p[3]!=='가상 프로젝트':filter===p[2]));
 $('#grid').innerHTML=match.slice(0,expanded?match.length:6).map(([id,name,cat,type,story,key,n])=>`<button class="piece ${id}" data-open="${id}"><div class="art">${thumb(id)}<span class="format">${id==='reel'?'영상 3편':`${n}장`}</span></div><div class="meta">${cat}<span>·</span>${type}</div><h3>${name}${icon('external')}</h3></button>`).join('');
 $('#expand').hidden=match.length<=6;
 $('#expand').innerHTML=expanded?'접기 ↑':`작업물 ${match.length-6}개 더 보기 ${icon('plus')}`;
}
$('#filters').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;expanded=false;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===e.target));grid()}};
$('#expand').onclick=()=>{expanded=!expanded;grid();if(!expanded)$('#gallery').scrollIntoView()};
grid();
function bars(list){
 return `<div class="measure">${list.map(([label,n])=>`<div><span>${label}</span><i><b style="width:${n}%"></b></i>${n.toFixed(1)}%</div>`).join('')}</div>`;
}
function report(id,i){
 const sheet=(k,h,t)=>`<article class="sheet"><small>${k}</small><h3>${h}</h3>${t}</article>`;
 const pair=(...r)=>`<dl>${r.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
 if(id==='pipeline')return i?sheet('RFP TRACKER  /  2026.12.10','새로 들어온 공고와 빠진 공고',pair(['12월 7일','188건을 검토하고 있었습니다.'],['추가 95건','공식 RFP 62건과 민간 의뢰 33건이 들어왔습니다.'],['이관 56건','마감·취소·정정 건은 이력으로 옮겼습니다.'],['12월 10일','188 + 95 − 56 = 227건'])):sheet('RFP TRACKER  /  2026','기준일별 입찰공고',table(['기준일','공식 RFP','민간 의뢰','검토 합계'],snapshots.map(([d,a,b])=>[d,a,b,a+b])));
 if(id==='geo')return [
 sheet('GEO RESEARCH   /   2026.09.01','브랜드를 언급한 비율 50.8%',bars(platforms)+'<p>8개 환경에 같은 질문 16개를 입력했습니다. Google AI Overview는 16회 모두 답변이 표시되지 않았습니다. 원 보고서의 전체 128회 기준을 유지했습니다.</p>'),
 sheet('QUESTION MAP  /  16','무엇을 살 때, 어떤 질문을 할까?',pair(['상품 4종','패딩 · 등산복 · 등산화 · 배낭'],['구매 단계','입문 · 비교 · 프리미엄 · 사후관리'],['관측 결과','가성비 등산화, 백패킹 배낭, 친환경 소재, A/S 정책 질문에서 브랜드 언급이 드물었습니다.'],['해석 범위','조사 시점과 질문 조합에 따른 관측치입니다.'])),
 sheet('SOURCE AUDIT  /  518','브랜드 이름 다음에 따라오는 출처',pair(['관측','인용 출처 518건 중 공식몰은 거의 보이지 않았습니다. 개인 블로그와 커뮤니티가 제품을 설명하고 있었습니다.'],['확인','상품과 가격을 읽을 수 있는지, 질문의 답이 되는 설명까지 찾을 수 있는지 따로 살폈습니다.'],['개선안','배낭의 용량과 무게 선택 기준, 보증 범위를 질문별로 정리하고 같은 질문으로 공식 출처 인용 여부를 다시 봅니다.']))][i];
 if(id==='brief')return sheet(`WEEKLY BRIEFING  /  2026.12.07  /  0${i+1}`,brief[i][0],pair(['제안할 내용',brief[i][1]],['미팅 질문',brief[i][2]])+`<p>당시 자료 · ${['네이버애즈 12.04','네이버애즈 12.03','네이버애즈 12.03','큐레터 12.03'][i]}</p>`);
 if(id==='insight'){const [a,b,c,d,e,f]=pitches[i];return sheet('STRATEGY ANALYZER  /  SAMPLE',a+' · '+c,pair(['서비스',b],['메시지 근거',d],['다음 행동',e],['확인할 질문',f]))}
 if(id==='pitch')return [
 sheet('01   /   A AIR RENTAL','상담 신청, 어디까지 물어볼까?','<p>공기청정기 렌탈 상담 신청 확대안</p><div class="bigNum">11 → 6</div><p>입력 항목 축소 가설 · 예시 자료</p>'),
 sheet('02   /   FACTBOOK','경쟁사보다 5개 더 묻고 있습니다',pair(['우리 화면','입력 항목 11개'],['경쟁 3사','입력 항목 평균 6개'],['확인할 점','항목이 많은 것과 이탈의 인과관계는 아직 모릅니다. 입력 단계마다 이탈률을 확인합니다.'])),
 sheet('03   /   CREATIVE','상담에 필요한 정보만 먼저',pair(['첫 장면','퇴근길에 휴대폰으로 렌탈 신청 화면을 엽니다.'],['두 번째 장면','상담 전에 필요한 항목 6개를 입력합니다.'],['마지막 장면','추가 정보는 통화에서 확인합니다. 상담 일정을 보여주며 마칩니다.'])),
 sheet('04   /   TEST PLAN','신청 이후의 계약까지 비교합니다',pair(['A/B 비교','같은 유입 조건에서 기존 11개 항목과 축소한 6개 항목을 비교합니다.'],['주요 지표','신청 완료 수 ÷ 신청 시작 수'],['함께 볼 지표','유효 상담 수 ÷ 신청 완료 수, 계약 수 ÷ 신청 완료 수'],['판단','신청만 늘고 유효 상담이 줄면 제외한 항목부터 다시 살핍니다.']))][i];
 if(id==='check')return i?sheet('REVIEW  /  02','소재 하나와 전체의 차이',pair(['초안','영상 광고 CPI가 41% 하락했습니다.'],['오류','−41.3%는 소재 B 한 건의 수치입니다. 소재 A는 오히려 32% 올랐습니다.'],['수정','영상 광고 전체의 설치당 비용은 6,000원에서 5,400원으로 10% 하락했습니다.'],['다음 확인','소재별 비용과 설치 수를 나눠 보고 예산 이동을 검토합니다.'])):sheet('DATA CHECK  /  CPI','설치 한 건에 쓴 비용',table(['구분','전주','금주','변화'],[...DEMOS.comment.data,...DEMOS.comment.sub2].map(r=>{const {a,b,p}=DEMOS.comment.calc(r);return [r[0],won(a),won(b),p.toFixed(1)+'%']}))+'<p>단위 원 · 광고비 합계 ÷ 설치 수 합계</p>');
 if(id==='invoice')return i?sheet('SETTLEMENT  /  02','검산 후 정산표',table(['번호','공급가액','부가세','합계'],DEMOS.invoice.base.map(([n,,v,t])=>[n,won(v),won(t),won(v+t)]),['총 6건','30,721,900','3,072,190','33,794,090'])):sheet('INVOICE  /  A-05','54,000원의 차이를 찾았습니다',pair(['읽은 합계','6,117,000원'],['다시 계산','5,610,000원 + 561,000원 = 6,171,000원'],['확인 요청','금액의 원본을 다시 읽고 A-06의 담당을 지정할 때까지 기안 작성을 보류합니다.']));
 if(id==='meeting')return i?sheet('TEAM  /  AGENDA','리더가 결정할 안건',pair(['라 가전','목표 대비 74%입니다. 원인을 확인할 인력을 우선 배정할지 결정합니다.'],['다 교육','목표 대비 97%이지만 불만이 접수됐습니다. 담당자와 회신 시점을 정합니다.'])):sheet('TEAM  /  WEEKLY','목표 달성률과 광고주 의견',table(['광고주','달성률','상태'],DEMOS.lead.cl.map((n,i)=>[n,DEMOS.lead.init().p[i]+'%',['정상','주의','불만 접수','위험','정상'][i]])));
 if(id==='todo')return i?sheet('FOLLOW-UP  /  02','광고주와 확인할 일',pair(['대기','검색 광고 문안 3종 검수 완료, 시작일 회신 대기'],['수요일','신제품 상세페이지 수령 예정'],['매일 10시','일일 리포트 공유'],['계정','광고 계정 정보 변경 확인. 비밀번호는 기록에서 제외'])):sheet('FOLLOW-UP  /  01','우리 팀이 챙길 일',pair(['먼저 회신','계약서 날인 가능 일정 확인'],['결정 필요','500만 원 증액 논의 중, 확정 전에 운영안 준비'],['목요일 오전','배너 시안 공유'],['수정','할인율보다 사은품을 먼저 보여주는 안 준비']));
}
const viewer=$('#viewer');
let current,page=0;
const alts={
 social:['MZ가 주목한 세 사례','사례 목차','이름을 찾는 과자','이름 캠페인의 판매 사례','팬이 주도한 조합','팬 반응과 제품화','지하철 개찰구 캠페인','참여를 유도하는 세 가지 방법','다음 호 예고'],
 brand:['두 줄 워드마크','원형 워드마크','필기체 로고','이니셜 로고'],
 reel:['모션 편집','오브젝트 모션','기본 전환'],
 search:['마케터를 깨운 한 주','세 가지 이슈','AI 검색','검색의 네 가지 신호','인스타그램','플랫폼 변화','AI 광고와 검수','실행할 세 가지','다음 주 키워드'],
 weekly:['주간 표지','세 가지 이슈','AI 검색','검색 점유율','라이브 광고','광고 유형 비교','프롬프트 관리','점검할 세 가지','다음 호 예고'],
 trend:['주간 표지','세 가지 이슈','SEO와 AI','검색 데이터','플랫폼 변화','플랫폼 정책 비교','한정 특가 표현','광고 점검 항목','다음 주 주제']
};
function display(){
 const [id,title,cat,type,story,key,n]=current;
 const video=id==='reel',photo=imageSet[id]&&!video;
 const desc=alts[id==='mz'?'social':id]?.[page]||'';
 $('#copyLink').textContent='링크 복사';
 $('#kind').textContent=cat+'   /   '+type;
 $('#vtitle').textContent=title;
 $('#canvas').className=video?'movie':photo?'photos':'reports '+id;
 $('#canvas').innerHTML=video?`<video controls playsinline muted preload="metadata" aria-label="${desc}" src="media/reel${page+1}.mp4"></video>`:photo?`<img alt="${title} ${page+1}장 · ${desc}" src="${album(id,page+1)}">`:report(id,page);
 $('#canvas').scrollTop=0;
 $('#pager').textContent=`${page+1} / ${n}  ${desc}`;
 $('#story').textContent=story;
 $('#links').innerHTML=`${id==='pitch'?'<button class="secondary" data-ppt>편집용 PPT 저장</button>':''}${['social','mz'].includes(id)?`<button class="secondary" data-compare="${id==='mz'?'social':'mz'}">${id==='mz'?'A':'B'}안 비교</button>`:''}${photo?`<a class="secondary" target="_blank" rel="noopener" href="${album(id,page+1)}">크게 보기 ${icon('external')}</a>`:''}${['pipeline','geo','invoice','check'].includes(id)?`<button class="secondary" data-csv="${id}">표 저장 ${icon('save')}</button>`:''}<button class="btn" data-go="${key}">관련 체험 ${icon('arrow')}</button>`;
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;
}
function show(id,i=0){
 const item=findProject(id);
 if(!item)return;
 current=item;page=Number.isInteger(i)&&i>=0&&i<item[6]?i:0;
 display();
}
function turn(step){page=(page+step+current[6])%current[6];display()}
$('#closeView').onclick=()=>viewer.close();
viewer.onclose=()=>{$('#canvas').innerHTML='';if(location.hash.startsWith('#work/'))history.replaceState(null,'','#gallery')};
$('#copyLink').onclick=async()=>{
 const url=new URL(location.href);url.hash='work/'+current[0]+'/'+(page+1);
 try{await navigator.clipboard.writeText(url.href);$('#copyLink').textContent='복사 완료'}
 catch{window.prompt('이 작업물 링크를 복사하세요.',url.href)}
};
function openLinkedWork(){
 const [,id,n]=location.hash.slice(1).split('/');
 if(location.hash.startsWith('#work/')&&findProject(id)){
  $('#gallery').scrollIntoView({behavior:'instant'});
  show(id,Number(n)-1);
 }
}
window.addEventListener('hashchange',openLinkedWork);
openLinkedWork();
$('#back').onclick=()=>turn(-1);
$('#forward').onclick=()=>turn(1);
viewer.onkeydown=e=>{if(e.target.tagName!=='VIDEO'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}};
let start;
$('#canvas').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
$('#canvas').ontouchend=e=>{if(!start||!$('#canvas').classList.contains('photos'))return;const p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(p.clientY-start.clientY)*2)turn(dx<0?1:-1)};
viewer.onclick=e=>{if(e.target===viewer){const b=viewer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close()}};
function download(data,file){
 const url=URL.createObjectURL(new Blob(['\uFEFF',data],{type:file.endsWith('.csv')?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function csv(id){
 const rows={
 pipeline:[['2026년 기준일','공식 RFP','민간 의뢰','검토 합계'],...snapshots.map(([d,a,b])=>['2026-'+d.replace('.','-'),a,b,a+b])],
 geo:[['2026-09-01 플랫폼','언급률(%)','환경별 질문 수','비고'],...platforms.map(([k,n])=>[k,n,16,n?'':'답변 미표시'])],
 invoice:[['샘플 번호','공급가액','부가세','검산 합계'],...DEMOS.invoice.base.map(([n,,v,t])=>[n,v,t,v+t])],
 check:[['샘플 채널','전주 비용','전주 설치','금주 비용','금주 설치','CPI 증감률(%)'],...[...DEMOS.comment.data,...DEMOS.comment.sub2].map(r=>[...r,DEMOS.comment.calc(r).p.toFixed(1)])]
 }[id];
 download(rows.map(x=>x.join(',')).join('\r\n'),id+'.csv');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open],[data-compare],[data-go],[data-csv]');
 if(!b)return;
 const d=b.dataset;
 if(d.open)show(d.open);
 if(d.compare)show(d.compare,page);
 if(d.csv)csv(d.csv);
 if(KEYS.includes(d.go)){if(viewer.open)viewer.close();openDemo(d.go,true)}
});
const changes=[
 ['영업 기회 발굴','공고 사이트를 돌며 제출일을 옮겨 적었습니다.','참여 의향 마감과 제안서 제출을 나눠 보고, 준비할 시간이 충분한지 확인합니다.','pipeline'],
 ['제안서 기획','담당자에 따라 자료를 모으는 순서가 달랐습니다.','8단계 중 근거와 방향은 제가 승인합니다. 출처가 없는 수치는 다음 단계에서 뺍니다.','pitch'],
 ['성과 보고','코멘트 숫자를 원본과 한 줄씩 맞춰 봤습니다.','소재별 비용과 설치 수를 다시 합쳐 채널 전체 수치와 섞인 곳을 찾습니다.','check'],
 ['리더 회의','진행 상황을 공유하다 결정할 일이 뒤로 밀렸습니다.','실적과 고객 의견을 먼저 대조하고 담당과 기한을 정할 안건을 회의에 올립니다.','meeting'],
 ['월말 정산','인보이스를 열 때마다 금액과 담당자를 확인했습니다.','금액 차이와 미분류 계정을 먼저 추립니다. 확인이 끝나야 기안과 메일 초안을 만듭니다.','invoice']
];
$('#changes').innerHTML=changes.map(([label,before,after,id])=>`<button data-open="${id}"><b>${label}</b><span>${before}</span>${icon('arrow')}<span>${after}</span>${icon('external')}</button>`).join('');
$('#resetDemo').onclick=()=>{delete ST[cur];openDemo(cur,true)};
$('#saveDemo').onclick=()=>{
 const text=$('#stage .out').innerText;
 if(cur==='invoice'&&ST.invoice.fix&&ST.invoice.team&&ST.invoice.tab===0){
  const rows=$$('#stage .out tr').map(r=>[...r.cells].map(c=>c.innerText.replaceAll(',','')).join(','));
  download(rows.join('\r\n'),'invoice-sample.csv');return;
 }
 const fields=$$('#stage input:not([type=checkbox]),#stage textarea,#stage select').map(e=>`${e.labels?.[0]?.innerText.trim()||e.id}  ${e.value}`);
 download([DEMOS[cur].title+' · 체험용 샘플',...fields,'',text].join('\n'),DEMOS[cur].title+'.txt');
};
if(KEYS.includes(location.hash.slice(1)))openDemo(location.hash.slice(1),true);

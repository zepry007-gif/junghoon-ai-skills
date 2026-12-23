const examples=[
 ['proposal','상담 신청 항목이 경쟁사보다 5개 많아 신청 단계를 줄이는 안을 먼저 검토합니다.','pitch'],
 ['proposal','신청 확대가 목표이고 매체 운영 배점이 40점입니다. 퍼포먼스를 중심으로 두고 소재 전략을 보강합니다.','pitch'],
 ['rfp','공고문은 40쪽, 요청서는 50쪽입니다. 발주처에 문의하고 답변 전에는 40쪽에 맞춥니다.'],
 ['deck','브랜드 색을 기준으로 표지, 메시지, 표, 그래프 4종의 제목색과 배경 대비를 맞춥니다.','pitch'],
 ['bid','검색은 신청 확보, 피드는 신규 도달에 배정합니다. 유효 상담당 비용이 목표를 넘으면 증액을 보류합니다.','pitch'],
 ['proposal','발표 메모 02 · 신청 화면에서 묻는 항목 수가 경쟁사보다 5개 많습니다. 어느 단계에서 이탈하는지 먼저 살펴보겠습니다.','pitch'],
 ['proposal','퇴근길 모바일 화면 → 필수 항목 입력 → 상담 예약 확인. 각 장면에 하나의 행동만 담습니다.','pitch'],
 ['deck','02 / 고객 분석 · 경쟁사 3곳 평균 6개, 자사 11개. 하단에 비교한 화면과 조사일을 함께 표기합니다.','pitch'],
 ['proposal','문제 정의 → 경쟁 화면 비교 → 신청 절차 개선 → 계약 전환 검증안으로 연결합니다.','pitch'],
 ['proposal','장표 02 · 근거는 경쟁사 신청 화면 3개, 시각 자료는 항목 수 비교 막대, 다음 장은 이탈 구간 검증안입니다.','pitch'],
 ['deck','신청 폼 목업에 입력 단계를 표시하고 핵심 행동만 확대해 보여줍니다.','pitch'],
 ['deck','회의 자료는 달성률, 이상 신호, 결정 요청 순으로 제시합니다.','meeting'],
 ['proposal','“고객 경험 최적화”를 “상담 신청 입력 항목 11개에서 6개로 축소”로 바꿉니다.','pitch'],
 ['lead','1. 운영 현황 → 1.1 목표 미달 → 1.1.1 원인 확인 일정 순으로 제목을 구분합니다.','brief'],
 ['lead','라 가전 · 74% / 실적 점검 / 담당자 배정 필요 / 원인별 자료 취합 / 금요일 재검토','meeting'],
 ['lead','달성률이 97%인 다 교육도 고객 불만이 있어 회신 담당자를 정합니다.','meeting'],
 ['chat','디자인팀은 목요일 오전 배너 공유, 매체팀은 시작일 회신 후 검색 광고를 시작합니다.','todo'],
 ['chat','예산 500만 원 증액은 논의 중입니다. 증액 운영안만 준비하고 집행은 보류합니다.','todo'],
 ['chat','오늘 답할 메일은 날인 일정 1건입니다. 상세페이지와 검색 광고 시작일은 회신 대기입니다.','todo'],
 ['chat','이번 주 완료 · 광고 문안 검수 3종 / 대기 · 집행 시작일 / 다음 주 확인 · 예산 확정','todo'],
 ['lead','결정할 일, 담당자, 회신 기한을 맨 위에 두고 완료한 항목은 하단으로 보냅니다.','meeting'],
 ['','작업 완료 2026.12.10 10:31:37 KST · 트래커 기준 시각을 함께 표시합니다.','pipeline'],
 ['invoice','매체비, 세금, 음수 조정 내역을 각각 대조한 뒤 담당별 합계표를 만듭니다.','invoice'],
 ['invoice','A-05의 공급가액과 부가세 합계가 읽어 온 금액보다 54,000원 큽니다. 재확인합니다.','invoice'],
 ['invoice','A-06은 담당 미지정으로 입력 보류. 계정과 프로젝트를 확인한 뒤 비용을 배분합니다.','invoice'],
 ['invoice','날인 요청 전 검토 · 정산표 합계 33,794,090원, 첨부 6건. 금액 대조 후 담당자 승인 대기.','invoice'],
 ['invoice','신규 계정 A-06은 담당 확인 후 청구 계정과 사업부를 대조합니다. 승인 전 연결 보류.','invoice'],
 ['contract','법무 검토 요청 · 채택하지 않은 시안도 결과물 권리 귀속 조항에 포함되는지 확인 부탁드립니다.'],
 ['contract','대금 지급 일정은 재무 담당, 배상 한도와 시안 권리는 법무 담당에게 확인합니다.'],
 ['comment','영상 소재 B의 설치 비용은 41.3% 하락했지만, 영상 광고 전체 하락폭은 10%입니다.','check'],
 ['comment','피드 광고 설치당 비용이 5,000원에서 6,000원으로 올랐습니다. 설치 감소 구간부터 확인합니다.','check'],
 ['','매체 공지에서 기존 보고서에 영향을 주는 지표를 골라 광고주에게 확인할 질문을 붙입니다.','brief'],
 ['card','동향 3개를 표지와 목차, 본문, 실무 체크리스트, 다음 호 예고로 엮습니다.','trend'],
 ['card','표지와 본문에 같은 말투와 번호 체계를 적용하고, 같은 주제의 이미지 시안을 비교합니다.','social'],
 ['','제안요청서.pdf → 01_입찰 / 검산표.xlsx → 02_정산 / 중복 파일 → 08_확인대기. 이동 전후 경로를 기록합니다.']
];
let cat=-1,opened=-1,full=false;
$('#chips').innerHTML=['전체',...CATS].map((n,i)=>`<button aria-pressed="${i===0}" data-cat="${i-1}">${n.replace(', ','·')}</button>`).join('');
function listSkills(){
 const query=$('#q').value.trim().toLowerCase();
 const hits=SKILLS.map((s,i)=>[s,i]).filter(([s,i])=>(cat===-1||s[1]===cat)&&query.split(/\s+/).every(w=>[...s,CATS[s[1]],examples[i][1]].join(' ').toLowerCase().includes(w)));
 $('#count').textContent=hits.length?`${hits.length}종`:'결과가 없습니다. 다른 검색어나 분야를 선택해 보세요.';
 $('#list').innerHTML=hits.slice(0,full?35:7).map(([s,i])=>{
 const [key,result,id]=examples[i],on=i===opened;
 return `<article class="${on?'open':''}"><h3><button data-skill="${i}" aria-expanded="${on}"><small>${pad(i+1)}</small><b>${s[0]}</b><span>${s[2]}</span>${icon('plus')}</button></h3>${on?`<div class="more"><dl>${['쓰는 상황','입력','출력','주의할 점'].map((n,j)=>`<div><dt>${n}</dt><dd>${s[j+3]}</dd></div>`).join('')}</dl><div class="example"><b>결과 예시</b><p>${result}</p>${id?`<button class="secondary" data-open="${id}">관련 작업물</button>`:''}${key?`<button class="btn" data-go="${key}">관련 체험</button>`:''}</div></div>`:''}</article>`;
 }).join('');
 $('#moreSkills').hidden=hits.length<=7;
 $('#moreSkills').innerHTML=full?'접기 ↑':`나머지 ${hits.length-7}종 보기 ${icon('plus')}`;
}
$('#list').onclick=e=>{const b=e.target.closest('[data-skill]');if(b){const i=+b.dataset.skill;opened=opened===i?-1:i;listSkills();$(`[data-skill="${i}"]`).focus({preventScroll:true})}};
$('#chips').onclick=e=>{if(e.target.matches('button')){cat=+e.target.dataset.cat;full=false;$$('#chips button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));listSkills()}};
$('#moreSkills').onclick=()=>{full=!full;listSkills();if(!full)$('#library').scrollIntoView()};
$('#q').oninput=()=>{full=false;listSkills()};
listSkills();

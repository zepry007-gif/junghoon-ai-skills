const won = n => (n < 0 ? '-' : '') + Math.abs(Math.round(n)).toLocaleString('ko-KR');
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const md = d => `${d.getMonth() + 1}월 ${d.getDate()}일(${'일월화수목금토'[d.getDay()]})`;
const table = (h, rows, foot) => `<div class="scroll"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="${r.cls || ''}">${(r.c || r).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody>${foot ? `<tfoot><tr>${foot.map(x => `<td>${x}</td>`).join('')}</tr></tfoot>` : ''}</table></div>`;
const frame = (d, left, right) => `<div class="intro"><h3>${d.title}</h3><p>${d.sub}</p></div><div class="work"><div class="in"><h4>${d.inName}</h4>${left}</div><div class="out" aria-live="polite">${right}</div></div>`;

const DEMOS = {};

/* 1. 제안서 준비 : 승인 2회 */
DEMOS.proposal = { tab: '제안서 준비', title: '제안서 준비 프로세스', sub: '자료 정리와 초안은 AI가 하고, 팩트북과 방향은 사람이 승인합니다. 승인해야 다음 단계가 열립니다.',
  init() { return { step: 0, pick: new Set(), dir: -1, text: '' }; },
  steps: ['유형 확정','팩트북','제안 방향','메시지','크리에이티브','콘티','장표 원고','검수'],
  facts: [
    ['상담 신청의 62%가 브랜드 검색으로 유입', '광고주 리포트, 최근 3개월', 1],
    ['신청 화면 입력 항목 11개, 경쟁 3사 평균 6개', '신청 화면 직접 확인', 1],
    ['상담 신청 후 계약 완료율 18%', '광고주 고객 관리 자료', 1],
    ['후기 320건 중 필터 교체 언급 41%', '공식몰 후기 직접 집계', 1],
    ['국내 렌탈 만족도 1위', '출처를 찾지 못함', 0],
    ['경쟁사 월 광고비 5억 원', '추정값, 원문 없음', 0]],
  dirs: [
    { n: '상담 신청 과정 단축', need: 1, why: '입력 항목이 경쟁사보다 5개 많음', msg: '상담에 필요한 정보만 먼저 남기세요', idea: '신청 화면을 첫 장면에 그대로 보여주는 소재', cut: ['퇴근길, 휴대폰으로 신청 화면을 여는 장면', '필수 항목 6개를 넣고 신청을 마치는 장면', '다음 날 상담 전화를 받는 장면'], toc: ['신청 화면 이탈 구간 분석', '입력 항목 11개에서 6개로 축소', '신청 완료 기준 매체 운영안'], main: '상담 신청 입력 항목 11개에서 6개로 축소', body: '경쟁 3사 평균 6개, 우리 화면 11개 (신청 화면 직접 확인)' },
    { n: '브랜드 검색 밖 고객 확보', need: 0, why: '신청의 62%가 이미 브랜드를 아는 고객', msg: '공기청정기, 사지 말고 관리받으세요', idea: '구매와 렌탈의 차이를 상황별로 비교하는 소재', cut: ['미세먼지 예보를 확인하는 장면', '구매와 렌탈 비용을 비교하는 장면', '방문 관리 기사가 필터를 바꾸는 장면'], toc: ['브랜드 검색에 몰린 유입 구조', '비교 검색어와 생활 상황별 매체 배치', '신규 고객 기준 성과 측정안'], main: '상담 신청 62%가 브랜드 검색에 집중', body: '브랜드를 모르는 고객 대상 검색어와 지면 확대 (광고주 리포트, 최근 3개월)' },
    { n:'상담 후 계약 과정 점검', need:2, why:'상담 신청 후 계약 완료율 18%', msg:'계약 전, 월 비용과 관리 일정을 먼저 확인하세요', idea:'상담 전에 조건을 비교할 수 있는 화면', cut:['상담 일정을 고르는 장면','총 비용과 관리를 비교하는 장면','조건 확인 후 상담을 진행하는 장면'], toc:['상담 이후 단계별 이탈 확인','상담 조건 안내안','계약 완료율 비교'],main:'상담 신청 고객 중 계약 완료 비율 18%',body:'신청 직후와 계약 직전의 이탈 사유 점검 (광고주 고객 관리 자료)'},
    { n: '필터 교체 걱정 해소', need: 3, why: '후기에서 필터 교체 언급이 41%', msg: '필터 교체일은 저희가 기억합니다', idea: '실제 후기 문장에서 시작하는 소재', cut: ['언제 갈았는지 모르는 필터를 꺼내는 장면', '교체 알림이 도착하는 장면', '방문 관리 뒤 쾌적한 거실 장면'], toc: ['후기 320건으로 본 구매 망설임', '방문 관리 중심의 메시지와 소재', '후기 확보와 재계약 연결안'], main: '후기 320건 중 41%가 필터 교체 언급', body: '방문 관리 혜택을 소재 첫 장면에 배치 (공식몰 후기 직접 집계)' }],
  view(s) {
    const D = this.dirs[s.dir], st = s.step;
    const left = `<div class="paper"><p><b>제안 요청 요약</b></p><p>A 가전, 공기청정기 렌탈 (샘플 광고주)</p><ul><li>목표 : 상담 신청 확대</li><li>평가 배점 : 전략 40, 매체 운영 40, 가격 20</li><li>제출 : 장표 40쪽 이내</li></ul></div>
    <ol class="steps">${this.steps.map((x, i) => `<li class="${i < st ? 'done' : i === st ? 'now' : ''}"><span>${x}</span>${i === 1 || i === 2 ? '<em>사람 승인</em>' : ''}</li>`).join('')}</ol>${st ? '<button class="ghost" data-a="reset">처음부터 다시</button>' : ''}`;
    let r;
    if (st === 0) r = `<h4>1단계 : 어떤 유형의 제안서로 갈까요?</h4><p>매체 운영 배점이 40점이고 목표가 상담 신청이라, 퍼포먼스 유형을 중심에 두는 안을 추천합니다.</p><div class="choices"><button data-a="type"><strong>퍼포먼스</strong><span>추천 : 상담 신청이 목표, 매체 운영 배점 40점</span></button><button data-a="type"><strong>퍼포먼스와 크리에이티브</strong><span>전략 배점 40점까지 함께 겨냥</span></button></div>`;
    else if (st === 1) r = `<h4>2단계 : 팩트북에서 쓸 사실을 골라 승인해 주세요</h4><p>출처를 확인하지 못한 2건은 선택할 수 없습니다.</p><div class="facts">${this.facts.map((f, i) => `<label class="${f[2] ? '' : 'no'}"><input type="checkbox" id="f${i}" data-f="${i}" ${f[2] ? '' : 'disabled'} ${s.pick.has(i) ? 'checked' : ''}><span><strong>${f[0]}</strong><small>${f[1]}</small></span></label>`).join('')}</div><button class="btn" data-a="facts" ${s.pick.size ? '' : 'disabled'}>${s.pick.size ? `${s.pick.size}건 승인하고 다음으로` : '1건 이상 골라 주세요'}</button>`;
    else if (st === 2) r = `<h4>3단계 : 제안 방향을 정해 주세요</h4><p>승인한 사실이 근거가 되는 방향만 고를 수 있습니다.</p><div class="choices">${this.dirs.map((d, i) => { const ok = s.pick.has(d.need); return `<button data-d="${i}" ${ok ? '' : 'disabled'}><strong>${d.n}</strong><span>${ok ? '근거 : ' + d.why : '근거 사실이 승인되지 않아 선택 불가'}</span></button>`; }).join('')}</div><button class="ghost" data-a="back">팩트북으로 돌아가기</button>`;
    else {
      const bad = this.check(s.text);
      r = `<h4>4~8단계 : 정한 방향으로 만든 초안</h4><dl class="draft"><div><dt>유형</dt><dd>${s.type}</dd></div><div><dt>방향</dt><dd>${D.n}</dd></div><div><dt>메시지</dt><dd class="big">${D.msg}</dd></div><div><dt>소재</dt><dd>${D.idea}</dd></div><div><dt>콘티</dt><dd><ol>${D.cut.map(c => `<li>${c}</li>`).join('')}</ol></dd></div><div><dt>목차</dt><dd><ol>${D.toc.map(c => `<li>${c}</li>`).join('')}</ol></dd></div></dl>
      <h4>장표 원고와 문체 검수</h4><p>문장을 고치면 바로 다시 검사합니다. 끝을 "~입니다"로 바꿔 보세요.</p><textarea id="txt" rows="4" aria-label="장표 원고">${esc(s.text)}</textarea><div id="chk">${bad}</div><h4>장표 미리보기</h4><div id="pv">${this.slide(s.text)}</div><button class="btn" data-open="pitch">상담 신청 단축 예시 4장 보기</button>`;
    }
    return frame({ ...this, inName: '입력 : 제안 요청서' }, left, r);
  },
  slide(t) { const [a, ...b] = t.split('\n'), src = b.join(' ').match(/\(([^)]*)\)\s*$/); return `<div class="deck one" style="--dark:#1b2828;--od:#f0b7a3;--c:#b9543b"><div class="sl talk"><small>1. 고객 분석</small><b>${esc(a)}</b><p>${esc(b.join(' ').replace(/\(([^)]*)\)\s*$/, ''))}</p>${src ? `<q>출처 : ${esc(src[1])}</q>` : ''}<u></u></div></div>`; },
  check(t) {
    const title = t.split('\n')[0], body = t.split('\n').slice(1).join(' ');
    const e = [];
    if (/[·ㆍ]/.test(t)) e.push('가운뎃점 사용. 쉼표로 바꾸기');
    if (/[—–]/.test(t)) e.push('줄표 사용. 문장을 나누기');
    if (/아니라|아닌/.test(t)) e.push('"A가 아니라 B" 구문. 바로 주장하기');
    if (/(니다|이다|한다|된다)[.!]?\s*$/.test(title)) e.push('타이틀이 완결 문장. 명사형으로 줄이기');
    if (/혁신|극대화|차별화|최적화된/.test(t)) e.push('상투어 사용. 무엇이 어떻게 바뀌는지 쓰기');
    if (/\d/.test(t) && !/\([^)]*[가-힣][^)]*\)/.test(body)) e.push('숫자에 출처 없음. 괄호로 출처 달기');
    return e.length ? `<ul class="bad">${e.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="good">검수 통과 : 6개 항목에서 고칠 곳 없음</p>';
  },
  on(e, s) {
    const a = e.target.closest('[data-a],[data-d]');
    if (e.type === 'change' && e.target.dataset.f) { const i = +e.target.dataset.f; e.target.checked ? s.pick.add(i) : s.pick.delete(i); return 'f' + i; }
    if (e.type === 'input' && e.target.id === 'txt') { s.text = e.target.value; $('#chk').innerHTML = this.check(s.text); $('#pv').innerHTML = this.slide(s.text); return; }
    if (e.type !== 'click' || !a || a.disabled) return;
    if (a.dataset.d) { s.dir = +a.dataset.d; const D = this.dirs[s.dir]; s.text = D.main + '\n' + D.body; s.step = 8; return 1; }
    if (a.dataset.a === 'type') {s.type=a.querySelector('strong').textContent;s.step=1;}
    if (a.dataset.a === 'facts') s.step = 2;
    if (a.dataset.a === 'back') s.step = 1;
    if (a.dataset.a === 'reset') Object.assign(s, this.init());
    return 1;
  } };

/* 2. RFP */
DEMOS.rfp = { tab: 'RFP 점검', title: 'RFP 제출서류 점검', sub: '공고문과 제안요청서를 대조해 점검표를 만들고, 제출일에서 거꾸로 일정을 계산합니다.',
  init() { const d = new Date(); d.setDate(d.getDate() + 14); return { run: 0, due: iso(d), ok: new Set([0]) }; },
  docs: [['입찰공고문', ['제안서는 <mark>방문 접수</mark>하며, 마감 시각까지 도착한 업체만 인정한다.', '제출서류 : 입찰참가신청서, 사용인감계, <mark>국세와 지방세 완납증명서</mark>, 실적증명서', '사본에는 <mark>원본대조필</mark>을 날인한다.', '제안서 분량은 <mark class="x">40쪽 이내</mark>로 한다.']], ['제안요청서', ['제안서는 <mark class="x">50쪽 이내</mark>로 작성하고 USB를 함께 제출한다.', '참여인력 전원의 <mark>개인정보 동의서</mark>를 제출한다.', '"<mark>~할 수 있다</mark>"는 표현은 불가능한 것으로 평가한다.']]],
  items: [['입찰참가신청서','법인인감 날인','공고문'],['사용인감계','날인 인감과 일치 확인','공고문'],['국세, 지방세 완납증명서','제출일 기준 유효기간 확인','공고문'],['실적증명서','제안서 기재 금액과 대조','공고문'],['개인정보 동의서','참여인력 전원, 인원수 대조','제안요청서'],['제안서 USB','영상과 글꼴 포함 저장','제안요청서']],
  view(s) {
    const left = this.docs.map(d => `<div class="paper ${s.run ? 'read' : ''}"><p><b>${d[0]}</b> (샘플)</p>${d[1].map(x => `<p>${x}</p>`).join('')}</div>`).join('');
    const pre = `<label class="fld">제출일<input type="date" id="due" value="${s.due}"></label>`;
    let r;
    if (!s.run) r = `<h4>제출일을 정하고 실행해 주세요</h4>${pre}<button class="btn" data-a="run">점검표 만들기</button>`;
    else {
      const due = new Date(s.due + 'T00:00'), t0 = new Date(); t0.setHours(0, 0, 0, 0);
      const back = n => { const d = new Date(due); d.setDate(d.getDate() - n); return d; };
      const left_ = Math.round((due - t0) / 864e5);
      const plan = [[7, '실적 증빙 수집, 참여인력 확정'], [3, '완납증명서 발급, 위임장 준비'], [1, '서식 날인, 원본대조필, 출력, USB 저장'], [0, '서류 봉투 대조, 마감 전 도착']];
      const n = this.items.length - s.ok.size;
      r = `<div class="alert"><strong>발주처에 문의할 것 1건</strong><p>제안서 분량이 공고문은 40쪽, 제안요청서는 50쪽으로 서로 다름. 답변 전까지 40쪽 기준으로 작성.</p></div>
      <h4>제출서류 : ${n ? `${n}건 남음` : '모두 준비됨'}</h4><div class="facts tight">${this.items.map((x, i) => `<label><input type="checkbox" id="r${i}" data-r="${i}" ${s.ok.has(i) ? 'checked' : ''}><span><strong>${x[0]}</strong><small>${x[1]} (${x[2]})</small></span></label>`).join('')}</div>
      <h4>제출일에서 거꾸로 잡은 일정</h4>${pre}${isNaN(due) ? '<p class="bad">제출일을 입력해 주세요.</p>' : left_ < 0 ? '<p class="bad">이미 지난 날짜입니다. 제출일을 다시 확인해 주세요.</p>' : `<dl class="plan">${plan.map(([k, w]) => { const d = back(k), late = d < t0; return `<div class="${late ? 'late' : ''}"><dt>${k ? 'D-' + k : 'D-day'}</dt><dd><strong>${md(d)}</strong> ${w}${late ? ' <em>이미 지남, 오늘 바로 처리</em>' : ''}</dd></div>`; }).join('')}</dl>`}`;
    }
    return frame({ ...this, inName: '입력 : 문서 2건' }, left, r);
  },
  on(e, s) {
    if (e.type === 'change' && e.target.id === 'due') { s.due = e.target.value; return 'due'; }
    if (e.type === 'change' && e.target.dataset.r) { const i = +e.target.dataset.r; e.target.checked ? s.ok.add(i) : s.ok.delete(i); return 'r' + i; }
    if (e.type === 'click' && e.target.closest('[data-a=run]')) { s.run = 1; return 1; }
  } };

/* 3. 대화방 */
DEMOS.chat = { tab: '대화방 팔로업', title: '광고주 대화방 팔로업', sub: '대화 전체를 요약하는 대신 팀장이 챙길 일만 골라냅니다. 결과를 누르면 근거가 된 대화가 표시됩니다.',
  init() { return { run: 0, on: -1 }; },
  chat: [['광고주','안녕하세요, 주말 잘 보내셨어요?'],['매니저','네! 잘 쉬었습니다. 이번 주도 잘 부탁드려요'],['광고주','신제품 상세페이지는 수요일까지 전달드릴게요'],['매니저','네 확인했습니다'],['매니저','검색 광고 문안 3종은 검수 통과했고, 시작 시점만 정해 주시면 됩니다'],['광고주','시작일은 내부에서 한 번 더 논의해야 할 것 같아요'],['광고주','아 그리고 이번 달 예산을 500만 원 늘리는 것도 같이 보고 있어요 (VAT 별도)'],['매니저','네 알겠습니다'],['광고주','어제 축구 보셨어요? 너무 아쉽더라고요'],['매니저','보다가 잠들었어요 ㅎㅎ'],['매니저','배너 시안은 목요일 오전까지 공유드리겠습니다'],['광고주','할인율이 낮아서 사은품을 앞에 세우면 좋겠어요'],['매니저','좋습니다, 사은품 중심으로 수정할게요'],['광고주','광고 계정 비밀번호 바뀌어서 보내드려요. ********'],['광고주','계약서 날인은 언제쯤 될까요?'],['매니저','확인하고 말씀드릴게요'],['매니저','일일 리포트는 매일 10시에 공유드리고 있습니다'],['광고주','넵 감사합니다']],
  out: [['팀장이 결정하거나 풀어야 할 것', 'red', [['계약서 날인 일정 확정 → 지원 부서에 확인 후 회신', [14, 15]], ['이번 달 예산 500만 원 증액 논의 중(VAT 별도) → 증액 운영안 먼저 제시', [6]]]], ['우리 팀이 진행 중', 'ink', [['배너 시안 공유 (목요일 오전)', [10]], ['소재 방향 변경 : 할인율에서 사은품 중심으로', [11, 12]]]], ['광고주에게 받을 것', 'ink', [['검색 광고 시작일 (문안 3종 검수 통과)', [4, 5]], ['신제품 상세페이지 (수요일)', [2]]]], ['정기 업무', 'mute', [['일일 리포트, 매일 10시', [16]], ['광고 계정 정보 변경됨 (값은 옮기지 않음)', [13]]]]],
  view(s) {
    const flat = this.out.flatMap(b => b[2]), hit = s.on >= 0 ? flat[s.on][1] : [], used = new Set(flat.flatMap(x => x[1]));
    const left = `<div class="chat">${this.chat.map((c, i) => `<p class="${c[0] === '매니저' ? 'me' : ''} ${s.run && !used.has(i) ? 'dim' : ''} ${hit.includes(i) ? 'hit' : ''}" data-l="${i}"><small>${c[0]}</small><span>${c[1]}</span></p>`).join('')}</div>`;
    let k = -1;
    const r = !s.run ? `<h4>대화 18줄에서 챙길 일을 찾아볼까요?</h4><p>인사와 잡담은 빼고, 숫자와 기한은 남깁니다.</p><button class="btn" data-a="run">팔로업 추출하기</button>` :
      `<div class="now"><small>지금 당장</small><strong>계약서 날인 일정을 확인해 오늘 안에 회신</strong></div>${this.out.map(b => `<h4 class="b-${b[1]}">${b[0]}</h4><div class="acts">${b[2].map(x => (k++, `<button data-o="${k}" id="o${k}" aria-pressed="${s.on === k}">${x[0]}</button>`)).join('')}</div>`).join('')}<p class="note">대화 ${this.chat.length}줄 → 챙길 일 ${flat.length}개</p>`;
    return frame({ ...this, inName: '입력 : 대화 기록 (샘플)' }, left, r);
  },
  after(s) { const h = $('.chat .hit'), b = $('.chat'); if (h) b.scrollTop = h.offsetTop - b.offsetTop - 60; },
  on(e, s) { if (e.type !== 'click') return; const o = e.target.closest('[data-o]'); if (o) { s.on = s.on === +o.dataset.o ? -1 : +o.dataset.o; return o.id; } if (e.target.closest('[data-a=run]')) { s.run = 1; return 1; } } };

/* 4. 코멘트 검증 : 실제 계산 */
DEMOS.comment = { tab: '코멘트 검증', title: '캠페인 코멘트 검증', sub: '리포트 코멘트의 숫자를 원본 데이터와 대조합니다. 숫자를 직접 바꿔 가며 확인해 보세요.',
  data: [['검색 광고', 8000000, 1600, 8400000, 1750], ['피드 광고', 12000000, 2400, 13500000, 2250], ['영상 광고', 6000000, 1000, 5940000, 1100]],
  sub2: [['영상 소재 A', 3000000, 600, 3300000, 500], ['영상 소재 B', 3000000, 400, 2640000, 600]],
  init() { return { v: [-4, 12, -41, 5], run: 0 }; },
  calc(r) { const a = r[1] / r[2], b = r[3] / r[4]; return { a, b, p: (b / a - 1) * 100 }; },
  rows() { const t = this.data.reduce((m, r) => m.map((x, i) => i ? x + r[i] : x), ['전체', 0, 0, 0, 0]); return [...this.data, t]; },
  judge(i, v) {
    const p = this.calc(this.rows()[i]).p;
    if (isNaN(v)) return ['bad', '숫자가 비어 있음'];
    if (Math.abs(p - v) < 0.6) return ['good', '원본과 일치'];
    const m = i === 2 && this.sub2.find(r => Math.abs(this.calc(r).p - v) < 0.6);
    if (m) return ['bad', `${m[0]}만의 수치. 영상 광고 전체는 ${p.toFixed(1)}%`];
    return ['bad', `원본은 ${p > 0 ? '+' : ''}${p.toFixed(1)}%${p * v < 0 ? ', 방향도 반대' : ''}`];
  },
  view(s) {
    const pc = p => `${p > 0 ? '+' : ''}${p.toFixed(1)}%`, R = this.rows();
    const tr = r => { const c = this.calc(r); const w = (v, n, d) => `${won(v)}<small>${won(n / 1e4)}만 ÷ ${won(d)}건</small>`; return [r[0], w(c.a, r[1], r[2]), w(c.b, r[3], r[4]), pc(c.p)]; };
    const h = ['구분','전주 CPI','금주 CPI','증감'];
    const left = `<div class="wide">${table(h, [...this.data.map(tr), ...this.sub2.map(r => ({ cls: 'subrow', c: tr(r) }))], tr(R[3]))}</div><p class="note">CPI는 설치 1건당 비용(원). 작은 글씨는 비용 ÷ 설치 수.</p>`;
    const bad = s.v.filter((v, i) => this.judge(i, v)[0] === 'bad').length;
    const r = `<h4>코멘트 초안</h4><div class="cmt">${R.map((x, i) => { const j = this.judge(i, s.v[i]); return `<div class="line ${s.run ? j[0] : ''}"><label for="c${i}">${x[0]} CPI 전주 대비</label><input id="c${i}" data-i="${i}" type="number" step="0.1" inputmode="decimal" value="${isNaN(s.v[i]) ? '' : s.v[i]}"><span>%</span><p>${s.run ? j[1] : ''}</p></div>`; }).join('')}</div>` +
      (!s.run ? '<button class="btn" data-a="run">원본과 대조하기</button>' : bad ? `<p class="todo"><strong>${bad}건을 고쳐야 합니다.</strong></p><button class="btn" data-a="fix">원본 수치로 고치기</button>` :
      `<div class="paper done"><p><b>고친 코멘트</b></p>${R.slice(0, 3).map(x => { const c = this.calc(x); return `<p>${x[0]} : CPI ${won(c.a)}원 → ${won(c.b)}원 (${pc(c.p)}). ${c.p > 3 ? '설치가 줄어 비용 효율 하락, 소재 교체 후 예산 재검토 제안' : c.p < -8 ? '소재 B가 개선을 이끎, 소재 A는 CPI가 올라 예산 축소 제안' : '안정적으로 유지, 현재 예산 유지 제안'}</p>`; }).join('')}</div><button class="ghost" data-a="reset">틀린 초안으로 되돌리기</button>`);
    return frame({ ...this, inName: '입력 : 성과 데이터 (샘플)' }, left, r);
  },
  on(e, s) {
    if (e.type === 'change' && e.target.dataset.i) { s.v[+e.target.dataset.i] = parseFloat(e.target.value); return e.target.id; }
    const a = e.type === 'click' && e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'run') s.run = 1;
    if (a.dataset.a === 'fix') s.v = this.rows().map(r => +this.calc(r).p.toFixed(1));
    if (a.dataset.a === 'reset') Object.assign(s, this.init(), { run: 1 });
    return 1;
  } };

/* 5. 인보이스 */
DEMOS.invoice = { tab: '인보이스 정산', title: '월 인보이스 정산', sub: '인보이스를 검산한 뒤 정산표, 파일명, 공지, 기안, 메일을 한 번에 만듭니다. 문제가 남아 있으면 다음으로 넘어가지 않습니다.',
  init() { return { run: 0, fix: 0, team: '', tab: 0 }; },
  base: [['A-01','가 광고주',7000000,700000,7700000,'1팀'],['A-02','나 광고주',3250400,325040,3575440,'2팀'],['A-03','다 광고주',12480000,1248000,13728000,'다른 사업부'],['A-04','라 광고주',-18500,-1850,-20350,'1팀'],['A-05','마 광고주',5610000,561000,6117000,'2팀'],['A-06','바 광고주',2400000,240000,2640000,'']],
  ym() { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return d; },
  view(s) {
    const d = this.ym(), m = d.getMonth() + 1, ym = String(d.getFullYear()).slice(2) + pad(m);
    const R = this.base.map((r, i) => { const x = [...r]; if (i === 4 && s.fix) x[4] = 6171000; if (i === 5) x[5] = s.team; return x; });
    const left = `<div class="files">${R.map(r => `<div><strong>invoice_${r[0]}.pdf</strong><small>${r[1]}, 합계 ${won(r[4])}원</small></div>`).join('')}</div>`;
    if (!s.run) return frame({ ...this, inName: '입력 : PDF 6건 (샘플)' }, left, '<h4>인보이스 6건을 읽고 검산할까요?</h4><p>공급가액, 부가세, 합계를 뽑아 서로 맞는지 계산합니다.</p><button class="btn" data-a="run">정산 시작</button>');
    const bad = R.filter(r => r[2] + r[3] !== r[4]), open = bad.length || !s.team, sum = k => R.reduce((a, r) => a + r[k], 0);
    const rows = R.map(r => { const e = r[2] + r[3] !== r[4]; return { cls: e || !r[5] ? 'warn' : '', c: [r[0], r[1], won(r[2]), won(r[3]), won(r[4]), r[5] || '미분류'] }; });
    const T = table(['번호','계정','공급가액','부가세','합계','담당'], rows, ['합계', `${R.length}건`, won(sum(2)), won(sum(3)), won(sum(4)), '']);
    let r;
    if (open) r = `<h4>확인할 것 ${(bad.length ? 1 : 0) + (s.team ? 0 : 1)}건</h4>${bad.length ? `<div class="alert"><strong>A-05 합계 불일치</strong><p>공급가액과 부가세를 더하면 6,171,000원인데 6,117,000원으로 읽음. 차이 54,000원.</p><button class="btn small" data-a="fix">원본 다시 읽기</button></div>` : '<p class="good">A-05 다시 읽음 : 6,171,000원, 검산 일치</p>'}${s.team ? '' : `<div class="alert"><strong>A-06 처음 보는 계정</strong><p>담당을 정해야 파일명과 메일 수신처를 만들 수 있습니다.</p><label class="fld">담당<select id="team"><option value="">선택</option><option>1팀</option><option>2팀</option><option>다른 사업부</option></select></label></div>`}<div class="wide">${T}</div>`;
    else {
      const ext = R.filter(r => r[5] === '다른 사업부'), t = s.tab;
      const due = new Date(d.getFullYear(), d.getMonth() + 2, 0);
      const body = [
        `<div class="wide">${T}</div>`,
        `<ul class="mono">${R.map(r => `<li>구글애즈_${r[5] === '다른 사업부' ? '' : r[5]}_${r[1].replace(/ /g, '')}_${ym}.pdf</li>`).join('')}</ul><p class="note">다른 사업부 건은 팀 자리를 비워 한눈에 구분합니다.</p>`,
        `<div class="paper"><p><b>${m}월 구글 인보이스 정산 공유</b></p><p>광고주 ${R.length}건, 합계 ${won(sum(4))}원 (공급가액 ${won(sum(2))}원, 부가세 ${won(sum(3))}원)</p><p>지출 예정일 ${md(due)}</p><p>신규 광고주 : 바 광고주</p></div>`,
        `<div class="paper"><p><b>지출기안 : ${m}월 매체비(구글)</b></p><p>1. 개요 : ${m}월 집행 매체비 지출</p><p>2. 내용 : 광고주 ${R.length}건, ${won(sum(4))}원 (부가세 포함)</p><p>3. 특이 사항 : 라 광고주 환불 ${won(-R[3][4])}원 반영</p><p>4. 결제 : ${md(due)}, 계좌 이체</p></div>`,
        ext.map(r => `<div class="paper"><p><b>받는 사람 : ${r[1]} 담당 사업부</b></p><p>${m}월 집행된 구글 매체비 내역 공유드립니다.</p><p>공급가액 ${won(r[2])}원</p><p>확인 부탁드립니다.</p></div>`).join('')][t];
      r = `<p class="good">검산 일치 : 6건 모두 공급가액과 부가세의 합이 합계와 같음</p><div class="subtabs">${['정산표','파일명','공지','지출기안',`메일 ${ext.length}통`].map((x, i) => `<button data-t="${i}" id="t${i}" aria-pressed="${i === t}">${x}</button>`).join('')}</div>${body}<p class="note">초안까지만 만듭니다. 상신과 메일 발송은 담당자가 확인한 뒤 직접 합니다.</p><button class="ghost" data-a="reset">처음부터 다시</button>`;
    }
    return frame({ ...this, inName: '입력 : PDF 6건 (샘플)' }, left, r);
  },
  on(e, s) {
    if (e.type === 'change' && e.target.id === 'team') { s.team = e.target.value; return 1; }
    if (e.type !== 'click') return;
    const t = e.target.closest('[data-t]'); if (t) { s.tab = +t.dataset.t; return t.id; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'run') s.run = 1; if (a.dataset.a === 'fix') s.fix = 1; if (a.dataset.a === 'reset') Object.assign(s, this.init());
    return 1;
  } };

/* 입력을 바꾸면 #live 영역만 다시 그리는 데모 공통 처리 */
const live = (d, s, focus) => { $('#live').innerHTML = d.live(s); if (focus) document.getElementById(focus)?.focus({ preventScroll: true }); };
const range = (id, label, v, min, max, step, unit) => `<label class="rng" for="${id}"><span>${label}</span><output id="${id}-o">${v}${unit}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}" data-u="${unit}"></label>`;
const showOut = el => { const o = document.getElementById(el.id + '-o'); if (o) o.textContent = el.value + el.dataset.u; };

const eok = m => m >= 1e4 ? `${+(m / 1e4).toFixed(2)}억 원` : `${won(m)}만 원`;
/* 6. 입찰 공고 선별 */
DEMOS.bid = { tab: '입찰 공고 선별', title: '입찰 공고 선별', sub: '스킬과 함께 쓰는 영업 파이프라인 도구입니다. 우리 팀 기준을 바꾸면 공고 12건의 판정과 수주 시 수수료이 다시 계산됩니다.',
  scopes: ['퍼포먼스','브랜드 캠페인','영상 제작','오프라인 행사'],
  list: [['가 공공기관 온라인 홍보','퍼포먼스',5,12],['나 은행 앱 가입 캠페인','퍼포먼스',12,9],['다 지자체 축제 운영','오프라인 행사',3,15],['라 보험사 다이렉트 광고','퍼포먼스',20,4],['마 협회 홍보 영상','영상 제작',1.5,10],['바 식품 신제품 출시','브랜드 캠페인',8,14],['사 교육 플랫폼 회원 모집','퍼포먼스',2,11],['아 병원 검색 광고','퍼포먼스',0.6,7],['자 관광 해외 홍보','브랜드 캠페인',15,3],['차 재단 기부 캠페인','퍼포먼스',6,18],['카 박람회 부스 운영','오프라인 행사',4,2],['타 가전 온라인몰 광고','퍼포먼스',9,8]],
  init() { return { sc: new Set([0]), min: 2, day: 7, fee: 10, go: new Set([1]) }; },
  judge(r, s) { const f = []; if (!s.sc.has(this.scopes.indexOf(r[1]))) f.push('업무 범위 밖'); if (r[2] < s.min) f.push(`예산 ${s.min}억 원 미만`); if (r[3] < s.day) f.push(`준비 기간 ${r[3]}일`); return f; },
  view(s) { return frame({ ...this, inName: '우리 팀의 선별 기준' }, `<div class="ctl"><fieldset><legend>맡을 수 있는 업무</legend>${this.scopes.map((x, i) => `<label class="ck"><input type="checkbox" id="sc${i}" ${s.sc.has(i) ? 'checked' : ''}>${x}</label>`).join('')}</fieldset>${range('min', '최소 예산', s.min, 0.5, 10, 0.5, '억 원')}${range('day', '최소 준비 기간', s.day, 1, 14, 1, '일')}${range('fee', '대행 수수료율', s.fee, 5, 20, 1, '%')}</div><p class="note">공고와 금액은 모두 샘플입니다.</p>`, `<div id="live">${this.live(s)}</div>`); },
  live(s) {
    const L = this.list.map((r, i) => ({ r, i, f: this.judge(r, s) })), G = [L.filter(x => !x.f.length), L.filter(x => x.f.length === 1), L.filter(x => x.f.length > 1)];
    const rev = x => x.r[2] * 1e4 * s.fee / 100, go = G[0].filter(x => s.go.has(x.i)), sum = a => eok(a.reduce((t, x) => t + rev(x), 0));
    return `<dl class="nums"><div><dt>적합</dt><dd>${G[0].length}건</dd></div><div><dt>검토</dt><dd>${G[1].length}건</dd></div><div><dt>제외</dt><dd>${G[2].length}건</dd></div><div><dt>참여 결정 ${go.length}건의 수주 시 수수료</dt><dd>${sum(go)}</dd></div></dl>
    <h4>적합 : 참여할 공고를 골라 주세요</h4>${G[0].length ? `<div class="bids">${G[0].sort((a, b) => a.r[3] - b.r[3]).map(x => `<button id="go${x.i}" data-bid="${x.i}" aria-pressed="${s.go.has(x.i)}"><strong>${x.r[0]}</strong><span>예산 ${x.r[2]}억 원, 마감 ${x.r[3]}일 전</span><em>수주 시 수수료 ${eok(rev(x))}</em></button>`).join('')}</div>` : '<p class="bad">기준에 맞는 공고가 없습니다. 기준을 조금 넓혀 보세요.</p>'}
    ${G[1].length ? `<h4>검토 : 한 가지만 기준에서 벗어남</h4><ul class="plain">${G[1].map(x => `<li><strong>${x.r[0]}</strong><span>${x.f[0]}</span></li>`).join('')}</ul>` : ''}`; },
  on(e, s) {
    if (e.type === 'input') { const t = e.target; if (t.id.startsWith('sc')) { const i = +t.id.slice(2); t.checked ? s.sc.add(i) : s.sc.delete(i); } else if (t.type === 'range') { s[t.id] = +t.value; showOut(t); } live(this, s); }
    const b = e.type === 'click' && e.target.closest('[data-bid]'); if (b) { const i = +b.dataset.bid; s.go.has(i) ? s.go.delete(i) : s.go.add(i); live(this, s, b.id); }
  } };

/* 7. 제안서 템플릿 */
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const mix = (h, t, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - p) + parseInt(t.slice(i, i + 2), 16) * p).toString(16).padStart(2, '0')).join('');
DEMOS.deck = { tab: '제안서 템플릿', title: '제안서 템플릿 제작', sub: '광고주 이름과 대표색을 넣으면 장표 4종에 바로 적용됩니다. 글자가 읽히는지도 함께 계산합니다.',
  preset: ['#0b5bd3','#e8543f','#ffd23f','#1f7a4d','#5b3fa8'],
  init() { return { c: '#0b5bd3', n: 'A 가전', k: '퍼포먼스마케팅' }; },
  view(s) { return frame({ ...this, inName: '입력 : 광고주 정보' }, `<div class="ctl"><label class="txt">광고주 이름<input id="n" maxlength="14" value="${esc(s.n)}"></label><label class="txt">제안 업무<input id="k" maxlength="16" value="${esc(s.k)}"></label><label class="txt">대표색<input type="color" id="c" value="${s.c}"></label><div class="sw" role="group" aria-label="대표색 예시">${this.preset.map(p => `<button data-c="${p}" style="background:${p}" aria-label="대표색 ${p}"></button>`).join('')}</div></div>`, `<div id="live">${this.live(s)}</div>`); },
  live(s) {
    const L = lum(s.c), w = 1.05 / (L + .05), k = (L + .05) / (lum('#1a1f1f') + .05), fg = w >= 4.5 || w >= k ? '#ffffff' : '#1a1f1f', best = Math.max(fg === '#ffffff' ? w : k, 1);
    const dark = mix(s.c, '#0c1010', .82), tint = mix(s.c, '#ffffff', .88), onD = mix(s.c, '#ffffff', .55), onW = 1.05 / (L + .05) >= 4.5 ? s.c : mix(s.c, '#000000', .55);
    const d = new Date(), y = d.getFullYear() + (d.getMonth() >= 9 ? 1 : 0), n = esc(s.n || '광고주'), job = esc(s.k || '마케팅');
    return `<div class="deck" style="--c:${s.c};--fg:${fg};--dark:${dark};--tint:${tint};--od:${onD};--ow:${onW}">
    <figure><div class="sl cover"><small>${n}</small><b>${y}년 ${job} 제안서</b><i></i></div><figcaption>표지</figcaption></figure>
    <figure><div class="sl talk"><small>1. 고객 분석</small><b>상담 신청은 늘었는데<br>계약은 그대로인 이유</b><u></u></div><figcaption>대화형 장표</figcaption></figure>
    <figure><div class="sl plain-s"><small>2. 매체 운영안</small><b>매체별 역할과 예산 배분</b><div class="tb"><span>매체</span><span>역할</span><span>비중</span><span>검색 광고</span><span>신청 확보</span><span>50%</span><span>피드 광고</span><span>신규 유입</span><span>30%</span><span>영상 광고</span><span>관심 형성</span><span>20%</span></div></div><figcaption>일반형 장표 : 표</figcaption></figure>
    <figure><div class="sl plain-s"><small>3. 추진 일정</small><b>월별 상담 신청 목표</b><div class="bars">${[38, 52, 70, 100].map((h, i) => `<span style="height:${h}%"><em>${i + 1}월</em></span>`).join('')}</div></div><figcaption>일반형 장표 : 그래프</figcaption></figure></div>
    <p class="${best >= 4.5 ? 'good' : 'bad'}">대표색 위 글자는 ${fg === '#ffffff' ? '흰색' : '검정색'}으로 적용. 명도 대비 ${best.toFixed(1)}:1${best >= 4.5 ? ', 읽기 기준 4.5:1 충족' : ', 큰 제목에만 사용 권장'}${onW !== s.c ? '. 흰 바탕의 글자는 더 진한 색으로 조정' : ''}</p><p class="note">장표 문구와 수치는 샘플입니다. 실제 스킬은 편집 가능한 PPT 파일로 만듭니다.</p>`; },
  on(e, s) {
    if (e.type === 'input') { s[e.target.id] = e.target.value; live(this, s); }
    const b = e.type === 'click' && e.target.closest('[data-c]'); if (b) { s.c = $('#c').value = b.dataset.c; live(this, s); }
  } };

/* 8. 카드뉴스 */
DEMOS.card = { tab: '카드뉴스', title: '카드뉴스 9장 제작', sub: '분석 내용 세 줄을 9장으로 나눕니다. 회사명처럼 밖으로 나가면 안 되는 이름은 카드에서 자동으로 뺍니다.',
  init() { return { t: '광고 리포트, 이 세 줄부터 보세요', a: ['증감률 옆에 금액 적기', '소재와 전체 성과 나누기', '숫자 다음에 할 일 적기'], b: ['20% 올랐다는 말에는 얼마가 얼마로 바뀌었는지 함께 적습니다', '소재 하나의 성과를 샘플컴퍼니 전체 성과로 쓰지 않습니다', '현황, 이유, 다음 행동 순서로 한 문장씩 적습니다'], ban: '샘플컴퍼니' }; },
  view(s) { return frame({ ...this, inName: '입력 : 분석 내용' }, `<div class="ctl"><label class="txt">주제<input id="ct" maxlength="30" value="${esc(s.t)}"></label>${s.a.map((x, i) => `<label class="txt">내용 ${i + 1}<input id="ca${i}" maxlength="24" value="${esc(x)}"><textarea id="cb${i}" rows="2" maxlength="70" aria-label="내용 ${i + 1} 설명">${esc(s.b[i])}</textarea></label>`).join('')}<label class="txt">노출하면 안 되는 이름<input id="cx" maxlength="20" value="${esc(s.ban)}"></label></div>`, `<div id="live">${this.live(s)}</div>`); },
  live(s) {
    const ban = s.ban.trim(), all = [s.t, ...s.a, ...s.b].join('\n'), n = ban ? all.split(ban).length - 1 : 0;
    const c = x => esc((ban ? x.split(ban).join('') : x).replace(/\s+/g, ' ').trim() || '내용을 입력해 주세요');
    const cards = [['k0', '', c(s.t)], ['k1', '오늘 볼 세 가지', `<ol>${s.a.map(x => `<li>${c(x)}</li>`).join('')}</ol>`], ...s.a.flatMap((x, i) => [['k2', `${i + 1}번째`, c(x)], ['k3', '이렇게 해보세요', c(s.b[i])]]), ['k0', '', '저장해 두고<br>다음 업무에 써 보세요']];
    return `${n ? `<p class="bad">"${esc(ban)}" ${n}곳을 찾아 카드에서 뺐습니다.</p>` : '<p class="good">노출하면 안 되는 이름 없음</p>'}<div class="cards">${cards.map((k, i) => `<div class="${k[0]}"><small>${k[1]}</small><b>${k[2]}</b><em>${i + 1}/9</em></div>`).join('')}</div>`; },
  on(e, s) { if (e.type !== 'input') return; const t = e.target, i = t.id; if (i === 'ct') s.t = t.value; else if (i === 'cx') s.ban = t.value; else if (i[1] === 'a') s.a[+i[2]] = t.value; else if (i[1] === 'b') s.b[+i[2]] = t.value; live(this, s); } };

/* 9. 리더 회의 */
DEMOS.lead = { tab: '리더 회의 안건', title: '리더 회의 안건 정리', sub: '광고주별 상태를 정해진 기준으로 판정하고, 리더가 결정할 안건만 따로 뽑습니다. 달성률을 움직여 보세요.',
  cl: ['가 보험','나 커머스','다 교육','라 가전','마 앱 서비스'],
  init() { return { p: [102, 91, 97, 74, 98], w: new Set([2]) }; },
  st(s, i) { return s.p[i] < 80 ? 2 : s.p[i] < 95 || s.w.has(i) ? 1 : 0; },
  view(s) { return frame({ ...this, inName: '입력 : 목표 달성률과 특이 사항 (샘플)' }, `<div class="ctl">${this.cl.map((x, i) => `<div class="clt">${range('p' + i, x, s.p[i], 50, 130, 1, '%')}<label class="ck"><input type="checkbox" id="w${i}" ${s.w.has(i) ? 'checked' : ''}>광고주 불만 접수</label></div>`).join('')}</div>`, `<div id="live">${this.live(s)}</div>`); },
  live(s) {
    const N = ['정상', '주의', '위험'], X = this.cl.map((n, i) => ({ n, i, k: this.st(s, i), p: s.p[i], w: s.w.has(i) })).sort((a, b) => b.k - a.k || a.p - b.p), D = X.filter(x => x.k);
    const q = x => x.k === 2 ? [`목표를 ${100 - x.p}%p 밑도는 상황, 운영안을 바꿀 것인가`, '예산을 성과 매체로 재배분', '광고주와 목표 재협의', `예산 재배분 먼저, 2주 뒤에도 80%를 못 넘으면 목표 재협의${x.w ? '. 불만이 접수됐으니 리더가 미팅에 동석' : ''}`] : x.w ? ['접수된 불만에 리더가 직접 대응할 것인가', '리더 동석 미팅', '담당 팀장이 대응하고 결과 보고', '리더 동석 미팅. 이탈로 번지기 전에 원인 확인'] : [`목표까지 ${100 - x.p}%p 부족, 추가 지원이 필요한가`, '소재 제작 인력 1주 지원', '현재 인력으로 유지', '소재 지원 후 다음 주 회의에서 재확인'];
    return `<div class="sig">${X.map(x => `<div class="s${x.k}"><strong>${x.n}</strong><b>${x.p}%</b><span>${N[x.k]}</span></div>`).join('')}</div><p class="note">95% 이상 정상, 80% 이상 95% 미만 또는 불만 접수 시 주의, 80% 미만 위험</p>
    <h4>${D.length ? `리더가 결정할 안건 ${D.length}건` : '결정할 안건 없음'}</h4>${D.length ? D.map(x => { const a = q(x); return `<div class="paper ag"><p><b>${x.n} : ${a[0]}</b></p><p>1안 ${a[1]}<br>2안 ${a[2]}</p><p class="rec"><b>권고</b> ${a[3]}</p></div>`; }).join('') : '<p class="good">모든 광고주가 정상입니다. 공유 사항만 확인하고 회의를 마칩니다.</p>'}`; },
  on(e, s) { if (e.type !== 'input') return; const t = e.target, i = +t.id.slice(1); if (t.type === 'range') { s.p[i] = +t.value; showOut(t); } else t.checked ? s.w.add(i) : s.w.delete(i); live(this, s); } };

/* 10. 계약 검토 */
DEMOS.contract = { tab: '계약 검토', title: '계약 검토 요청', sub: '계약서에서 확인이 필요한 조항을 찾아 담당자별로 나누고, 검토 요청 메일까지 씁니다.',
  cls: [['제3조 업무 범위','을은 검색 광고와 배너 광고의 운영을 맡는다.'],['제5조 대금 지급','갑은 정산서를 받은 날부터 90일 이내에 대금을 지급한다.','정산','지급 기한 90일. 자금 일정과 맞는지, 거래 유형별 지급 기한은 담당자에게 확인'],['제7조 재위탁','을은 갑의 서면 동의 없이 업무를 재위탁할 수 없다.','하도급','소재 제작을 외부에 맡길 경우 사전 동의 절차 필요'],['제9조 손해배상','을은 업무와 관련해 발생한 모든 손해를 배상한다.','일반 조항','배상 한도가 없음. 한도 설정이 가능한지 확인'],['제10조 계약 기간','만료 1개월 전까지 서면 통지가 없으면 1년 연장한다.','일반 조항','자동 연장 조항. 통지 기한 관리 필요'],['제12조 결과물 권리','제작물의 모든 권리는 제작과 동시에 갑에게 귀속한다.','일반 조항','채택되지 않은 시안까지 포함되는지 불명확']],
  who: { '일반 조항': '법무 담당', '하도급': '하도급 담당', '정산': '재무 담당' },
  init() { const d = new Date(); d.setDate(d.getDate() + 5); while (d.getDay() % 6 === 0) d.setDate(d.getDate() + 1); return { run: 0, on: new Set([1, 2, 3, 4, 5]), due: iso(d) }; },
  view(s) {
    const left = `<div class="paper doc2">${this.cls.map((c, i) => `<p class="${s.run && c[2] ? (s.on.has(i) ? 'risk' : 'off') : ''}"><b>${c[0]}</b><br>${c[1]}</p>`).join('')}</div>`;
    if (!s.run) return frame({ ...this, inName: '입력 : 광고 대행 계약서 (샘플)' }, left, '<h4>확인이 필요한 조항을 찾아볼까요?</h4><p>계약서에 적힌 내용만 다룹니다. 없는 내용을 더하거나 조항을 직접 고치지 않습니다.</p><button class="btn" data-a="run">계약서 검토하기</button>');
    const R = this.cls.map((c, i) => [c, i]).filter(x => x[0][2]), G = Object.keys(this.who).map(k => [k, R.filter(([c, i]) => c[2] === k && s.on.has(i))]).filter(g => g[1].length), d = new Date(s.due + 'T00:00');
    return frame({ ...this, inName: '입력 : 광고 대행 계약서 (샘플)' }, left, `<h4>확인할 조항 ${R.length}건</h4><div class="facts tight">${R.map(([c, i]) => `<label><input type="checkbox" id="k${i}" data-k="${i}" ${s.on.has(i) ? 'checked' : ''}><span><strong>${c[0]} <i class="tag">${this.who[c[2]]}</i></strong><small>${c[3]}</small></span></label>`).join('')}</div><label class="fld">희망 회신일<input type="date" id="cd" value="${s.due}"></label>
    <h4>검토 요청 메일 초안</h4>${G.length ? `<div class="paper mail"><p><b>제목 : [검토 요청] 광고 대행 계약서 확인 요청</b></p><p>안녕하세요. 신규 광고 대행 계약서 검토를 요청드립니다.</p>${G.map(([k, a]) => `<p><b>${this.who[k]}</b></p><ul>${a.map(([c]) => `<li>${c[0]} : ${c[3]}</li>`).join('')}</ul>`).join('')}<p>${isNaN(d) ? '회신일을 정해 주세요.' : md(d) + '까지 회신 부탁드립니다.'}</p></div><p class="note">발송은 담당자가 내용을 확인한 뒤 직접 합니다.</p>` : '<p class="bad">요청할 조항을 1건 이상 골라 주세요.</p>'}`);
  },
  on(e, s) {
    if (e.type === 'change' && e.target.dataset.k) { const i = +e.target.dataset.k; e.target.checked ? s.on.add(i) : s.on.delete(i); return 'k' + i; }
    if (e.type === 'change' && e.target.id === 'cd') { s.due = e.target.value; return 'cd'; }
    if (e.type === 'click' && e.target.closest('[data-a=run]')) { s.run = 1; return 1; }
  } };

DEMOS.geo={tab:'GEO 진단',title:'AI 답변에서 브랜드가 보이는 지점',sub:'아웃도어 브랜드의 과거 진단에서 질문 유형별로 살펴본 내용입니다. 분야를 바꾸면 확인할 공식 자료가 달라집니다.',
 init(){return {i:0}},
 data:[['등산화','가성비가 좋은 입문용 등산화는?','가격대와 지형별 추천 기준','경사와 노면에 맞는 밑창을 기준으로 후보를 비교합니다.'],['배낭','백패킹 배낭은 몇 리터가 적당할까?','용량, 자체 무게, 보증 범위','일정과 짐의 무게에 따라 용량을 고르는 표를 제안합니다.'],['사후관리','사용 중 파손되면 어떻게 수선할까?','보증 기간과 유상 수선 조건','부품별 수선 가능 범위와 접수 절차를 묶습니다.']],
 view(s){const r=this.data[s.i];return frame({...this,inName:'질문 유형 · 재구성'},`<div class="choices">${this.data.map(([n,q],i)=>`<button data-geo="${i}" aria-pressed="${i===s.i}"><strong>${n}</strong><span>${q}</span></button>`).join('')}</div>`,`<h4>${r[1]}</h4><p>2026.09.01 진단에서 브랜드 언급이 드문 주제였습니다.</p><div class="paper"><b>확인할 정보</b><p>${r[2]}</p></div><div class="paper"><b>공식 콘텐츠 개선안</b><p>${r[3]}</p></div><button class="btn" data-open="geo">플랫폼별 관측값 보기</button>`)},
 on(e,s){const b=e.target.closest('[data-geo]');if(e.type==='click'&&b){s.i=+b.dataset.geo;return 1}}
};
DEMOS.insight={tab:'광고주 분석',title:'광고주 분석과 메시지 가설',sub:'기존 분석 도구에 가상 상품 두 개를 넣어 얻은 결과입니다. 상품별로 고객에게 보여줄 근거를 골라 보세요.',
 init(){return {i:0,proof:false}},
 view(s){const [n,p,g,d,cta,q]=pitches[s.i];return frame({...this,inName:'분석할 상품'},`<div class="choices">${pitches.map(([k,v,h],i)=>`<button aria-pressed="${s.i===i}" data-product="${i}"><strong>${k}</strong><span>${v} · ${h}</span></button>`).join('')}</div><label class="ck"><input type="checkbox" id="confirmProof" ${s.proof?'checked':''}>${d} 확인</label>`,`<h4>${n} · ${g}</h4><p>${q}</p><div class="paper"><b>${s.proof?'메시지 가설':'확인 대기'}</b><p>${s.proof?['집에서 놓친 위험은 없을까요? 전문가와 함께 확인해 보세요.','다음 주 출근 일정에 맞춰 아침 메뉴와 배송일을 골라 보세요.'][s.i]:d+'에 관한 자료를 확인한 뒤 문구에 반영합니다.'}</p></div><p class="note">권장 행동 · ${cta}</p>`)},
 on(e,s){const b=e.target.closest('[data-product]');if(b&&e.type==='click'){s.i=+b.dataset.product;s.proof=false;return 1}if(e.type==='change'&&e.target.id==='confirmProof'){s.proof=e.target.checked;return 'confirmProof'}}
};

const GROUPS=[['기획·제작',['bid','insight','proposal','rfp','deck','card']],['분석·운영',['geo','comment','lead','chat','contract','invoice']]];
const KEYS=GROUPS.flatMap(g=>g[1]),ST={};
let cur='bid';
function paint(focus) {
  $('#tabs').innerHTML = GROUPS.map(g => `<div role="presentation"><span>${g[0]}</span><div role="presentation">${g[1].map(k => `<button role="tab" id="tab-${k}" aria-controls="stage" aria-selected="${k === cur}" tabindex="${k === cur ? 0 : -1}" data-k="${k}">${DEMOS[k].tab}</button>`).join('')}</div></div>`).join('');
  const s = ST[cur] ||= DEMOS[cur].init(), c0 = $('.chat')?.scrollTop;
  $('#stage').innerHTML = DEMOS[cur].view(s); $('#stage').setAttribute('aria-labelledby', 'tab-' + cur);
  if (c0 && $('.chat')) $('.chat').scrollTop = c0;
  DEMOS[cur].after?.(s);
  if (typeof focus === 'string') document.getElementById(focus)?.focus({ preventScroll: true });
}
function openDemo(k, go) { cur = k; paint(); if (go) { $('#demo').scrollIntoView(); $('#stage').focus({ preventScroll: true }); } }
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) { openDemo(b.dataset.k); $('#tab-' + cur).focus({ preventScroll: true }); } };
$('#tabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { openDemo(KEYS[(KEYS.indexOf(cur) + d + KEYS.length) % KEYS.length]); $('#tab-' + cur).focus(); } };
for (const t of ['click', 'change', 'input']) $('#stage').addEventListener(t, e => { const f = DEMOS[cur].on(e, ST[cur]); if (f) { paint(f); if (f === 1 && innerWidth < 860) $('.out').scrollIntoView({ block: 'start' }); } });

paint();

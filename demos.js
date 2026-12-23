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
    { n: '상담 신청 과정 단축', need: 1, why: '입력 항목이 경쟁사보다 5개 많음', msg: '이름과 연락처만 남기세요', idea: '신청 화면을 첫 장면에 그대로 보여주는 소재', cut: ['퇴근길, 휴대폰으로 신청 화면을 여는 장면', '이름과 연락처만 넣고 신청을 마치는 장면', '다음 날 상담 전화를 받는 장면'], toc: ['신청 화면 이탈 구간 분석', '입력 항목 11개에서 6개로 축소', '신청 완료 기준 매체 운영안'], main: '상담 신청 입력 항목 11개에서 6개로 축소', body: '경쟁 3사 평균 6개, 우리 화면 11개 (신청 화면 직접 확인)' },
    { n: '브랜드 검색 밖 고객 확보', need: 0, why: '신청의 62%가 이미 브랜드를 아는 고객', msg: '공기청정기, 사지 말고 관리받으세요', idea: '구매와 렌탈의 차이를 상황별로 비교하는 소재', cut: ['미세먼지 예보를 확인하는 장면', '구매와 렌탈 비용을 비교하는 장면', '방문 관리 기사가 필터를 바꾸는 장면'], toc: ['브랜드 검색에 몰린 유입 구조', '비교 검색어와 생활 상황별 매체 배치', '신규 고객 기준 성과 측정안'], main: '상담 신청 62%가 브랜드 검색에 집중', body: '브랜드를 모르는 고객 대상 검색어와 지면 확대 (광고주 리포트, 최근 3개월)' },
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
      r = `<h4>4~8단계 : 정한 방향으로 만든 초안</h4><dl class="draft"><div><dt>방향</dt><dd>${D.n}</dd></div><div><dt>메시지</dt><dd class="big">${D.msg}</dd></div><div><dt>소재</dt><dd>${D.idea}</dd></div><div><dt>콘티</dt><dd><ol>${D.cut.map(c => `<li>${c}</li>`).join('')}</ol></dd></div><div><dt>목차</dt><dd><ol>${D.toc.map(c => `<li>${c}</li>`).join('')}</ol></dd></div></dl>
      <h4>장표 원고와 문체 검수</h4><p>문장을 고치면 바로 다시 검사합니다. 끝을 "~입니다"로 바꿔 보세요.</p><textarea id="txt" rows="4" aria-label="장표 원고">${esc(s.text)}</textarea><div id="chk">${bad}</div>`;
    }
    return frame({ ...this, inName: '입력 : 제안 요청서' }, left, r);
  },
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
    if (e.type === 'input' && e.target.id === 'txt') { s.text = e.target.value; $('#chk').innerHTML = this.check(s.text); return; }
    if (e.type !== 'click' || !a || a.disabled) return;
    if (a.dataset.d) { s.dir = +a.dataset.d; const D = this.dirs[s.dir]; s.text = D.main + '\n' + D.body; s.step = 8; return 1; }
    if (a.dataset.a === 'type') s.step = 1;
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

const KEYS = Object.keys(DEMOS), ST = {};
let cur = 'comment';
function paint(focus) {
  $('#tabs').innerHTML = KEYS.map(k => `<button role="tab" id="tab-${k}" aria-controls="stage" aria-selected="${k === cur}" tabindex="${k === cur ? 0 : -1}" data-k="${k}">${DEMOS[k].tab}</button>`).join('');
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
if (KEYS.includes(location.hash.slice(1))) cur = location.hash.slice(1); else cur = 'proposal';
paint();

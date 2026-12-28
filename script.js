const $ = id => document.getElementById(id);
const PLAY_SVG = '<img class="fig-play" src="play-icon.svg" alt="">';
let config = {};
const key = 'gz-dream-v7';
const labels = { title: '사이트 제목', name: '이름', username: '아이디', bio: '소개', type: '드림 유형', interaction: '교류', before: '팔로우 전', nameJ: '죠셉 이름', nameG: '교자 이름', statusJ: '죠셉 상태 메시지', statusG: '교자 상태 메시지', memoAuthor: '메모 작성자', photoCredit: '사진 크레딧', memo: '메모', start: '시작 날짜', banner: '배너 이미지 경로', avatarJ: '메인 프로필 사진 경로', messageAvatarJ: '죠셉 프로필 사진 경로', avatarG: '교자 프로필 사진 경로', commission: '대표 커미션 이미지', ytPlaylist: '유튜브뮤직 플레이리스트 링크 (비우면 아래 음악 파일 사용)' };
// Display the supplied dumpling artwork inline, without changing saved Unicode text.
function setDreamText(el, value) {
    const str = String(value ?? '');
    if (!str.includes('🥟')) { el.textContent = str; return; }
    const parts = str.split(/🥟[\uFE0E\uFE0F]?/u);
    const fragment = document.createDocumentFragment();
    parts.forEach((part, i) => {
        if (i) {
            const emoji = document.createElement('img');
            emoji.className = 'dream-inline-emoji';
            emoji.src = './emoji-dumpling.webp?v=2';
            emoji.alt = '🥟';
            emoji.draggable = false;
            emoji.addEventListener('error', () => emoji.replaceWith(document.createTextNode('🥟')), {once:true});
            fragment.append(emoji);
        }
        if (part) fragment.append(document.createTextNode(part));
    });
    el.replaceChildren(fragment);
}
function apply() { document.querySelectorAll('[data-key]').forEach(e => { const v = config[e.dataset.key] || ''; if (e.dataset.key === 'name' && v === '★') {
    e.innerHTML = '<img class="fig-star" src="profile-star.svg" alt="">';
    e.setAttribute('aria-label', v);
}
else {
    setDreamText(e, v);
    e.removeAttribute('aria-label');
} }); document.title = config.title; renderTypography(); updateBanner(); for (const [id, source] of Object.entries({ mainAvatar: 'avatarJ', avatarJ: 'messageAvatarJ', avatarG: 'avatarG' })) {
    const e = $(id);
    e.style.backgroundImage = config[source] ? `url(${JSON.stringify(config[source])})` : '';
    e.style.color = config[source] ? 'transparent' : '';
} for (const [id, card, name, fallback] of [['avatarJ', 'josephProfile', config.nameJ, 'Joseph'], ['avatarG', 'gyozaProfile', config.nameG, 'Gyoza']]) { $(id).setAttribute('aria-label', name || fallback); $(card).setAttribute('aria-label', name || fallback); } renderPhotos(); renderArchive(); renderTicket(); $("travelWrap").hidden = !config.ticketVisible; renderMessages(); renderInfo(); renderMusic(); day(); }
function updateBanner() { const e = $('banner'); const source = (window.matchMedia('(max-width:600px)').matches && config.bannerMobile) || config.banner || config.bannerMobile; e.style.backgroundImage = source ? 'url(' + JSON.stringify(source) + ')' : ''; e.style.color = source ? 'transparent' : ''; e.classList.toggle('banner-gray', !!config.bannerGray); }
function day() { const now = new Date(Date.now() + 9 * 3600000); const a = new Date(config.start + 'T00:00:00Z'); const elapsed = Math.round((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - a.getTime()) / 86400000); const n = elapsed >= 0 ? elapsed + 1 : elapsed; drawDday(n); const since = 'since ' + (config.start || '').replaceAll('-', '.'); $('date').setAttribute('aria-label', since); if (config.start === '2026-11-01')
    $('date').innerHTML = '<img class="fig-since" src="since-date.svg" alt="">';
else
    $('date').textContent = since; celebrate(now, a, n); }
const FIG_DAY_GLYPHS = { "D": ["M73 0V1448H383Q513 1448 607.5 1361.5Q702 1275 753.0 1112.0Q804 949 804 726Q804 501 753.0 337.5Q702 174 606.5 87.0Q511 0 379 0ZM372 258Q498 258 561.0 372.0Q624 486 624 726Q624 964 561.0 1077.0Q498 1190 373 1190H253V258Z", 862], "+": ["M326 454H102V704H326V1078H476V704H701V454H476V80H326Z", 803], "0": ["M56 724Q56 959 98.0 1126.0Q140 1293 218.5 1380.5Q297 1468 405 1468Q513 1468 591.5 1380.5Q670 1293 712.0 1125.5Q754 958 754 724Q754 488 712.0 321.0Q670 154 592.0 67.0Q514 -20 405 -20Q297 -20 218.5 67.5Q140 155 98.0 322.0Q56 489 56 724ZM570 714Q570 963 526.5 1092.5Q483 1222 405 1222Q327 1222 284.0 1092.5Q241 963 241 714Q241 554 261.0 445.0Q281 336 318.0 282.0Q355 228 405 228Q456 228 492.5 282.0Q529 336 549.5 445.0Q570 554 570 714Z", 810], "1": ["M443 0H262V1162H257L58 954V1220L273 1448H443Z", 576], "2": ["M67 218 379 696Q425 770 450.5 819.0Q476 868 490.0 916.5Q504 965 504 1020Q504 1083 486.5 1130.0Q469 1177 437.5 1202.5Q406 1228 366 1228Q305 1228 268.5 1167.5Q232 1107 232 1004H60Q59 1144 98.0 1249.0Q137 1354 207.0 1411.0Q277 1468 368 1468Q460 1468 530.5 1413.5Q601 1359 639.5 1262.0Q678 1165 678 1040Q678 955 658.0 876.5Q638 798 589.5 701.5Q541 605 451 470L319 256V248H690V0H68Z", 750], "3": ["M59 408H241Q243 355 263.0 314.0Q283 273 316.5 250.5Q350 228 391 228Q434 228 468.0 253.5Q502 279 521.0 324.0Q540 369 539 426Q540 485 519.5 531.0Q499 577 462.0 602.5Q425 628 375 628H294V850H375Q417 850 450.0 874.0Q483 898 501.5 942.0Q520 986 520 1042Q520 1097 504.0 1139.0Q488 1181 459.0 1204.5Q430 1228 393 1228Q354 1228 322.0 1205.5Q290 1183 270.5 1141.5Q251 1100 250 1046H77Q78 1169 119.5 1265.0Q161 1361 232.5 1414.5Q304 1468 393 1468Q481 1468 550.0 1414.5Q619 1361 656.5 1267.5Q694 1174 694 1060Q694 981 673.5 916.5Q653 852 615.5 810.0Q578 768 529 754V742Q592 729 636.5 684.0Q681 639 704.0 567.5Q727 496 726 406Q727 284 683.5 186.5Q640 89 563.5 34.5Q487 -20 390 -20Q296 -20 221.5 34.5Q147 89 104.0 186.5Q61 284 59 408Z", 785], "4": ["M54 494 421 1448H648V498H758V256H648V0H476V256H54ZM479 498V1118H470L236 510V498Z", 807], "5": ["M71 408H246Q248 352 267.0 309.0Q286 266 318.0 242.0Q350 218 388 218Q432 218 467.0 250.5Q502 283 521.5 341.5Q541 400 541 474Q541 550 521.5 609.0Q502 668 466.0 701.5Q430 735 385 736Q288 736 249 614H85L132 1448H667V1202H281L257 836H264Q289 891 335.5 924.5Q382 958 438 958Q517 958 580.5 897.0Q644 836 680.5 727.5Q717 619 717 482Q717 337 675.5 223.0Q634 109 559.0 44.5Q484 -20 388 -20Q298 -20 226.5 35.0Q155 90 114.0 187.5Q73 285 71 408Z", 771], "6": ["M54 690Q54 931 98.0 1106.5Q142 1282 223.0 1375.0Q304 1468 412 1468Q497 1468 564.5 1413.0Q632 1358 673.5 1262.0Q715 1166 724 1046H546Q535 1123 499.5 1166.5Q464 1210 412 1210Q325 1210 278.5 1087.5Q232 965 230 748H239Q268 843 328.0 897.5Q388 952 461 952Q538 952 600.0 891.5Q662 831 697.5 724.5Q733 618 733 484Q733 339 692.0 224.5Q651 110 576.5 45.0Q502 -20 407 -20Q310 -20 230.5 49.5Q151 119 102.5 277.5Q54 436 54 690ZM558 476Q558 547 538.5 606.0Q519 665 484.0 699.5Q449 734 406 734Q362 734 326.0 699.5Q290 665 269.5 605.5Q249 546 248 476Q249 405 269.0 346.0Q289 287 324.5 252.5Q360 218 403 218Q447 218 482.5 252.0Q518 286 538.0 345.0Q558 404 558 476Z", 789], "7": ["M468 1192V1202H42V1448H655V1198L289 0H102Z", 707], "8": ["M54 390Q54 479 79.0 556.0Q104 633 148.5 683.5Q193 734 246 748V758Q200 773 164.0 818.5Q128 864 108.0 932.0Q88 1000 88 1078Q88 1190 127.5 1278.5Q167 1367 237.0 1417.5Q307 1468 395 1468Q482 1468 552.5 1417.5Q623 1367 663.0 1278.5Q703 1190 703 1078Q703 999 682.5 931.5Q662 864 626.0 818.5Q590 773 545 758V748Q598 734 641.5 683.5Q685 633 710.5 556.0Q736 479 736 390Q736 273 692.0 179.5Q648 86 570.5 33.0Q493 -20 395 -20Q297 -20 219.5 33.0Q142 86 98.0 179.5Q54 273 54 390ZM547 420Q547 482 527.5 532.0Q508 582 473.5 610.0Q439 638 395 638Q351 638 316.0 610.0Q281 582 261.5 532.0Q242 482 242 420Q242 359 261.0 311.0Q280 263 314.5 236.5Q349 210 395 210Q440 210 474.5 236.5Q509 263 528.0 311.0Q547 359 547 420ZM527 1048Q527 1103 510.0 1147.0Q493 1191 463.0 1215.5Q433 1240 395 1240Q356 1240 326.5 1216.0Q297 1192 280.5 1148.0Q264 1104 264 1048Q264 991 281.0 946.0Q298 901 327.5 875.5Q357 850 395 850Q433 850 463.0 875.5Q493 901 510.0 946.0Q527 991 527 1048Z", 791], "9": ["M735 762Q736 519 692.0 342.5Q648 166 567.5 73.0Q487 -20 378 -20Q292 -20 224.5 35.0Q157 90 116.0 187.5Q75 285 66 408H243Q254 328 289.5 283.0Q325 238 378 238Q466 238 512.5 361.0Q559 484 559 704H552Q521 608 461.5 554.0Q402 500 328 500Q252 500 189.5 560.0Q127 620 92.0 726.5Q57 833 56 966Q56 1110 97.0 1224.5Q138 1339 212.0 1403.5Q286 1468 382 1468Q479 1468 558.5 1398.5Q638 1329 686.5 1171.5Q735 1014 735 762ZM232 978Q232 906 251.5 847.0Q271 788 306.0 754.0Q341 720 385 720Q428 720 463.5 754.5Q499 789 520.0 848.0Q541 907 541 976Q540 1045 519.5 1103.5Q499 1162 464.0 1197.0Q429 1232 386 1232Q343 1232 308.0 1198.0Q273 1164 252.5 1106.0Q232 1048 232 978Z", 789], "-": ["M474 478H78V714H474Z", 552], "?": ["M336 856Q380 904 403.5 953.0Q427 1002 427 1066Q427 1115 413.5 1152.5Q400 1190 376.0 1211.0Q352 1232 323 1232Q294 1232 269.0 1211.0Q244 1190 229.0 1149.5Q214 1109 212 1052H42Q44 1188 81.5 1281.5Q119 1375 182.0 1421.5Q245 1468 324 1468Q407 1468 472.0 1421.0Q537 1374 573.5 1285.5Q610 1197 610 1076Q610 958 576.5 874.0Q543 790 480 728Q445 692 424.0 656.5Q403 621 392.5 573.0Q382 525 382 456V434H223V456Q224 576 236.5 650.5Q249 725 272.5 770.0Q296 815 336 856ZM205 150Q205 195 218.5 233.0Q232 271 255.0 293.5Q278 316 306 316Q332 316 355.0 293.5Q378 271 392.0 233.0Q406 195 406 150Q406 105 392.0 66.5Q378 28 355.0 5.0Q332 -18 306 -18Q278 -18 255.0 5.0Q232 28 218.5 66.5Q205 105 205 150Z", 662] };
function figDayLayer(text, cls) {
    const span = document.createElement('span');
    span.className = 'fig-day-layer ' + cls;
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    const scale = 50 / 2048;
    let x = 0;
    for (const ch of text) {
        const g = FIG_DAY_GLYPHS[ch];
        if (!g)
            continue;
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', g[0]);
        path.setAttribute('transform', `translate(${x},40.8) scale(${scale},${-scale})`);
        path.setAttribute('fill', '#111111');
        svg.append(path);
        x += g[1] * scale + 4.14;
    }
    svg.setAttribute('width', x);
    svg.setAttribute('height', '46');
    svg.setAttribute('viewBox', `0 0 ${x} 46`);
    svg.setAttribute('aria-hidden', 'true');
    span.append(svg);
    return span;
}
function drawDday(n) {
    const box = $('dday'), sign = Number.isFinite(n) && n < 0 ? '-' : '+', digits = Number.isFinite(n) ? String(Math.abs(n)) : '?';
    box.setAttribute('aria-label', 'D' + sign + digits);
    const cluster = document.createElement('div');
    cluster.className = 'fig-day-cluster';
    const numberWidth = Math.max(46, 69 + (digits.length - 2) * 23), clusterWidth = 60 + numberWidth;
    cluster.style.width = clusterWidth + 'px';
    const available = box.clientWidth || 165;
    cluster.style.setProperty('--day-scale', Math.min(1, (available - 12) / clusterWidth));
    const number = figDayLayer(digits, 'fig-day-number');
    number.style.width = numberWidth + 'px';
    cluster.append(figDayLayer('D', 'fig-day-d'), figDayLayer(sign, 'fig-day-plus'), number);
    box.replaceChildren(cluster);
    // Center the visible glyph ink, rather than the asymmetric Figma layer boxes.
    const bounds = [...cluster.querySelectorAll('path')].map(p => p.getBoundingClientRect()).filter(r => r.width > 0);
    const card = box.getBoundingClientRect();
    if (card.width && bounds.length) {
        const left = Math.min(...bounds.map(r => r.left));
        const right = Math.max(...bounds.map(r => r.right));
        cluster.style.marginLeft = ((card.left + card.right - left - right) / 2) + 'px';
    }
}
async function init() { if (window.DREAM_PREVIEW_CONFIG) {
    config = structuredClone(window.DREAM_PREVIEW_CONFIG);
    try {
        const saved = localStorage.getItem('dream-figma-preview-v54');
        if (saved)
            config = { ...config, ...JSON.parse(saved) };
    }
    catch { }
    ;
    isAdmin = true;
    $('edit').hidden = false;
    $('logout').hidden = false;
    $('login').onclick = () => { isAdmin = true; $('edit').hidden = false; $('logout').hidden = false; $('login').hidden = true; };
    $('logout').onclick = () => { isAdmin = false; $('edit').hidden = true; $('logout').hidden = true; $('login').hidden = false; };
    $('editor').querySelector('p').textContent = '미리보기 전용: 저장은 이 브라우저에만 적용되며 공개 사이트에는 반영되지 않습니다.';
    normalize();
    apply();
    setInterval(day, 60000);
    return;
    revealAfterMedia();
} else {
    const fallback = {title:'i love you n me <3',name:'★',username:'@ josephgyoza',bio:'Joseph Joestar 夢',start:'2026-11-01',banner:'banner-desktop.jpg',bannerMobile:'banner-mobile.jpg',bannerGray:true,photos:['commission.jpg'],tracks:[]};
    const cached = readPublicCache();
    if(cached){ config=cached; preparePublic(); apply(); revealAfterMedia(); }
    const baseTask=fetch('config.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('config.json '+r.status);return r.json();}).catch(()=>null);
    const cloudTask=setupCloud().catch(e=>console.warn('Auth initialization:',e));
    const remoteTask=(async()=>{ if(!cloud)return null; try {const {data,error}=await cloud.from('dream_settings').select('config').eq('id',1).maybeSingle();if(error)throw error;return data?.config||null;}catch(e){console.warn('Public settings:',e);return null;}})();
    if(!cached){const base=await Promise.race([baseTask,new Promise(r=>setTimeout(()=>r(null),700))]); config={...fallback,...(base||{})};preparePublic();apply();revealAfterMedia();}
    const [base,remote]=await Promise.all([baseTask,remoteTask]);
    if(remote||(!cached&&base)){const next={...fallback,...(base||{}),...(remote||{})};if(remote&&!Object.hasOwn(remote,'photos')&&remote.commission)next.photos=[remote.commission];if(!isAdmin||!$('editor').open){config=next;preparePublic();apply();writePublicCache();}}
    void cloudTask;
    setInterval(day,60000);
}}
const PUBLIC_CACHE='gz-dream-public-v56';
function readPublicCache(){try{const v=JSON.parse(localStorage.getItem(PUBLIC_CACHE));return v&&typeof v==='object'&&!Array.isArray(v)?v:null;}catch{return null;}}
function writePublicCache(){try{localStorage.setItem(PUBLIC_CACHE,JSON.stringify(config));}catch{}}
function preparePublic(){if(config.start==='2025-12-23')config.start='2026-11-01';for(const k of ['art1','art2','art3','notice'])delete config[k];if(config.noticeMore==='공지 내용을 입력하세요.')config.noticeMore='';if(!Array.isArray(config.tracks)||(!config.tracks.length&&config.audio))config.tracks=config.audio?[{title:config.song||'Our song',artist:config.artist||'',src:config.audio}]:[];normalize();}
function revealAfterMedia(){const banner=(mobileViewport.matches&&config.bannerMobile)||config.banner||config.bannerMobile;const sources=[banner];if(config.ticketVisible)sources.push('boarding-pass.png');if(config.photos?.length)sources.push(config.photos[photoIndex]);const jobs=sources.filter(Boolean).map(src=>new Promise(resolve=>{const img=new Image();img.onload=img.onerror=resolve;img.src=src;if(img.complete)resolve();}));Promise.race([Promise.all(jobs),new Promise(r=>setTimeout(r,1800))]).then(()=>window.dreamReveal?.());}
function infoItems() { return Array.isArray(config.infoItems) ? config.infoItems : [{ title: 'Dream type', body: config.type || '' }, { title: 'Interaction', body: config.interaction || '' }, { title: 'Before you follow', body: config.before || '' }]; }
function renderInfo() { const box = $('infoItems'); box.replaceChildren(); for (const item of infoItems()) {
    const d = document.createElement('details'), t = document.createElement('summary'), p = document.createElement('p');
    setDreamText(t, item.title);
    setDreamText(p, item.body);
    d.append(t, p);
    box.append(d);
} }
const groups = [['General', '사이트 제목과 최상단 배너', ['title', 'banner']], ['Home', '대표 커미션 및 항공권', []], ['Info', '공지 페이지의 토글 제목과 본문', []], ['Profile', '프로필 및 메시지 아바타', ['name', 'username', 'bio', 'avatarJ', 'nameJ', 'messageAvatarJ', 'statusJ', 'nameG', 'avatarG', 'statusG']], ['D-day', '기념일 계산에 사용하는 시작 날짜', ['start']], ['Music', '음악 재생 목록 설정', ['ytPlaylist']], ['Archive', '커미션 사진과 작가명 보관', []]];
$('edit').onclick = () => { if (!isAdmin)
    return; const fields = $('fields'); fields.replaceChildren(); const nav = document.createElement('div'); nav.className = 'edit-tabs'; const panels = document.createElement('div'); panels.className = 'edit-panels'; fields.append(nav, panels); groups.forEach(([name, hint, keys], i) => { const button = document.createElement('button'); button.type = 'button'; button.textContent = name; const panel = document.createElement('div'); panel.className = 'edit-panel'; panel.hidden = i !== 0; button.classList.toggle('active', i === 0); button.onclick = () => { [...panels.children].forEach(p => p.hidden = p !== panel); [...nav.children].forEach(b => b.classList.toggle('active', b === button)); }; nav.append(button); panels.append(panel); const h = document.createElement('h3'); h.textContent = name; const desc = document.createElement('p'); desc.className = 'edit-hint'; desc.textContent = hint; panel.append(h, desc); for (const k of keys) {
    const l = document.createElement('label');
    l.textContent = labels[k].replace(' 경로', '');
    const input = document.createElement(k === 'noticeMore' ? 'textarea' : 'input');
    input.name = k;
    input.value = config[k] || '';
    if (k === 'noticeMore')
        input.rows = 5;
    if (k === 'start')
        input.type = 'date';
    l.append(input);
    panel.append(l);
    if (['banner', 'avatarJ', 'messageAvatarJ', 'avatarG', 'commission'].includes(k)) {
        input.type = 'hidden';
        addPicker(l, input, k);
    }
} if (name === 'General')
    typographyEditor(panel, 'title'); if (name === 'Home') {
    photoEditor(panel);
    ticketEditor(panel);
} if (name === 'Archive')
    archiveEditor(panel); if (name === 'Profile')
    messageEditor(panel); if (name === 'D-day') {
    toggle(panel, 'anniversary', '기념일 말풍선');
    toggle(panel, 'easter', '프로필 연속 클릭 이스터에그');
} if (name === 'Music')
    buildTracks(panel); if (name === 'Info') {
    const rows = document.createElement('div');
    function row(item = {}) { const r = document.createElement('div'); r.className = 'info-edit'; const t = document.createElement('input'); t.className = 'info-title'; t.placeholder = '토글 제목'; t.value = item.title || ''; const b = document.createElement('textarea'); b.className = 'info-body'; b.placeholder = '토글 내용'; b.rows = 4; b.value = item.body || ''; const del = document.createElement('button'); del.type = 'button'; del.textContent = '항목 삭제'; del.onclick = () => r.remove(); r.append(t, b, del); rows.append(r); }
    infoItems().forEach(row);
    const add = document.createElement('button');
    add.type = 'button';
    add.textContent = '+ 항목 추가';
    add.onclick = () => row();
    panel.append(rows, add);
} }); $('editor').showModal(); };
const cropClamp = (n, min, max) => Math.min(max, Math.max(min, n));
function cropGeometry(iw, ih, ratio, state) {
    const baseW = Math.min(iw, ih * ratio), baseH = baseW / ratio;
    const zoom = cropClamp(Number(state.zoom) || 1, 1, 5), w = baseW / zoom, h = baseH / zoom;
    const x = cropClamp(state.cx * iw - w / 2, 0, Math.max(0, iw - w)), y = cropClamp(state.cy * ih - h / 2, 0, Math.max(0, ih - h));
    return { x, y, w, h };
}
function openImageCrop(img, key, onlyMode = null) {
    const dialog = $('cropDialog'), canvas = $('cropCanvas'), stage = $('cropStage'), zoom = $('cropZoom'), tabs = $('cropModes'), note = $('cropNote');
    const banner = key === 'banner', modes = banner ? [{ name: 'PC 헤더', w: 1600, h: 400 }, { name: '모바일 헤더', w: 1200, h: 480 }] : [{ name: '프로필 사진', w: 480, h: 480 }];
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    const states = modes.map(() => ({ zoom: 1, cx: .5, cy: .5 }));
    let selected = banner && window.matchMedia('(max-width:600px)').matches ? 1 : 0, drag = null, result = null;
    const ctx = canvas.getContext('2d');
    function geometry(i = selected) { const m = modes[i]; return cropGeometry(iw, ih, m.w / m.h, states[i]); }
    function paint() {
        const m = modes[selected], g = geometry();
        canvas.width = m.w;
        canvas.height = m.h;
        stage.style.aspectRatio = m.w + '/' + m.h;
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, m.w, m.h);
        ctx.drawImage(img, g.x, g.y, g.w, g.h, 0, 0, m.w, m.h);
        zoom.value = states[selected].zoom;
        $('cropZoomValue').textContent = Number(states[selected].zoom).toFixed(1) + '×';
        [...tabs.children].forEach((b, i) => { b.setAttribute('aria-pressed', String(i === selected)); });
    }
    function select(i) { selected = i; drag = null; paint(); }
    tabs.replaceChildren();
    modes.forEach((m, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = m.name; b.onclick = () => select(i); tabs.append(b); });
    if (onlyMode !== null)
        selected = onlyMode;
    tabs.hidden = !banner || onlyMode !== null;
    stage.classList.toggle('round', !banner);
    note.textContent = banner ? 'PC와 모바일의 크롭 위치를 각각 조절할 수 있어요. 각 화면의 비율은 고정됩니다.' : '정사각형 비율 고정 · 원형 프로필 미리보기';
    zoom.oninput = () => { states[selected].zoom = Number(zoom.value); paint(); };
    $('cropReset').onclick = () => { states[selected] = { zoom: 1, cx: .5, cy: .5 }; paint(); };
    canvas.onpointerdown = e => { if (e.button !== 0 && e.pointerType === 'mouse')
        return; const g = geometry(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, g, bounds: canvas.getBoundingClientRect() }; canvas.setPointerCapture?.(e.pointerId); e.preventDefault(); };
    canvas.onpointermove = e => { if (!drag || drag.id !== e.pointerId)
        return; const { g, bounds } = drag; if (!bounds.width || !bounds.height)
        return; const x = cropClamp(g.x - (e.clientX - drag.x) * g.w / bounds.width, 0, iw - g.w), y = cropClamp(g.y - (e.clientY - drag.y) * g.h / bounds.height, 0, ih - g.h); states[selected].cx = (x + g.w / 2) / iw; states[selected].cy = (y + g.h / 2) / ih; paint(); };
    const stop = e => { if (drag && drag.id === e.pointerId)
        drag = null; };
    canvas.onpointerup = stop;
    canvas.onpointercancel = stop;
    canvas.onlostpointercapture = stop;
    canvas.onkeydown = e => { const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }; if (!dirs[e.key])
        return; e.preventDefault(); const g = geometry(), [x, y] = dirs[e.key]; states[selected].cx = cropClamp((g.x + g.w / 2 + x * g.w * .05) / iw, 0, 1); states[selected].cy = cropClamp((g.y + g.h / 2 + y * g.h * .05) / ih, 0, 1); paint(); };
    function output(i) { const m = modes[i], g = geometry(i), out = document.createElement('canvas'); out.width = m.w; out.height = m.h; const c = out.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, m.w, m.h); c.drawImage(img, g.x, g.y, g.w, g.h, 0, 0, m.w, m.h); return out.toDataURL('image/jpeg', .88); }
    return new Promise(resolve => {
        dialog.onclose = () => { drag = null; canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = canvas.onkeydown = null; dialog.onclose = null; resolve(result); };
        $('cropCancel').onclick = () => dialog.close();
        $('cropApply').onclick = () => { try {
            const copies = modes.map((_, i) => onlyMode === null || i === onlyMode ? output(i) : '');
            result = { primary: copies[0], mobile: copies[1] || '' };
            dialog.close();
        }
        catch (e) {
            note.textContent = '이미지를 자르지 못했습니다. 다시 시도해 주세요.';
        } };
        dialog.showModal();
        paint();
    });
}
function addPicker(label, input, k) {
    const wrap = document.createElement('div');
    wrap.className = 'image-picker';
    const cropEnabled = ['banner', 'avatarJ', 'messageAvatarJ', 'avatarG'].includes(k);
    let mobileInput = null, mobilePreview = null, mobileFrame = null, sourceInput = null;
    if (k === 'banner') {
        mobileInput = document.createElement('input');
        mobileInput.type = 'hidden';
        mobileInput.name = 'bannerMobile';
        mobileInput.value = config.bannerMobile || '';
        wrap.append(mobileInput);
        sourceInput = document.createElement('input');
        sourceInput.type = 'hidden';
        sourceInput.name = 'bannerSource';
        sourceInput.value = config.bannerSource || '';
        wrap.append(sourceInput);
    }
    const file = document.createElement('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.hidden = true;
    const frame = document.createElement('div');
    frame.className = 'preview-frame';
    const preview = document.createElement('img');
    preview.className = 'image-preview';
    preview.alt = '선택한 이미지';
    const empty = document.createElement('span');
    empty.textContent = 'IMAGE PREVIEW';
    frame.append(preview, empty);
    if (mobileInput) {
        mobileFrame = document.createElement('div');
        mobileFrame.className = 'crop-mobile-preview';
        const caption = document.createElement('small');
        caption.textContent = '모바일 헤더';
        mobilePreview = document.createElement('img');
        mobilePreview.alt = '모바일 헤더 미리보기';
        mobileFrame.append(caption, mobilePreview);
    }
    function refresh() { const desktop = input.value || (mobileInput && mobileInput.value); if (desktop)
        preview.src = desktop;
    else
        preview.removeAttribute('src'); empty.hidden = !!desktop; if (mobileInput) {
        mobileFrame.hidden = !mobileInput.value;
        if (mobileInput.value)
            mobilePreview.src = mobileInput.value;
        else
            mobilePreview.removeAttribute('src');
    } }
    refresh();
    const controls = document.createElement('div');
    controls.className = 'picker-controls';
    const choose = document.createElement('button');
    choose.type = 'button';
    choose.textContent = '+ 파일 선택';
    choose.className = 'choose-file';
    choose.onclick = () => file.click();
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = '× 파일 삭제';
    del.onclick = () => { input.value = ''; if (mobileInput)
        mobileInput.value = ''; if (sourceInput)
        sourceInput.value = ''; file.value = ''; refresh(); status.textContent = '이미지 삭제됨'; };
    const status = document.createElement('div');
    status.className = 'upload-status';
    status.textContent = cropEnabled ? '사진을 선택하고 크롭할 수 있어요.' : '사진 보관함 또는 파일에서 선택';
    controls.append(choose, del);
    let gray = null, onlyMode = null;
    if (mobileInput) {
        choose.textContent = '+ 공통 원본 사진 선택';
        const makeMode = (text, mode) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = async () => { const src = sourceInput.value || mobileInput.value || input.value; if (!src) {
            status.textContent = '먼저 사진을 선택해 주세요.';
            return;
        } try {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.src = src;
            await img.decode();
            const cropped = await openImageCrop(img, k, mode);
            if (!cropped)
                return;
            if (mode === 0)
                input.value = cropped.primary;
            else
                mobileInput.value = cropped.mobile;
            refresh();
            status.textContent = '크롭 완료 · 저장하면 반영됩니다.';
        }
        catch (e) {
            status.textContent = '기존 사진을 열 수 없습니다. 원본을 다시 선택해 주세요.';
        } }; controls.append(b); };
        choose.onclick = () => { onlyMode = null; file.click(); };
        makeMode('PC 헤더만 크롭', 0);
        makeMode('모바일 헤더만 크롭', 1);
        gray = document.createElement('input');
        gray.type = 'hidden';
        gray.name = 'bannerGray';
        gray.value = config.bannerGray ? '1' : '0';
        wrap.append(gray);
        const filter = document.createElement('button');
        filter.type = 'button';
        filter.className = 'banner-filter';
        const sync = () => { const on = gray.value === '1'; filter.textContent = '흑백 필터 ' + (on ? 'ON' : 'OFF'); filter.setAttribute('aria-pressed', String(on)); preview.classList.toggle('banner-gray', on); mobilePreview.classList.toggle('banner-gray', on); };
        filter.onclick = () => { gray.value = gray.value === '1' ? '0' : '1'; sync(); };
        controls.append(filter);
        sync();
        frame.classList.add('desktop-banner-preview');
    }
    wrap.append(file, frame);
    if (mobileFrame)
        wrap.append(mobileFrame);
    wrap.append(controls, status);
    label.append(wrap);
    file.onchange = async () => {
        const f = file.files[0];
        if (!f)
            return;
        const buttons = [...$('form').querySelectorAll('button')], oldDisabled = buttons.map(b => b.disabled);
        buttons.forEach(b => b.disabled = true);
        status.textContent = '이미지 처리 중…';
        try {
            if (k === 'archive') {
                input.value = await readArchiveImage(f);
                refresh();
                status.textContent = '원본 선택 완료 · 저장하면 반영됩니다.';
                return;
            }
            const url = URL.createObjectURL(f);
            try {
                const img = new Image();
                img.src = url;
                await img.decode();
                if (cropEnabled) {
                    const cropped = await openImageCrop(img, k, onlyMode);
                    if (!cropped) {
                        status.textContent = '크롭 취소 · 기존 이미지 유지';
                        return;
                    }
                    if (sourceInput) {
                        const c = document.createElement('canvas'), scale = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight));
                        c.width = Math.round(img.naturalWidth * scale);
                        c.height = Math.round(img.naturalHeight * scale);
                        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                        sourceInput.value = c.toDataURL('image/jpeg', .92);
                    }
                    if (onlyMode !== 1)
                        input.value = cropped.primary;
                    if (mobileInput && onlyMode !== 0)
                        mobileInput.value = cropped.mobile;
                }
                else {
                    const max = 1600, scale = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
                    c.width = Math.max(1, Math.round(img.width * scale));
                    c.height = Math.max(1, Math.round(img.height * scale));
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(0, 0, c.width, c.height);
                    ctx.drawImage(img, 0, 0, c.width, c.height);
                    input.value = c.toDataURL('image/jpeg', .85);
                }
                refresh();
                status.textContent = cropEnabled ? '크롭 완료 · 저장하면 반영됩니다.' : '선택 완료';
            }
            finally {
                URL.revokeObjectURL(url);
            }
        }
        catch (e) {
            status.textContent = k === 'archive' ? (e.message || '사진을 열 수 없습니다.') : '이미지를 열 수 없습니다. JPG 또는 PNG로 다시 선택해 주세요.';
        }
        finally {
            buttons.forEach((b, i) => b.disabled = oldDisabled[i]);
            file.value = '';
        }
    };
}
$('close').onclick = () => $('editor').close();
function collect() { const result = { ...config, ...Object.fromEntries(new FormData($('form'))), infoItems: [...document.querySelectorAll('.info-edit')].map(r => ({ title: r.querySelector('.info-title').value, body: r.querySelector('.info-body').value })), tracks: [...document.querySelectorAll('.track-edit')].map(row => ({ title: row.querySelector('.track-title').value, artist: row.querySelector('.track-artist').value, src: row.querySelector('.track-src').value.trim() })).filter(t => t.src) }; result.bannerGray = result.bannerGray === '1'; const photoRows = [...document.querySelectorAll('.photo-edit')].filter(r => r.querySelector('.photo-source').value); result.photos = photoRows.map(r => r.querySelector('.photo-source').value); result.commissionCredits = photoRows.map(r => r.querySelector('.commission-credit-input').value.trim()); result.commission = result.photos[0] || ''; result.archiveItems = normalizeArchiveItems([...$('form').querySelectorAll('.archive-edit')].map(row => ({src: row.querySelector('.archive-source').value, credit: row.querySelector('.archive-credit-input').value}))); result.messages = [...document.querySelectorAll('.message-edit')].map(r => ({ who: r.querySelector('select').value, text: r.querySelector('textarea').value })).filter(m => m.text.trim()); for (const k of ['anniversary', 'easter', 'messagesVisible', 'ticketVisible']) {
    const field = $('form').querySelector('[name=' + k + ']');
    if (field)
        result[k] = field.checked;
} for (const k of ['song', 'artist', 'audio', 'xlink', 'crepe', 'noticeMore', 'passportsVisible'])
    delete result[k]; return result; }
$('form').onsubmit = async (e) => { e.preventDefault(); if (window.DREAM_PREVIEW_CONFIG && isAdmin) {
    config = collect();
    try {
        localStorage.setItem('dream-figma-preview-v54', JSON.stringify(config));
    }
    catch {
        alert('브라우저 저장 용량을 초과했습니다. 이번 미리보기에는 적용됩니다.');
    }
    apply();
    $('editor').close();
    return;
} if (!isAdmin || !cloud)
    return; const b = e.submitter; if (b)
    b.disabled = true; try {
    const next = await uploadMedia(collect());
    const { error } = await cloud.from('dream_settings').upsert({ id: 1, config: next });
    if (error)
        throw error;
    config = next;
    writePublicCache();
    apply();
    $('editor').close();
}
catch (err) {
    alert('저장 실패: ' + err.message);
}
finally {
    if (b)
        b.disabled = false;
} };
$('export').onclick = () => { const url = URL.createObjectURL(new Blob([JSON.stringify(collect(), null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = 'config.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
let current = 0;
const audio = $('audio');
// YouTube playlist: the visible player sits in its own card and drives the "Now playing" card.
let yt = null, ytList = '', ytReady = false, ytTimer = 0, ytSkips = 0;
let ytShown = "", ytPending = false, ytFailed = false;
function playlistId(value) { const m = String(value || '').match(/[?&]list=([\w-]+)/); return m ? m[1] : /^(PL|OL|RD)[\w-]+$/.test(value || '') ? value : ''; }
function renderYouTube() {
    const id = playlistId(config.ytPlaylist), changed = id !== ytList;
    ytList = id;
    if (changed) { ytShown = ""; ytPending = false; ytFailed = false; ytSkips = 0; }
    $('ytCard').hidden = !id;
    $('musicCard').classList.toggle('yt', !!id);
    if (!id) {
        if (changed && ytReady)
            yt.stopVideo();
        clearInterval(ytTimer);
        ytTimer = 0;
        document.querySelector('.track>span').style.backgroundImage = '';
        return false;
    }
    $('playlist').replaceChildren();
    audio.pause();
    $('seek').style.visibility = '';
    if (!ytTimer)
        ytTimer = setInterval(ytUpdate, 500);
    if (yt) {
        if (changed && ytReady)
            { yt.cuePlaylist({ listType: 'playlist', list: id }); yt.setLoop(true); }
        return true;
    }
    $('songTitle').textContent = '불러오는 중…';
    $('songArtist').textContent = '';
    const create = () => { if (!yt)
        yt = new YT.Player('ytPlayer', { width: '100%', height: '200', playerVars: { listType: 'playlist', list: ytList, playsinline: 1, rel: 0 }, events: { onReady: () => { ytReady = true; yt.setLoop(true); ytUpdate(); }, onStateChange: e => { if (e.data === 1) { ytSkips = 0; ytFailed = false; } ytUpdate(); }, onError: () => { if (ytSkips++ < Math.min(3, yt.getPlaylist()?.length || 1)) ytStep(1); else { ytFailed = true; ytPending = false; $('songArtist').textContent = 'Playback unavailable'; } } } }); };
    if (window.YT?.Player)
        create();
    else {
        window.onYouTubeIframeAPIReady = create;
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.id = 'ytApi';
        tag.onerror = () => { $('songTitle').textContent = '유튜브를 불러오지 못했어요'; };
        if (!$('ytApi'))
            document.head.append(tag);
    }
    return true;
}
function ytStep(delta) {
    if (!ytReady) return;
    const list = yt.getPlaylist() || [], i = yt.getPlaylistIndex();
    ytPending = true; ytFailed = false;
    if (list.length && i >= 0) yt.playVideoAt((i + delta + list.length) % list.length);
    else if (delta > 0) yt.nextVideo(); else yt.previousVideo();
}
function ytMetadata(data) {
    const title = data.title || '', artist = (data.author || '').replace(/ - Topic$/, '');
    if (/drinks\s+or\s+coffee/i.test(title)) return ['drinks or coffee', 'ROSÉ'];
    if (/love\s+hangover/i.test(title)) return ['Love Hangover', 'JENNIE, Dominic Fike'];
    if (/handlebars/i.test(title)) return ['Handlebars', 'JENNIE, Dua Lipa'];
    return [title, artist];
}
function floatText(el, text) {
    let span = el.firstElementChild;
    if (!span || span.textContent !== text) {
        span = document.createElement('span'); span.textContent = text; el.replaceChildren(span);
    }
    if (!el.clientWidth) return;
    const over = Math.max(0, Math.ceil(span.scrollWidth - el.clientWidth));
    span.style.setProperty('--shift', -over + 'px');
    span.style.setProperty('--time', Math.max(5, over / 12 + 3) + 's');
    span.classList.toggle('floating', over > 0);
}
function ytUpdate() {
    if (!ytList || !ytReady || ytFailed) return;
    const data = yt.getVideoData?.() || {}, state = yt.getPlayerState(), playing = state === 1;
    const total = yt.getDuration() || 0, now = yt.getCurrentTime() || 0;
    const ready = data.video_id && data.title && total > 0 && (state === 1 || state === 2 || state === 5);
    if (ready && (!ytPending || data.video_id !== ytShown || playing)) {
        const [title, artist] = ytMetadata(data);
        floatText($('songTitle'), title); $('songTitle').title = title;
        floatText($('songArtist'), artist); $('songArtist').title = artist;
        document.querySelector('.track>span').style.backgroundImage = (title === "Love Hangover" || title === "Handlebars") ? 'url("ruby-cover.webp?v=65")' : `url("https://i.ytimg.com/vi/${data.video_id}/mqdefault.jpg")`;
        ytShown = data.video_id; ytPending = false;
        $('seek').value = 100 * now / total;
        $('musicTime').textContent = fmt(now) + ' / ' + fmt(total);
    }
    $('musicCard').classList.toggle('playing', playing);
    const active = playing || state === 3 || ytPending;
    if ($('play').dataset.playing !== String(active)) {
        $('play').dataset.playing = String(active);
        $('play').innerHTML = active ? '<svg class="fig-play" viewBox="0 0 14 16" aria-hidden="true"><path d="M1 0h4v16H1zM9 0h4v16H9z" fill="#111"/></svg>' : PLAY_SVG;
    }
}
function renderMusic() { if (renderYouTube())
    return; const tracks = config.tracks || []; current = Math.min(current, Math.max(0, tracks.length - 1)); const list = $('playlist'); list.replaceChildren(); tracks.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = String(i + 1).padStart(2, '0') + '  ' + (t.title || 'Untitled'); b.className = i === current ? 'selected' : ''; b.onclick = () => loadTrack(i, true); list.append(b); }); loadTrack(current, false); }
function loadTrack(i, play) { const tracks = config.tracks || []; $('seek').style.visibility = tracks.length ? '' : 'hidden'; if (!tracks.length) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    $('songTitle').textContent = 'No track';
    $('songArtist').textContent = 'Add music in EDIT';
    return;
} current = (i + tracks.length) % tracks.length; const t = tracks[current]; $('songTitle').textContent = t.title || 'Untitled'; $('songArtist').textContent = t.artist || ''; if(audio.getAttribute("src") !== t.src) audio.src = t.src; [...$('playlist').children].forEach((b, j) => b.classList.toggle('selected', j === current)); if (play)
    audio.play().catch(() => { $('songArtist').textContent = '재생할 수 없는 파일 또는 링크'; }); }
$('play').onclick = () => { if (ytList) {
    if (ytReady)
        (yt.getPlayerState() === 1 || yt.getPlayerState() === 3) ? (ytPending = false, yt.pauseVideo()) : (ytFailed = false, ytSkips = 0, yt.playVideo());
    return;
} if (!(config.tracks || []).length)
    return; if (audio.paused)
    audio.play().catch(() => { $('songArtist').textContent = '재생할 수 없는 파일 또는 링크'; });
else
    audio.pause(); };
$('prev').onclick = () => ytList ? ytStep(-1) : loadTrack(current - 1, true);
$('next').onclick = () => ytList ? ytStep(1) : loadTrack(current + 1, true);
audio.onended = () => loadTrack(current + 1, true);
audio.onplay = () => { $('play').textContent = 'Ⅱ'; };
audio.onpause = () => { $('play').innerHTML = PLAY_SVG; };
const fmt = n => Number.isFinite(n) ? Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0') : '0:00';
function progress() { if (ytList)
    return; $('seek').value = audio.duration ? 100 * audio.currentTime / audio.duration : 0; $('musicTime').textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration); }
audio.ontimeupdate = audio.onloadedmetadata = audio.onemptied = progress;
$('seek').oninput = () => { if (ytList) {
    if (ytReady)
        yt.seekTo(yt.getDuration() * $('seek').value / 100, true);
    return;
} if (Number.isFinite(audio.duration))
    audio.currentTime = audio.duration * $('seek').value / 100; };
function buildTracks(fields) { const box = document.createElement('section'); box.className = 'pad'; const h = document.createElement('b'); h.textContent = 'Playlist'; const hint = document.createElement('p'); hint.textContent = 'GitHub에 올린 음악 파일 경로 (예: assets/song.mp3) 또는 직접 재생 가능한 HTTPS 음악 주소를 입력하세요.'; const rows = document.createElement('div'); const add = document.createElement('button'); add.type = 'button'; add.textContent = '+ 곡 추가'; function row(t = {}) { const r = document.createElement('div'); r.className = 'track-edit'; for (const [cls, ph, val] of [['track-title', '곡 제목', t.title], ['track-artist', '가수', t.artist], ['track-src', '음악 파일 경로 / URL', t.src]]) {
    const input = document.createElement('input');
    input.className = cls;
    input.placeholder = ph;
    input.setAttribute('aria-label', ph);
    input.value = val || '';
    r.append(input);
} const del = document.createElement('button'); del.type = 'button'; del.textContent = '삭제'; del.onclick = () => r.remove(); const file = document.createElement('input'); file.type = 'file'; file.accept = 'audio/*'; file.onchange = async () => { if (!file.files[0])
    return; try {
    r.querySelector('.track-src').value = await putFile(file.files[0]);
}
catch (e) {
    alert(e.message);
} }; r.append(file, del); rows.append(r); } add.onclick = () => row(); box.append(h, hint, rows, add); fields.append(box); (config.tracks || []).forEach(row); }
const mobileScreens = new Set(['home', 'info', 'profile', 'messages', 'music', 'memo', 'archive']);
const mobileViewport = window.matchMedia('(max-width:600px)');
function tab() {
    const request = location.hash.slice(1);
    let screen = mobileScreens.has(request) ? request : 'home';
    if (screen === 'profile')
        screen = 'info';
    if (screen === 'memo')
        screen = 'info';
    if (!mobileViewport.matches && !['info', 'archive'].includes(screen))
        screen = 'home';
    document.documentElement.dataset.mobileScreen = screen;
    if (config.title !== undefined)
        requestAnimationFrame(() => { renderTypography(); day(); });
    const info = screen === 'info', archive = screen === 'archive';
    $('homePanel').hidden = info || archive;
    $('infoPanel').hidden = !info;
    $('archivePanel').hidden = !archive;
    document.querySelectorAll('[data-tab]').forEach(a => { if (a.dataset.tab === (info ? 'info' : archive ? 'archive' : 'home'))
        a.setAttribute('aria-current', 'page');
    else
        a.removeAttribute('aria-current'); });
    document.querySelectorAll('[data-mobile-tab]').forEach(a => { if (a.dataset.mobileTab === screen)
        a.setAttribute('aria-current', 'page');
    else
        a.removeAttribute('aria-current'); });
    // Re-measure ticket after it is visible; keep the same original audio node alive.
    if ((screen === 'home' || !mobileViewport.matches) && config.ticketVisible !== undefined)
        requestAnimationFrame(() => { if (!mobileViewport.matches || document.documentElement.dataset.mobileScreen === 'home')
            renderTicket(); });
}
document.querySelectorAll('[data-tab],[data-mobile-tab]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const target = a.dataset.mobileTab || a.dataset.tab;
    const hash = '#' + target;
    if (location.hash !== hash)
        history.pushState(null, '', hash);
    tab();
    if (mobileViewport.matches) {
        const top = $('contentShell').getBoundingClientRect().top;
        if (top < 0)
            window.scrollBy({ top: top - 10, behavior: 'auto' });
    }
    else if (['info', 'archive'].includes(target) && window.innerWidth <= 950)
        $(target === 'archive' ? 'archivePanel' : 'infoPanel').scrollIntoView({ block: 'start', behavior: 'smooth' });
}));
window.addEventListener('hashchange', tab);
window.addEventListener('popstate', tab);
if (mobileViewport.addEventListener)
    mobileViewport.addEventListener('change', () => { tab(); updateBanner(); });
else
    mobileViewport.addListener(() => { tab(); updateBanner(); });
tab();
if (document.fonts)
    document.fonts.ready.then(() => { if (config.ticketVisible !== undefined)
        tab(); });
const defaults = { ytPlaylist: 'https://music.youtube.com/playlist?list=PLK1f3u7tDrtg', logoText: "i trip and fall in love", logoTextMobile: "", logoFont: "pinyon", logoFontMobile: "pinyon", titleMobile: "", titleFont: "system", titleFontMobile: "system", ticketVisible: true, cameraVisible: true, ticketPassengers: "JOSEPH JOESTAR", ticketFrom: "JFK", ticketTo: "ICN", ticketFromCity: "NEW YORK", ticketToCity: "SEOUL", ticketSeats: "01A", ticketFlight: "JG1101", ticketTime: "09:27", ticketGate: "O67", ticketCabin: "FIRST", hermit: true, hermitMotion: true, creditVisible: true, hermitColor: '#78608f', photoCredit: 'Photo by Hermit Purple.', nameJ: 'Joseph', nameG: 'Gyoza', statusJ: '', statusG: '', memoAuthor: '— Joseph', anniversary: true, easter: true, messagesVisible: true, messages: [{ "who": "G", "text": "Joseph?" }, { "who": "J", "text": "Yes, dear?" }, { "who": "G", "text": "Nothing…" }, { "who": "J", "text": "Miss me?" }, { "who": "G", "text": "…Yes." }, { "who": "J", "text": "Well... I might just believe you." }] };
function upgradeToFigma() { if (config.ticketFlight !== undefined)
    return; const swap = (k, from, to) => { if (config[k] === from)
    config[k] = to; }; swap('title', 'i love you n me', 'i love you n me <3'); swap('name', 'GZ', '★'); swap('username', '@ username', '@ josephgyoza'); swap('bio', 'Joseph Joestar dream', 'Joseph Joestar 夢'); swap('ticketPassengers', 'JOSEPH JOESTAR & GYOZA', 'JOSEPH JOESTAR'); swap('ticketTo', 'CAI', 'ICN'); swap('ticketToCity', 'CAIRO', 'SEOUL'); swap('ticketSeats', '01A · 01B', '01A'); if (JSON.stringify(config.messages) === JSON.stringify([{ "who": "G", "text": "Joseph?" }, { "who": "J", "text": "Yes, sweetheart?" }, { "who": "G", "text": "Nothing…" }, { "who": "J", "text": "Miss me?" }, { "who": "G", "text": "…Yes." }, { "who": "J", "text": "Hehehe. I miss you too, darling. ♡" }]))
    config.messages = defaults.messages; }
function normalize() { config.archiveItems = normalizeArchiveItems(config.archiveItems); if (config.profileCardsVersion !== 1) { config.statusJ = ''; config.statusG = ''; config.profileCardsVersion = 1; } if (config.messageAvatarJ === undefined) config.messageAvatarJ = config.avatarJ || ''; upgradeToFigma(); if (JSON.stringify(config.messages) === JSON.stringify([{ "who": "J", "text": "Dinner at seven, sweetheart." }, { "who": "G", "text": "Don't be late this time." }, { "who": "J", "text": "Oh, come on!" }]))
    config.messages = defaults.messages; for (const [k, v] of Object.entries(defaults))
    if (config[k] === undefined)
        config[k] = v; if (!Array.isArray(config.photos))
    config.photos = config.commission ? [config.commission] : []; config.photos = config.photos.filter(v => typeof v === "string" && v.trim()); if (!config.photos.length && config.commission)
    config.photos = [config.commission]; }
let photoIndex = 0;
function renderPhotos() { const photos = config.photos || []; photoIndex = Math.min(photoIndex, Math.max(0, photos.length - 1)); $('commissionCard').hidden = !photos.length; if (photos.length)
    $('commissionImage').src = photos[photoIndex];
else
    $('commissionImage').removeAttribute('src'); const credit = String(config.commissionCredits?.[photoIndex] || '').trim(); setDreamText($('commissionCredit'), credit ? '© ' + credit.replace(/^©\s*/, '') : ''); $('commissionCredit').hidden = !credit; $('photoNav').hidden = photos.length < 2; $('photoCount').textContent = `${photoIndex + 1} / ${photos.length}`; }
for (const [id, delta] of [['photoPrev', -1], ['photoNext', 1]])
    $(id).onclick = () => { const n = config.photos.length; if (n) {
        photoIndex = (photoIndex + delta + n) % n;
        renderPhotos();
    } };
function toggle(panel, k, label) { const l = document.createElement('label'); l.className = 'switch-row'; const i = document.createElement('input'); i.type = 'checkbox'; i.name = k; i.checked = !!config[k]; l.append(i, document.createTextNode(label)); panel.append(l); }
function photoEditor(panel) { const rows = document.createElement('div'); panel.append(rows); function row(src = '', index = -1) { const r = document.createElement('div'); r.className = 'photo-edit'; const input = document.createElement('input'); input.type = 'hidden'; input.className = 'photo-source'; input.value = src; r.append(input); addPicker(r, input, 'commission'); const creditLabel = document.createElement('label'); creditLabel.textContent = '© 커미션 작가명'; const creditInput = document.createElement('input'); creditInput.className = 'commission-credit-input'; creditInput.placeholder = '작가명 또는 @아이디'; creditInput.value = config.commissionCredits?.[index] || ''; creditLabel.append(creditInput); r.append(creditLabel); for (const [text, action] of [['↑', () => { if (r.previousElementSibling)
            rows.insertBefore(r, r.previousElementSibling); }], ['↓', () => { if (r.nextElementSibling)
            rows.insertBefore(r.nextElementSibling, r); }], ['사진 항목 삭제', () => r.remove()]]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = action;
    r.append(b);
} rows.append(r); } (config.photos || []).forEach(row); const b = document.createElement('button'); b.type = 'button'; b.textContent = '+ 사진 추가'; b.onclick = () => row(); panel.append(b); }

function normalizeArchiveItems(items) {
    return Array.isArray(items) ? items.filter(x => x && typeof x.src === 'string' && x.src.trim()).map(x => ({src:x.src.trim(), credit:typeof x.credit === 'string' ? x.credit.trim() : ''})) : [];
}
function readArchiveImage(file) {
    if (!['image/jpeg','image/png','image/webp','image/gif','image/avif'].includes(file.type))
        return Promise.reject(new Error('JPG, PNG, WEBP, GIF, AVIF 사진만 선택할 수 있어요.'));
    if (file.size > 20 * 1024 * 1024) return Promise.reject(new Error('파일 하나당 최대 20MB입니다.'));
    return new Promise((resolve,reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('사진 읽기 실패'));
        reader.readAsDataURL(file);
    });
}
function formatArchiveCredit(credit) {
    return credit ? '© ' + credit.replace(/^©\s*/, '') : '';
}
function renderArchive() {
    const items = normalizeArchiveItems(config.archiveItems);
    const grid = $('archiveGrid');
    grid.replaceChildren();
    $('archiveEmpty').hidden = items.length !== 0;
    items.forEach((item, i) => {
        const figure = document.createElement('figure'); figure.className = 'archive-item';
        const button = document.createElement('button'); button.type = 'button'; button.className = 'archive-thumb';
        button.setAttribute('aria-label', '커미션 ' + (i + 1) + ' 확대');
        const image = document.createElement('img'); image.src = item.src; image.alt = '커미션 ' + (i + 1); image.loading = 'lazy'; image.decoding = 'async';
        button.append(image); button.onclick = () => openArchiveImage(item);
        figure.append(button);
        if (item.credit) {
            const caption = document.createElement('figcaption'); setDreamText(caption, formatArchiveCredit(item.credit)); figure.append(caption);
        }
        grid.append(figure);
    });
    grid.scrollLeft = 0;
    $('archivePrev').hidden = $('archiveNext').hidden = items.length < 2;
    updateArchiveArrows();
}
function updateArchiveArrows() {
    const grid = $('archiveGrid');
    $('archivePrev').disabled = grid.scrollLeft < 2;
    $('archiveNext').disabled = grid.scrollLeft > grid.scrollWidth - grid.clientWidth - 2;
}
function moveArchive(step) { const grid = $('archiveGrid'); grid.scrollBy({ left: step * (grid.clientWidth + 12), behavior: 'smooth' }); }
$('archivePrev').onclick = () => moveArchive(-1);
$('archiveNext').onclick = () => moveArchive(1);
$('archiveGrid').addEventListener('scroll', updateArchiveArrows, { passive: true });
new ResizeObserver(updateArchiveArrows).observe($('archiveGrid'));
function openArchiveImage(item) {
    $('archiveZoomImage').src = item.src;
    const credit = $('archiveZoomCredit'); setDreamText(credit, formatArchiveCredit(item.credit)); credit.hidden = !item.credit;
    if (!$('archiveZoom').open) { $('archiveZoom').showModal(); $('archiveZoom').focus(); }
}
$('archiveClose').onclick = () => $('archiveZoom').close();
$('archiveZoom').addEventListener('click', e => { if (e.target === $('archiveZoom')) { const b = $('archiveZoom').getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) $('archiveZoom').close(); } });
$('archiveZoom').addEventListener('close', () => $('archiveZoomImage').removeAttribute('src'));
function archiveEditor(panel) {
    const rows = document.createElement('div'); rows.className = 'archive-edit-list';
    const hint = document.createElement('p'); hint.className = 'edit-hint'; hint.textContent = '사진은 크롭하거나 압축하지 않고 업로드합니다. 공개 Archive에서 열람할 수 있습니다. (파일당 최대 20MB)';
    panel.append(hint, rows);
    function row(item = {}) {
        const r = document.createElement('div'); r.className = 'archive-edit';
        const input = document.createElement('input'); input.type = 'hidden'; input.className = 'archive-source'; input.value = item.src || ''; r.append(input);
        addPicker(r, input, 'archive');
        const label = document.createElement('label'); label.textContent = '© 커미션 작가명';
        const credit = document.createElement('input'); credit.className = 'archive-credit-input'; credit.placeholder = '작가명 또는 @아이디'; credit.value = item.credit || ''; label.append(credit); r.append(label);
        const controls = document.createElement('div'); controls.className = 'archive-edit-actions';
        for (const [text, action] of [['↑', () => { if(r.previousElementSibling) rows.insertBefore(r,r.previousElementSibling); }], ['↓', () => { if(r.nextElementSibling) rows.insertBefore(r.nextElementSibling,r); }], ['사진 항목 삭제', () => r.remove()]]) {
            const b = document.createElement('button'); b.type='button'; b.textContent=text; b.onclick=action; controls.append(b);
        }
        r.append(controls); rows.append(r);
    }
    normalizeArchiveItems(config.archiveItems).forEach(row);
    const add = document.createElement('button'); add.type='button'; add.textContent='+ 사진 추가'; add.onclick=()=>row(); panel.append(add);
}

const avatarGlyphs = { "J": { "box": "17 -729 409 752", "path": "M333 729V216C333 158 327 125 310 100C292 72 258 55 221 55C151 55 112 102 112 187V234H17V170C17 52 95 -23 220 -23C347 -23 426 56 426 182V729Z" }, "G": { "box": "44 -741 665 764", "path": "M709 385H405V303H627V283C627 153 531 59 398 59C324 59 257 86 214 133C166 185 137 272 137 362C137 541 239 659 393 659C504 659 584 602 604 508H699C673 656 561 741 394 741C305 741 233 718 176 671C91 601 44 488 44 357C44 133 181 -23 378 -23C477 -23 555 14 627 93L650 -4H709Z" } };
function drawAvatarLetter(el, ch) {
    const g = avatarGlyphs[ch], ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    svg.setAttribute('class', 'avatar-letter');
    svg.setAttribute('viewBox', g.box);
    svg.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', g.path);
    p.setAttribute('transform', 'scale(1 -1)');
    p.setAttribute('fill', 'currentColor');
    svg.append(p);
    el.setAttribute('aria-label', ch === 'G' ? (config.nameG || 'Gyoza') : (config.nameJ || 'Joseph'));
    el.replaceChildren(svg);
}
function renderMessages() { $('messagesCard').hidden = !config.messagesVisible; tab(); const box = $('messages'); box.replaceChildren(); for (const m of config.messages || []) {
    const r = document.createElement('div');
    r.className = 'message ' + (m.who === 'G' ? 'out' : 'in');
    const a = document.createElement('span');
    a.className = 'msg-avatar';
    drawAvatarLetter(a, m.who === 'G' ? 'G' : 'J');
    const src = config[m.who === 'G' ? 'avatarG' : 'messageAvatarJ'];
    if (src) {
        a.style.backgroundImage = `url(${JSON.stringify(src)})`;
        a.style.color = 'transparent';
    }
    const p = document.createElement('span');
    p.className = 'msg-text';
    setDreamText(p, m.text);
    r.append(a, p);
    box.append(r);
} }
function messageEditor(panel) { toggle(panel, 'messagesVisible', '문자 메시지 카드 표시'); const rows = document.createElement('div'); panel.append(rows); function row(m = { who: 'J', text: '' }) { const r = document.createElement('div'); r.className = 'message-edit'; const s = document.createElement('select'); s.add(new Option(config.nameJ || 'Joseph', 'J')); s.add(new Option(config.nameG || 'Gyoza', 'G')); s.value = m.who; const t = document.createElement('textarea'); t.value = m.text; t.placeholder = '메시지'; const b = document.createElement('button'); b.type = 'button'; b.textContent = '삭제'; b.onclick = () => r.remove(); r.append(s, t, b); rows.append(r); } (config.messages || []).forEach(row); const b = document.createElement('button'); b.type = 'button'; b.textContent = '+ 메시지 추가'; b.onclick = () => row(); panel.append(b); }
let bubbleTimer, anniversaryText = '', clicks = 0, lastClick = 0;
function bubble(text) { clearTimeout(bubbleTimer); $('bubble').textContent = text; $('bubble').hidden = !text; bubbleTimer = setTimeout(() => { $('bubble').textContent = anniversaryText; $('bubble').hidden = !anniversaryText; }, 4000); }
function celebrate(now, a, n) { let text = ''; if (config.anniversary && n > 0) {
    const years = now.getUTCFullYear() - a.getUTCFullYear();
    if (years > 0 && now.getUTCMonth() === a.getUTCMonth() && now.getUTCDate() === a.getUTCDate())
        text = years === 1 ? 'One whole year together! Happy anniversary, darling!' : `${years} years together! Still got it, don't I?`;
    else if (n % 100 === 0)
        text = n === 100 ? 'Oh my God! 100 days already?!' : `${n} days together! Not bad, eh?`;
} document.querySelector('.day-star').classList.toggle('celebrating', !!text); if (text !== anniversaryText) {
    anniversaryText = text;
    bubble(text);
} }
function clickJoseph() {
    if (!config.easter) { clicks = 0; lastClick = 0; return; }
    const now = Date.now();
    clicks = now - lastClick <= 1800 ? clicks + 1 : 1;
    lastClick = now;
    if (clicks >= 3) { clicks = 0; lastClick = 0; showJosephEasterEgg(); }
}
let josephBubbleTimer;
function showJosephEasterEgg() {
    const el = $('josephBubble');
    clearTimeout(josephBubbleTimer);
    el.textContent = 'OH MY GOD!';
    el.hidden = false;
    josephBubbleTimer = setTimeout(() => { el.hidden = true; el.textContent = ''; }, 3000);
}
// The whole Joseph card is the touch target. The avatar button's native
// keyboard/mouse/touch click bubbles to this single handler.
$('josephProfile').onclick = clickJoseph;
// Load the font when the user enters the message screen, not on every tap.
function warmJosephFont() {
    if (document.fonts && (!mobileViewport.matches || document.documentElement.dataset.mobileScreen === 'messages'))
        document.fonts.load('700 13px "Dream Pretendard"').catch(() => {});
}
warmJosephFont();
window.addEventListener('hashchange', warmJosephFont);
window.addEventListener('popstate', warmJosephFont);
document.querySelectorAll('[data-mobile-tab]').forEach(link => link.addEventListener('click', warmJosephFont));

function ticketEditor(panel) { const h = document.createElement('h3'); h.textContent = 'Boarding pass'; panel.append(h); toggle(panel, 'ticketVisible', '항공권 표시'); }
function renderTicket() { $('ticketCard').hidden = !config.ticketVisible; }
let cloud = null, isAdmin = false;
async function setupCloud() { const c = window.DREAM_SUPABASE || {}; if (!c.url || !c.key || !c.adminId || !window.supabase)
    return; cloud = window.supabase.createClient(c.url, c.key); const sync = session => { isAdmin = session?.user?.id === c.adminId; $('edit').hidden = !isAdmin; $('login').hidden = isAdmin; $('logout').hidden = !isAdmin; if (!isAdmin && $('editor').open)
    $('editor').close(); }; const { data } = await cloud.auth.getSession(); sync(data.session); cloud.auth.onAuthStateChange((event, session) => sync(session)); $('login').onclick = () => $('authDialog').showModal(); $('logout').onclick = () => cloud.auth.signOut(); $('authClose').onclick = () => $('authDialog').close(); $('authForm').onsubmit = async (e) => { e.preventDefault(); const { data, error } = await cloud.auth.signInWithPassword({ email: $('authEmail').value, password: $('authPassword').value }); $('authPassword').value = ''; if (error) {
    $('authStatus').textContent = error.message;
    return;
} if (data.user.id !== c.adminId) {
    await cloud.auth.signOut();
    $('authStatus').textContent = '관리자 계정이 아닙니다.';
    return;
} $('authDialog').close(); }; $('editor').querySelector('p').textContent = '저장하면 공개 사이트에 반영됩니다.'; }
async function putFile(file) { if (window.DREAM_PREVIEW_CONFIG && isAdmin)
    return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file); }); if (!isAdmin || !cloud)
    throw Error('관리자 로그인 필요'); const ext = (file.type.split('/')[1] || 'bin').replace(/[^a-z0-9]/gi, ''); const path = crypto.randomUUID() + '.' + ext; const { error } = await cloud.storage.from('dream-media').upload(path, file, { contentType: file.type }); if (error)
    throw error; return cloud.storage.from('dream-media').getPublicUrl(path).data.publicUrl; }
async function uploadMedia(next) { const cache = new Map(); async function convert(v) { if (typeof v !== 'string' || !v.startsWith('data:image/'))
    return v; if (!cache.has(v))
    cache.set(v, putFile(await (await fetch(v)).blob())); return cache.get(v); } for (const k of ['banner', 'bannerMobile', 'bannerSource', 'avatarJ', 'messageAvatarJ', 'avatarG', 'commission'])
    next[k] = await convert(next[k]); next.photos = await Promise.all(next.photos.map(convert)); next.archiveItems = normalizeArchiveItems(next.archiveItems); for (const item of next.archiveItems) item.src = await convert(item.src); return next; }
const typoMQ = matchMedia('(max-width:600px)');
function typoSettings(kind, mobile, source = config) { const textKey = kind === 'title' ? 'title' : 'logoText'; return { text: (mobile ? source[textKey + 'Mobile'] : null) || source[textKey] || '', font: (mobile ? source[kind + 'FontMobile'] : null) || source[kind + 'Font'] || 'system' }; }
function vectorMetrics(text, font) { const f = WORDMARK_GLYPHS[font]; if (!f || ![...text].every(c => f.glyphs[c]))
    return null; let x = 0, minX = 0, maxX = 0, minY = Infinity, maxY = -Infinity; const parts = []; for (const c of text) {
    const [d, w, b] = f.glyphs[c];
    if (b) {
        minX = Math.min(minX, x + b[0]);
        maxX = Math.max(maxX, x + b[2]);
        minY = Math.min(minY, b[1]);
        maxY = Math.max(maxY, b[3]);
        parts.push([d, x]);
    }
    x += w;
} maxX = Math.max(maxX, x); return { parts, x: minX, y: Number.isFinite(minY) ? minY : 0, w: Math.max(1, maxX - minX), h: Math.max(1, maxY - minY || 1), em: f.em }; }
function textWidth(text, font, size, family = '"Dream Pretendard", system-ui, sans-serif') { const m = vectorMetrics(text, font); if (m)
    return m.w / m.em * size; const c = document.createElement('canvas').getContext('2d'); c.font = `700 ${size}px ${family}`; return c.measureText(text).width; }
function drawTypography(el, text, font, size, width) { el.replaceChildren(); el.dataset.typoFont = font; el.setAttribute('aria-label', text); const m = vectorMetrics(text, font); const fit = Math.min(size, (width - (font === 'pinyon' ? 12 : 4)) / Math.max(1, textWidth(text, font, 1, getComputedStyle(el).fontFamily))); if (m && m.parts.length) {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `${m.x} ${-m.y - m.h} ${m.w} ${m.h}`);
    svg.style.width = `${m.w / m.em * fit}px`;
    svg.style.height = 'auto';
    svg.style.maxWidth = '100%';
    svg.setAttribute('aria-hidden', 'true');
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', 'scale(1 -1)');
    for (const [d, x] of m.parts) {
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', d);
        p.setAttribute('transform', `translate(${x} 0)`);
        if (font === 'regular' || font === 'bold') {
            p.setAttribute('stroke', 'currentColor');
            p.setAttribute('stroke-width', font === 'regular' ? '22' : '16');
            p.setAttribute('stroke-linejoin', 'round');
        }
        g.append(p);
    }
    svg.append(g);
    el.append(svg);
}
else {
    el.style.fontSize = fit + 'px';
    if (font === 'system' && text.includes('<3')) {
        const line = document.createElement('span');
        line.className = 'ascii-heart-line';
        el.append(line);
        const chunks = text.split('<3');
        chunks.forEach((chunk, i) => { if (i) {
            const heart = document.createElement('span');
            heart.className = 'ascii-heart';
            heart.setAttribute('aria-hidden', 'true');
            const angle = document.createElement('span');
            angle.className = 'ascii-heart-angle';
            angle.textContent = '<';
            heart.append(angle, document.createTextNode('3'));
            line.append(heart);
        } line.append(document.createTextNode(chunk)); });
    }
    else
        el.textContent = text;
} }
function renderTypography() { const el = $('editableTitle'); const { text, font } = typoSettings('title', typoMQ.matches); const width = el.clientWidth; if (width > 0)
    drawTypography(el, text, font, 22, width); }
function typographyEditor(panel, kind) { const textKey = kind === 'title' ? 'title' : 'logoText'; const box = document.createElement('div'); box.className = 'typo-editor'; const controls = []; for (const mobile of [false, true]) {
    const suffix = mobile ? 'Mobile' : '';
    const label = document.createElement('label');
    label.textContent = (mobile ? '모바일' : 'PC') + ' ' + (kind === 'title' ? '상단 제목' : '메인 로고');
    let input = (!mobile && kind === 'title') ? panel.querySelector('[name=title]') : null;
    if (!input) {
        input = document.createElement('input');
        input.name = textKey + suffix;
        input.value = config[input.name] || '';
        label.append(input);
        box.append(label);
    }
    else {
        label.textContent = 'PC 상단 제목';
        input.parentElement.firstChild.textContent = 'PC 상단 제목';
    }
    input.maxLength = 160;
    if (mobile)
        input.placeholder = '비워 두면 PC 문구 사용';
    const select = document.createElement('select');
    select.name = kind + 'Font' + suffix;
    for (const [v, t] of [['system', '기본 서체 (Pretendard)'], ['pinyon', 'Pinyon Script'], ['regular', '느좋체 R'], ['bold', '느좋체 B']])
        select.add(new Option(t, v));
    select.value = config[select.name] || 'system';
    const preview = document.createElement('div');
    preview.className = 'typo-preview';
    const note = document.createElement('small');
    box.append(select, preview, note);
    controls.push({ mobile, input, select, preview, note });
} panel.append(box); function refresh() { for (const c of controls) {
    const text = c.input.value || (c.mobile ? controls[0].input.value : '');
    const font = c.select.value;
    const width = kind === 'title' ? (c.mobile ? 210 : 640) : (c.mobile ? 285 : 430);
    const size = kind === 'title' ? 22 : font === 'pinyon' ? (c.mobile ? 48 : 60) : c.mobile ? 40 : 48;
    const used = textWidth(text, font, size);
    const count = [...text].length;
    const avg = count ? used / count : textWidth('abcdefghijklmnopqrstuvwxyz', font, size) / 26;
    const limit = Math.floor(width / Math.max(1, avg));
    c.preview.style.width = width + 'px';
    drawTypography(c.preview, text, font, size, width);
    c.note.textContent = `${count}자 · 기준 폭 ${width}px · 현재 글자 평균 기준 약 ${limit}자 / ${Math.round(used / width * 100)}% 사용` + (used > width ? ' · 넘침: 자동 축소됨' : ' · 한 줄 표시 가능') + (!vectorMetrics(text, font) && font !== 'system' ? ' · 영문 외 문자는 기본 서체 사용' : '');
} } for (const c of controls) {
    c.input.addEventListener('input', refresh);
    c.select.addEventListener('change', refresh);
} refresh(); }
window.addEventListener('resize', renderTypography);
new ResizeObserver(renderTypography).observe($('editableTitle'));
if (document.fonts) {
    document.fonts.ready.then(renderTypography);
    document.fonts.addEventListener?.('loadingdone', renderTypography);
}
init();

function refreshDayOnReturn() { if (config && config.start) day(); }
window.addEventListener('pageshow', refreshDayOnReturn);
window.addEventListener('focus', refreshDayOnReturn);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDayOnReturn(); });

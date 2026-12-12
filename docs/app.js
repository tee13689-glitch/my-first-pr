/* จดรายรับรายจ่าย — เว็บแอพสำหรับมือถือ ข้อมูลเก็บในเครื่องเท่านั้น */
(function () {
  'use strict';

  // ---------------- ข้อมูลคงที่ ----------------
  var ICON = {
    food: 'M7 3v8M5 3v4a2 2 0 004 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9',
    shop: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2',
    travel: 'M3 13l2-6h14l2 6v4H3zM7 17v2M17 17v2M3 13h18',
    bill: 'M13 2L4 14h7l-1 8 9-12h-7z',
    fun: 'M5 4h14v16H5zM10 9l5 3-5 3z',
    health: 'M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z',
    family: 'M3 11l9-7 9 7v9H3zM9 20v-6h6v6',
    other: 'M6 12h.01M12 12h.01M18 12h.01',
    salary: 'M3 7h18v12H3zM3 7l13-3v3M16 13h2',
    sell: 'M3 12V4h8l9 9-8 8zM7.5 7.5h.01',
    gift: 'M12 3v12M7 10l5 5 5-5M4 20h16',
    home: 'M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
    pie: 'M21 12a9 9 0 11-9-9v9zM14 3.2A9 9 0 0120.8 10H14z',
    plus: 'M12 5v14M5 12h14',
    back: 'M15 18l-6-6 6-6',
    next: 'M9 18l6-6-6-6',
    close: 'M6 6l12 12M18 6L6 18',
    gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
    image: 'M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 11a2 2 0 100-4 2 2 0 000 4zM21 15l-5-5L5 21',
    pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z',
    del: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
    backspace: 'M21 5H8l-6 7 6 7h13zM12 9l6 6M18 9l-6 6',
    cloud: 'M7 18h10a4 4 0 00.6-7.95A6 6 0 006.1 11.5 3.5 3.5 0 007 18z'
  };

  var CATS = {
    out: [
      { id: 'food', label: 'อาหาร', bg: '#FDEBDD' },
      { id: 'shop', label: 'ของใช้', bg: '#E6EEF9' },
      { id: 'travel', label: 'เดินทาง', bg: '#EFE8F7' },
      { id: 'bill', label: 'บิล', bg: '#FFF3C9' },
      { id: 'fun', label: 'บันเทิง', bg: '#FCE4EC' },
      { id: 'health', label: 'สุขภาพ', bg: '#DDF3EA' },
      { id: 'family', label: 'ครอบครัว', bg: '#E0F2F1' },
      { id: 'other', label: 'อื่นๆ', bg: '#ECEEEA' }
    ],
    in: [
      { id: 'salary', label: 'เงินเดือน', bg: '#DDF3EA' },
      { id: 'sell', label: 'ขายของ', bg: '#E6EEF9' },
      { id: 'gift', label: 'ได้รับโอน', bg: '#FFF3C9' },
      { id: 'inother', label: 'อื่นๆ', bg: '#ECEEEA' }
    ]
  };
  var CAT_BY_ID = {};
  CATS.out.concat(CATS.in).forEach(function (c) { CAT_BY_ID[c.id] = c; });
  var CUSTOM_BG = ['#FDEBDD', '#E6EEF9', '#EFE8F7', '#FFF3C9', '#FCE4EC', '#DDF3EA', '#E0F2F1', '#F3EAD9'];

  // หมวดที่ผู้ใช้สร้างเอง (มาจากการเลือก "อื่นๆ" แล้วพิมพ์ชื่อ)
  function catOf(id) {
    if (CAT_BY_ID[id]) return CAT_BY_ID[id];
    var c = (DB.custom || []).find(function (x) { return x.id === id; });
    return c || CAT_BY_ID.other;
  }
  function isHidden(id) { return ((DB.settings && DB.settings.hidden) || []).indexOf(id) >= 0; }
  function catsFor(type) {
    var base = CATS[type], other = base[base.length - 1];
    var mine = (DB.custom || []).filter(function (c) { return c.type === type; });
    var shown = base.slice(0, -1).filter(function (c) { return !isHidden(c.id); });
    return shown.concat(mine, [other]);   // "อื่นๆ" อยู่ท้ายสุดเสมอ ลบไม่ได้
  }
  function sameLabel(type, name, exceptId) {
    var k = keyName(name);
    return CATS[type].concat((DB.custom || []).filter(function (c) { return c.type === type; }))
      .find(function (c) { return c.id !== exceptId && keyName(c.label) === k; });
  }
  function addCustom(type, name) {
    DB.custom = DB.custom || [];
    var c = { id: 'c_' + uid(), label: name, type: type, bg: CUSTOM_BG[DB.custom.length % CUSTOM_BG.length], custom: true };
    DB.custom.push(c);
    return c;
  }
  function catIcon(c, size, sw) {
    if (c.custom) return '<span class="catletter">' + esc(firstChar(c.label)) + '</span>';
    return icon(c.id in ICON ? c.id : 'other', size, sw);
  }
  function firstChar(label) {
    // ข้ามสระนำ ให้ได้พยัญชนะหรือตัวอักษรตัวแรก
    var m = String(label).match(/[\u0E01-\u0E2Ea-zA-Z0-9]/);
    return m ? m[0].toUpperCase() : '•';
  }
  // ถ้าเลือก "อื่นๆ" แล้วพิมพ์ชื่อสั้นๆ ให้กลายเป็นหมวดใหม่ ครั้งหน้ากดได้เลย
  function promoteOther(tx) {
    var isOther = tx.cat === 'other' || tx.cat === 'inother';
    var name = (tx.note || '').trim();
    if (!isOther || !name || name.length > 20) return null;
    DB.custom = DB.custom || [];
    var key = keyName(name);
    var c = DB.custom.find(function (x) { return x.type === tx.type && keyName(x.label) === key; });
    var created = false;
    if (!c) {
      // ชื่อตรงกับหมวดที่มีอยู่แล้ว (เช่น พิมพ์ "อาหาร") ให้ใช้หมวดนั้น
      var builtin = CATS[tx.type].find(function (x) { return keyName(x.label) === key && x.id !== tx.cat; });
      if (builtin) { tx.cat = builtin.id; tx.note = ''; return null; }
      c = addCustom(tx.type, name);
      created = true;
    }
    tx.cat = c.id;
    tx.note = '';
    return created ? c : null;
  }

  // เดาหมวดจากชื่อร้าน/ผู้รับ (ถ้าเคยเลือกหมวดให้ร้านนี้แล้ว จะใช้ที่จำไว้ก่อน)
  var KEYWORDS = [
    ['travel', /grab|bolt|lineman|line man|bts|mrt|taxi|แท็กซี่|ปตท|ptt|shell|เชลล์|บางจาก|bangchak|esso|caltex|ทางด่วน|easy pass|m-?flow|รถไฟ|airasia|nok ?air|การบินไทย/i],
    ['bill', /การไฟฟ้า|การประปา|ค่าไฟ|ค่าน้ำ|\bpea\b|\bmea\b|\bmwa\b|\bpwa\b|\bais\b|true|dtac|3bb|nt broadband|ประกัน|insurance|นิติบุคคล|ค่าเช่า|บัตรเครดิต|credit card/i],
    ['shop', /7-?eleven|เซเว่น|ซีพี ออลล์|cp all|lotus|โลตัส|big ?c|บิ๊กซี|makro|แม็คโคร|tops|ท็อปส์|watsons|วัตสัน|shopee|lazada|boots|homepro|โฮมโปร|ikea|uniqlo|central|เซ็นทรัล|family ?mart|แฟมิลี่มาร์ท|lawson/i],
    ['food', /ข้าว|ก๋วยเตี๋ยว|อาหาร|ร้านอาหาร|กาแฟ|coffee|cafe|คาเฟ่|amazon|อเมซอน|starbucks|สตาร์บัคส์|kfc|mcdonald|แมคโดนัลด์|mk|เอ็มเค|swensen|ชาบู|หมูกระทะ|ส้มตำ|bakery|เบเกอรี่|ชานม|food/i],
    ['fun', /netflix|spotify|youtube|disney|major|เมเจอร์|sf ?cinema|steam|playstation|nintendo|apple\.com|itunes|คอนเสิร์ต|ticket/i],
    ['health', /โรงพยาบาล|hospital|คลินิก|clinic|ร้านยา|เภสัช|pharma|ทันตกรรม|dental|fitness|ฟิตเนส/i]
  ];

  var TH_MONTH = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  var TH_MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  // ---------------- เก็บข้อมูล ----------------
  var KEY = 'jodngern.v1';
  var DB = load();
  var cloud;   // กำหนดค่าด้านล่าง

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.tx)) {
        d.learn = d.learn || {};
        d.custom = d.custom || [];
        d.settings = d.settings || { carry: false };
        return d;
      }
    } catch (e) { /* ข้อมูลเสีย: เริ่มใหม่ */ }
    return { tx: [], learn: {}, settings: { carry: false }, custom: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); }
    catch (e) { if (!cloud.ready) toast('บันทึกไม่สำเร็จ: พื้นที่ในเครื่องเต็มหรือถูกปิดไว้'); }
    cloudPush();
  }

  // ---------------- เก็บขึ้นบัญชี Claude (เมื่อเปิดผ่าน claude.ai) ----------------
  // เก็บในพื้นที่ส่วนตัวของผู้ใช้ (data/users/<id>/) แยกเอกสารตามเดือน + เอกสาร meta
  cloud = { status: 'local', db: null, uid: null, written: {}, queue: Promise.resolve(), ready: false, retries: 0 };
  var SYNC_TEXT = {
    local: 'บันทึกไว้ในเครื่องนี้',
    connecting: 'กำลังเชื่อมกับบัญชี…',
    synced: 'บันทึกในบัญชี Claude แล้ว',
    saving: 'กำลังบันทึก…',
    offline: 'ยังเชื่อมบัญชีไม่ได้ · เก็บในเครื่องไว้ก่อน',
    error: 'บันทึกขึ้นบัญชีไม่สำเร็จ · เก็บในเครื่องไว้ก่อน'
  };

  function setStatus(st) {
    cloud.status = st;
    var el = document.querySelector('.syncchip');
    if (el) { el.setAttribute('data-s', st); el.lastChild.textContent = SYNC_TEXT[st]; }
  }

  function cloudDocs(d) {
    var out = {};
    d.tx.forEach(function (t) { var k = 'm-' + ym(t.date); (out[k] = out[k] || []).push(t); });
    Object.keys(out).forEach(function (k) { out[k] = { tx: out[k].sort(function (a, b) { return a.id < b.id ? -1 : 1; }) }; });
    out.meta = { learn: Object.keys(d.learn).map(function (k) { return [k, d.learn[k]]; }), settings: d.settings, custom: d.custom || [] };
    return out;
  }

  function cloudPush() {
    if (!cloud.ready) return;
    var want = cloudDocs(DB), jobs = [];
    Object.keys(want).forEach(function (k) {
      var str = JSON.stringify(want[k]);
      if (cloud.written[k] !== str) { cloud.written[k] = str; jobs.push([k, want[k]]); }
    });
    Object.keys(cloud.written).forEach(function (k) {
      if (!want[k]) { delete cloud.written[k]; jobs.push([k, null]); }
    });
    if (!jobs.length) return;
    setStatus('saving');
    cloud.queue = cloud.queue.then(function () {
      // เขียนทีละเอกสาร ตามลำดับ
      return jobs.reduce(function (p, j) {
        return p.then(function () {
          var ref = cloud.db.doc('data/users/' + cloud.uid + '/' + j[0]);
          return j[1] ? ref.set(j[1]) : ref.delete();
        });
      }, Promise.resolve());
    }).then(function () {
      cloud.retries = 0;
      setStatus('synced');
    }, function (e) {
      cloud.written = {};   // ครั้งหน้าเขียนใหม่ทั้งหมด
      setStatus('error');
      if (e && e.code === 'quota_exceeded') toast('พื้นที่เก็บบนบัญชีเต็ม ข้อมูลยังอยู่ในเครื่องนี้');
      else if (cloud.retries < 3) { cloud.retries++; setTimeout(cloudPush, 4000 * cloud.retries); }
    });
  }

  function applyCloud(snap) {
    var tx = [], seen = {}, meta = null, written = {};
    snap.docs.forEach(function (d) {
      var body = d.data();
      if (!body) return;
      if (d.id === 'meta') { meta = body; written.meta = JSON.stringify(body); }
      else if (/^m-/.test(d.id) && Array.isArray(body.tx)) {
        body.tx.forEach(function (t) {
          if (t && t.id && !seen[t.id]) { seen[t.id] = true; tx.push(Object.assign({}, t)); }
        });
        written[d.id] = JSON.stringify(body);
      }
    });
    var first = !cloud.ready;
    // ครั้งแรก: รายการที่มีแค่ในเครื่องนี้ ให้รวมขึ้นบัญชีด้วย ไม่ทิ้ง
    if (first) DB.tx.forEach(function (t) { if (!seen[t.id]) tx.push(t); });
    var learn = {};
    if (meta && Array.isArray(meta.learn)) meta.learn.forEach(function (p) { if (Array.isArray(p)) learn[p[0]] = p[1]; });
    if (first) Object.keys(DB.learn).forEach(function (k) { if (!learn[k]) learn[k] = DB.learn[k]; });
    var custom = (meta && Array.isArray(meta.custom)) ? meta.custom.slice() : [];
    if (first) (DB.custom || []).forEach(function (c) { if (!custom.some(function (x) { return x.id === c.id; })) custom.push(c); });
    DB = { tx: tx, learn: learn, settings: (meta && meta.settings) || DB.settings || { carry: false }, custom: custom };
    cloud.written = written;
    cloud.ready = true;
    try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* ไม่เป็นไร ข้อมูลอยู่บนบัญชีแล้ว */ }
    if (first) cloudPush();
    if (cloud.status !== 'saving') setStatus('synced');
    if ((S.view === 'home' || S.view === 'summary') && !S.sheet) render();
  }

  async function cloudStart() {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    setStatus('connecting');
    try {
      var db = await window.claude.use('db');
      var user = await window.claude.use('user');
      var uid = user ? await user.id() : null;
      if (!db || !uid) { setStatus('local'); return; }
      cloud.db = db; cloud.uid = uid;
      var timer = setTimeout(function () { if (!cloud.ready) setStatus('offline'); }, 10000);
      db.collection('data/users/' + uid).onSnapshot(function (snap) {
        if (snap.metadata.fromCache && !cloud.ready) return;   // รอข้อมูลจริงจากบัญชีก่อน
        clearTimeout(timer);
        applyCloud(snap);
      }, function () {
        clearTimeout(timer);
        setStatus(cloud.ready ? 'error' : 'offline');
      });
    } catch (e) { setStatus('local'); }
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  // ---------------- รูปสลิป (เก็บในเครื่อง ด้วย IndexedDB) ----------------
  var IMG = (function () {
    var dbp = null;
    function open() {
      if (!dbp) dbp = new Promise(function (res, rej) {
        var r = indexedDB.open('jodngern-img', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('img'); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { dbp = null; rej(r.error); };
      });
      return dbp;
    }
    function run(mode, fn) {
      return open().then(function (db) {
        return new Promise(function (res, rej) {
          var t = db.transaction('img', mode), req = fn(t.objectStore('img'));
          t.oncomplete = function () { res(req ? req.result : undefined); };
          t.onerror = t.onabort = function () { rej(t.error); };
        });
      });
    }
    return {
      put: function (id, blob) { return run('readwrite', function (st) { return st.put(blob, id); }); },
      get: function (id) { return run('readonly', function (st) { return st.get(id); }); },
      del: function (id) { return run('readwrite', function (st) { return st.delete(id); }).catch(function () {}); },
      clear: function () { return run('readwrite', function (st) { return st.clear(); }).catch(function () {}); }
    };
  })();

  // ย่อรูปสลิปเหลือกว้างไม่เกิน 900px (ยังอ่านตัวหนังสือได้) แล้วเก็บไว้คู่กับรายการ
  function storeSlipImage(txId, file) {
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var scale = Math.min(1, 900 / img.naturalWidth);
      var c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * scale);
      c.height = Math.round(img.naturalHeight * scale);
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(function (blob) {
        if (blob) IMG.put(txId, blob).catch(function () { toast('เก็บรูปสลิปไม่ได้ แต่บันทึกยอดแล้ว'); });
      }, 'image/jpeg', 0.75);
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }

  // เปิดรายการที่มาจากสลิป: โหลดรูปมาแสดง
  function loadFormImage(id) {
    if (S.formImg) { URL.revokeObjectURL(S.formImg); S.formImg = null; }
    S.formImgState = 'loading';
    IMG.get(id).then(function (blob) {
      if (!S.form || S.form.id !== id) return;
      if (blob) { S.formImg = URL.createObjectURL(blob); S.formImgState = 'ok'; }
      else S.formImgState = 'none';
      if (S.view === 'add' && !S.sheet) render();
    }, function () { S.formImgState = 'none'; if (S.view === 'add' && !S.sheet) render(); });
  }

  // ---------------- ตัวช่วย ----------------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, size, sw) {
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON[name] + '"/></svg>';
  }
  function money(n, sign) {
    var abs = Math.abs(n);
    var s = abs.toLocaleString('en-US', { minimumFractionDigits: abs % 1 ? 2 : 0, maximumFractionDigits: 2 });
    var pre = abs === 0 ? '' : sign ? (n < 0 ? '−' : '+') : (n < 0 ? '−' : '');
    return pre + '฿' + s;
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function ym(d) { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function monthName(key) { var p = key.split('-'); return TH_MONTH[+p[1] - 1] + ' ' + (+p[0] + 543); }
  function shiftMonth(key, n) { var p = key.split('-'); return ym(new Date(+p[0], +p[1] - 1 + n, 1)); }
  function dayLabel(d) {
    d = new Date(d);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var dd = new Date(d); dd.setHours(0, 0, 0, 0);
    var diff = Math.round((today - dd) / 86400000);
    if (diff === 0) return 'วันนี้';
    if (diff === 1) return 'เมื่อวาน';
    return d.getDate() + ' ' + TH_MON[d.getMonth()];
  }
  function timeLabel(d) { d = new Date(d); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function dateInputValue(d) {
    d = new Date(d);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function keyName(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }

  function guessCat(payee, type) {
    if (type === 'in') return 'gift';
    var k = keyName(payee);
    if (k && DB.learn[k] && catOf(DB.learn[k]).id === DB.learn[k] && !isHidden(DB.learn[k])) return DB.learn[k];
    for (var i = 0; i < KEYWORDS.length; i++) if (KEYWORDS[i][1].test(payee || '')) return isHidden(KEYWORDS[i][0]) ? 'other' : KEYWORDS[i][0];
    return 'other';
  }

  function monthTx(key) { return DB.tx.filter(function (t) { return ym(t.date) === key; }); }
  function totals(list) {
    var inc = 0, out = 0;
    list.forEach(function (t) { if (t.type === 'in') inc += t.amount; else out += t.amount; });
    return { inc: round2(inc), out: round2(out), net: round2(inc - out) };
  }
  function round2(n) { return Math.round(n * 100) / 100; }
  function carryInto(key) {
    if (!DB.settings.carry) return 0;
    var inc = 0, out = 0;
    DB.tx.forEach(function (t) { if (ym(t.date) < key) { if (t.type === 'in') inc += t.amount; else out += t.amount; } });
    return round2(inc - out);
  }
  function balanceOf(key) { return round2(totals(monthTx(key)).net + carryInto(key)); }

  // ---------------- สถานะหน้าจอ ----------------
  var S = {
    view: 'home',
    month: ym(new Date()),
    form: null,        // ฟอร์มจดเอง/แก้ไข
    queue: [],         // สลิปที่เลือกมา
    qi: 0,
    savedFromSlips: 0,
    sheet: null,       // 'settings' | 'image'
    sheetImage: null
  };

  var app = document.getElementById('app');
  var fileInput = document.getElementById('slipInput');
  var importInput = document.getElementById('importInput');

  function render() {
    var html = S.view === 'add' ? viewAdd()
      : S.view === 'review' ? viewReview()
      : S.view === 'summary' ? viewSummary()
      : S.view === 'cats' ? viewCats()
      : viewHome();
    if (S.sheet === 'settings') html += viewSettings();
    if (S.sheet === 'confirm') html += viewConfirm();
    if (S.sheet === 'image') html += '<div class="overlay imgview" data-act="closeSheet"><img class="fullimg" src="' + esc(S.sheetImage) + '" alt="สลิปขนาดเต็ม">' +
      '<button type="button" class="closeimg" data-act="closeSheet" aria-label="ปิดรูป">' + icon('close', 22, 2.2) + '</button></div>';
    app.innerHTML = html;
  }

  function nav(view, extra) {
    S.view = view;
    if (extra) Object.keys(extra).forEach(function (k) { S[k] = extra[k]; });
    render();
    window.scrollTo(0, 0);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  // ยืนยันในหน้าแอพเอง (บางที่ไม่แสดงกล่อง confirm ของเบราว์เซอร์)
  function askConfirm(msg, okLabel, onOk) {
    S.confirm = { msg: msg, ok: okLabel, run: onOk, back: S.sheet };
    S.sheet = 'confirm';
    render();
  }
  function viewConfirm() {
    var c = S.confirm;
    return '<div class="overlay" data-act="confirmNo"><section class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="cfMsg" data-stop="1">' +
      '<h2 id="cfMsg" class="cfmsg">' + esc(c.msg) + '</h2>' +
      '<div class="btnrow"><button type="button" class="btn" data-act="confirmNo">ยกเลิก</button>' +
      '<button type="button" class="btn dangerfill" data-act="confirmYes">' + esc(c.ok) + '</button></div></section></div>';
  }

  // ---------------- หน้าแรก ----------------
  function greeting() {
    var h = new Date().getHours();
    return h < 11 ? 'สวัสดีตอนเช้า' : h < 16 ? 'สวัสดีตอนบ่าย' : h < 19 ? 'สวัสดีตอนเย็น' : 'สวัสดีตอนค่ำ';
  }

  function txRow(t) {
    var c = catOf(t.cat);
    var title = t.note || t.payee || c.label;
    var meta = [c.label];
    if (t.note && t.payee) meta.push(t.payee);
    meta.push(t.source === 'slip' ? 'สลิป' : 'จดเอง');
    meta.push(dayLabel(t.date) + ' ' + timeLabel(t.date));
    return '<button type="button" class="tx" data-act="edit" data-id="' + t.id + '">' +
      '<span class="caticon" style="background:' + c.bg + '">' + catIcon(c, 20) + '</span>' +
      '<span class="txmain"><span class="txtitle">' + esc(title) + '</span><span class="txmeta">' + esc(meta.join(' · ')) + '</span></span>' +
      '<span class="txamt ' + (t.type === 'in' ? 'pos' : '') + '">' + money(t.type === 'in' ? t.amount : -t.amount, true) + '</span>' +
      '</button>';
  }

  function sortedTx(list) {
    return list.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date) || (b.created || 0) - (a.created || 0); });
  }

  function bottomNav(active) {
    return '<nav class="tabbar" aria-label="เมนูหลัก">' +
      '<button type="button" class="tab ' + (active === 'home' ? 'on' : '') + '" data-act="go" data-view="home">' + icon('home') + 'หน้าแรก</button>' +
      '<button type="button" class="tab" data-act="add" data-type="out" aria-label="จดรายการใหม่"><span class="fab">' + icon('plus', 26, 2.2) + '</span></button>' +
      '<button type="button" class="tab ' + (active === 'summary' ? 'on' : '') + '" data-act="go" data-view="summary">' + icon('pie') + 'สรุปเดือน</button>' +
      '</nav>';
  }

  function viewHome() {
    var key = ym(new Date());
    var t = totals(monthTx(key));
    var carry = carryInto(key);
    var bal = round2(t.net + carry);
    var now = new Date();
    var daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    var daysLeft = daysInMonth - now.getDate() + 1;
    var perDay = bal > 0 ? Math.floor(bal / daysLeft) : 0;
    var recent = sortedTx(DB.tx).slice(0, 6);

    var h = '<main class="screen withtab">' +
      '<header class="top"><div><div class="sub">' + greeting() + '</div><h1>' + monthName(key) + '</h1>' +
      '<div class="syncchip" data-s="' + cloud.status + '">' + icon('cloud', 14, 2) + '<span>' + SYNC_TEXT[cloud.status] + '</span></div></div>' +
      '<button type="button" class="iconbtn" data-act="settings" aria-label="ตั้งค่าและสำรองข้อมูล">' + icon('gear', 22) + '</button></header>' +

      '<section class="hero" aria-label="ยอดเดือนนี้">' +
      '<div class="sub light">คงเหลือเดือนนี้</div>' +
      '<div class="big ' + (bal < 0 ? 'neg' : '') + '">' + money(bal) + '</div>' +
      (bal > 0 && t.inc > 0 ? '<div class="perday">ใช้ได้อีกเฉลี่ยวันละ <b>' + money(perDay) + '</b> · เหลือ ' + daysLeft + ' วัน</div>' : '') +
      (bal < 0 ? '<div class="perday">ใช้เกินรายรับไป ' + money(-bal) + '</div>' : '') +
      '<div class="pair">' +
      '<div class="cell"><span class="sub light">รายรับ</span><span class="inc">' + money(t.inc, true) + '</span></div>' +
      '<div class="cell"><span class="sub light">รายจ่าย</span><span class="exp">' + money(-t.out, true) + '</span></div>' +
      '</div>' +
      (carry ? '<div class="carry">รวมยอดยกมาจากเดือนก่อน ' + money(carry, true) + '</div>' : '') +
      '</section>' +

      '<div class="actions">' +
      '<button type="button" class="act primary" data-act="pickSlips">' + icon('image', 26) + '<span>ดึงสลิป<br>จากแกลเลอรี่</span><small>เลือกจากอัลบั้ม SCB ได้หลายใบ</small></button>' +
      '<button type="button" class="act" data-act="add" data-type="out">' + icon('pen', 26) + '<span>จดเอง<br>(เงินสด ฯลฯ)</span></button>' +
      '</div>';

    if (!DB.tx.length) {
      h += '<section class="empty"><b>เริ่มต้นง่ายๆ</b><p>ใส่รายรับของเดือนนี้ก่อน เช่น เงินเดือน แล้วทุกครั้งที่จ่าย แอพจะหักออกจากยอดคงเหลือให้เอง</p>' +
        '<button type="button" class="btn primary" data-act="add" data-type="in">+ ใส่รายรับเดือนนี้</button></section>';
    } else {
      h += '<div class="sechead"><h2>รายการล่าสุด</h2><button type="button" class="link" data-act="go" data-view="summary">ดูทั้งหมด</button></div>' +
        '<div class="list">' + recent.map(txRow).join('') + '</div>';
    }
    return h + '</main>' + bottomNav('home');
  }

  // ---------------- จดเอง / แก้ไข ----------------
  function newForm(type, tx) {
    if (tx) {
      return { id: tx.id, type: tx.type, amount: String(tx.amount), cat: tx.cat, note: tx.note || '', payee: tx.payee || '',
        date: dateInputValue(tx.date), time: timeLabel(tx.date), source: tx.source, ref: tx.ref || null, created: tx.created };
    }
    return { id: null, type: type, amount: '', cat: type === 'in' ? 'salary' : 'food', note: '', payee: '',
      date: dateInputValue(new Date()), time: timeLabel(new Date()), source: 'manual' };
  }

  function amountText(a, type) {
    var n = a === '' ? '0' : a;
    var p = n.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (type === 'in' ? '+฿' : '−฿') + p.join('.');
  }

  function catGrid(type, selected, act) {
    return '<div class="catgrid">' + catsFor(type).map(function (c) {
      return '<button type="button" class="cat ' + (c.id === selected ? 'on' : '') + '" data-act="' + act + '" data-cat="' + c.id + '" aria-pressed="' + (c.id === selected) + '">' +
        '<span class="caticon sm" style="background:' + c.bg + '">' + catIcon(c, 18) + '</span><span class="catname">' + esc(c.label) + '</span></button>';
    }).join('') + '</div>';
  }

  function typeToggle(type, act) {
    return '<div class="seg" role="group" aria-label="ประเภท">' +
      '<button type="button" class="' + (type === 'out' ? 'on' : '') + '" data-act="' + act + '" data-type="out" aria-pressed="' + (type === 'out') + '">รายจ่าย</button>' +
      '<button type="button" class="' + (type === 'in' ? 'on' : '') + '" data-act="' + act + '" data-type="in" aria-pressed="' + (type === 'in') + '">รายรับ</button>' +
      '</div>';
  }

  function slipRow(f) {
    if (!f.id || f.source !== 'slip') return '';
    if (S.formImgState === 'ok') {
      return '<button type="button" class="slipchip" data-act="viewFormImage"><img src="' + esc(S.formImg) + '" alt=""><span><b>ดูสลิป</b>' +
        (f.payee ? '<small>' + esc(f.payee) + '</small>' : '') + '</span>' + icon('next', 18, 2) + '</button>';
    }
    if (S.formImgState === 'none') return '<div class="slipchip none">ไม่มีรูปสลิปเก็บไว้ (บันทึกก่อนแอพเริ่มเก็บรูป)</div>';
    return '<div class="slipchip none">กำลังโหลดรูปสลิป…</div>';
  }

  function viewAdd() {
    var f = S.form;
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'];
    return '<main class="screen addscreen">' +
      '<header class="bar"><button type="button" class="iconbtn plain" data-act="go" data-view="' + (S.returnTo || 'home') + '" aria-label="ปิด">' + icon('close', 22, 2) + '</button>' +
      typeToggle(f.type, 'formType') +
      (f.id ? '<button type="button" class="iconbtn plain danger" data-act="delete" aria-label="ลบรายการนี้">' + icon('del', 22) + '</button>' : '<span class="spacer"></span>') +
      '</header>' +
      '<div class="amount ' + (f.type === 'in' ? 'pos' : 'neg') + '" aria-live="polite">' + amountText(f.amount, f.type) + '</div>' +
      '<div class="daterow"><label for="fDate">วันที่</label><input id="fDate" type="date" value="' + esc(f.date) + '" data-field="date">' +
      '<label for="fTime" class="vh">เวลา</label><input id="fTime" type="time" value="' + esc(f.time) + '" data-field="time"></div>' +
      slipRow(f) +
      catGrid(f.type, f.cat, 'formCat') +
      '<div class="editcats"><button type="button" class="link" data-act="openCats" data-type="' + f.type + '">แก้ไขหมวด</button></div>' +
      '<label for="fNote" class="vh">ซื้ออะไร</label>' +
      '<input id="fNote" class="text" type="text" placeholder="' + (f.type === 'in' ? 'มาจากไหน (ไม่ใส่ก็ได้)' : 'ซื้ออะไร (ไม่ใส่ก็ได้)') + '" value="' + esc(f.note) + '" data-field="note" maxlength="60">' +
      '<div class="pad">' +
      '<div class="keys">' + keys.map(function (k) {
        return k === 'del'
          ? '<button type="button" class="key" data-act="key" data-k="del" aria-label="ลบตัวเลข">' + icon('backspace', 24) + '</button>'
          : '<button type="button" class="key" data-act="key" data-k="' + k + '">' + k + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="btn primary big" data-act="saveForm">' + (f.id ? 'บันทึกการแก้ไข' : 'บันทึก') + '</button>' +
      '</div></main>';
  }

  function pressKey(k) {
    var a = S.form.amount;
    if (k === 'del') a = a.slice(0, -1);
    else if (k === '.') { if (a.indexOf('.') >= 0) return; a = (a || '0') + '.'; }
    else {
      if (/\.\d{2}$/.test(a) || a.replace('.', '').length >= 9) return;
      a = (a === '0' ? '' : a) + k;
    }
    S.form.amount = a;
    var el = app.querySelector('.amount');
    if (el) el.textContent = amountText(a, S.form.type);
  }

  function combineDate(dateStr, timeStr) {
    var p = (dateStr || dateInputValue(new Date())).split('-');
    var t = (timeStr || '12:00').split(':');
    return new Date(+p[0], +p[1] - 1, +p[2], +t[0] || 0, +t[1] || 0).toISOString();
  }

  function upsertTx(tx) {
    var i = DB.tx.findIndex(function (x) { return x.id === tx.id; });
    if (i >= 0) DB.tx[i] = tx; else DB.tx.push(tx);
    if (tx.type === 'out' && tx.payee) DB.learn[keyName(tx.payee)] = tx.cat;
    save();
  }

  function saveForm() {
    var f = S.form;
    var amount = round2(parseFloat(f.amount));
    if (!(amount > 0)) { toast('ใส่จำนวนเงินก่อน'); return; }
    var tx = { id: f.id || uid(), type: f.type, amount: amount, cat: f.cat, note: f.note.trim(), payee: f.payee,
      date: combineDate(f.date, f.time), source: f.source, ref: f.ref || null, created: f.created || Date.now() };
    var newCat = promoteOther(tx);
    upsertTx(tx);
    var key = ym(tx.date);
    nav(S.returnTo || 'home');
    toast(newCat ? 'บันทึกแล้ว · เพิ่มหมวด "' + newCat.label + '" ไว้ให้ ครั้งหน้ากดได้เลย'
      : (f.id ? 'แก้ไขแล้ว' : 'บันทึกแล้ว') + ' · คงเหลือ' + (key === ym(new Date()) ? 'เดือนนี้ ' : ' ' + monthName(key) + ' ') + money(balanceOf(key)));
  }

  // ---------------- สลิป ----------------
  function startSlips(files) {
    files = Array.prototype.slice.call(files || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|heic|webp)$/i.test(f.name); });
    if (!files.length) return;
    S.queue.forEach(function (q) { if (q.data && q.data.imageUrl) URL.revokeObjectURL(q.data.imageUrl); });
    S.queue = files.map(function (f) { return { file: f, status: 'wait', data: null, form: null, progress: 0 }; });
    S.qi = 0;
    S.savedFromSlips = 0;
    nav('review');
    processQueue();
  }

  var processing = false;
  async function processQueue() {
    if (processing) return;
    processing = true;
    for (var i = 0; i < S.queue.length; i++) {
      var q = S.queue[i];
      if (q.status !== 'wait') continue;
      q.status = 'reading';
      if (i === S.qi && S.view === 'review') render();
      try {
        var data = await window.SlipReader.readSlip(q.file, (function (item, idx) {
          return function (m) {
            if (m.status === 'recognizing text') item.progress = m.progress;
            else if (/load|initializ/.test(m.status)) item.loading = true;
            if (idx === S.qi && S.view === 'review') updateProgress(item);
          };
        })(q, i));
        q.data = data;
        q.form = slipForm(data);
        q.dup = findDuplicate(q.form, i);
        q.status = 'ready';
      } catch (e) {
        q.status = 'error';
        q.error = (e && e.message) || String(e);
        q.data = { imageUrl: URL.createObjectURL(q.file) };
        q.form = slipForm({ amount: null, date: null, payee: '', type: 'out' });
      }
      if (i === S.qi && S.view === 'review') render();
    }
    processing = false;
  }

  function updateProgress(item) {
    var bar = app.querySelector('.ocrbar > span');
    var label = app.querySelector('.ocrlabel');
    if (bar) bar.style.width = Math.round((item.progress || 0) * 100) + '%';
    if (label && item.progress > 0) label.textContent = 'กำลังอ่านสลิป… ' + Math.round(item.progress * 100) + '%';
  }

  function slipForm(d) {
    var date = d.date ? new Date(d.date) : new Date();
    var type = d.type || 'out';
    var ref = d.qr ? 'qr:' + d.qr : (d.amount ? 'auto:' + d.amount + '|' + (d.date ? new Date(d.date).toISOString().slice(0, 16) : '') : null);
    return { id: null, type: type, amount: d.amount ? String(d.amount) : '', cat: guessCat(d.payee, type), note: '', payee: d.payee || '',
      date: dateInputValue(date), time: timeLabel(date), source: 'slip', ref: ref, readOk: !!(d.amount && d.date) };
  }

  function findDuplicate(form, idx) {
    if (!form.ref) return null;
    var saved = DB.tx.find(function (t) { return t.ref === form.ref; });
    if (saved) return { when: saved.date };
    for (var j = 0; j < idx; j++) if (S.queue[j].form && S.queue[j].form.ref === form.ref) return { inBatch: true };
    return null;
  }

  function viewReview() {
    var n = S.queue.length, q = S.queue[S.qi];
    var h = '<main class="screen review">' +
      '<header class="bar"><button type="button" class="iconbtn plain" data-act="cancelSlips" aria-label="เลิกและกลับหน้าแรก">' + icon('back', 24, 2) + '</button>' +
      '<h1 class="title">ตรวจสลิป</h1><span class="count">' + (S.qi + 1) + ' / ' + n + '</span></header>' +
      '<div class="steps">' + S.queue.map(function (_, i) { return '<span class="' + (i <= S.qi ? 'on' : '') + '"></span>'; }).join('') + '</div>';

    if (q.status === 'wait' || q.status === 'reading') {
      h += '<section class="card reading"><div class="spinner" aria-hidden="true"></div>' +
        '<div class="ocrlabel" aria-live="polite">' + (q.progress > 0 ? 'กำลังอ่านสลิป… ' + Math.round(q.progress * 100) + '%' : (q.loading ? 'กำลังเตรียมตัวอ่านภาษาไทย…' : 'กำลังอ่านสลิป…')) + '</div>' +
        '<div class="ocrbar"><span style="width:' + Math.round((q.progress || 0) * 100) + '%"></span></div>' +
        '<p class="hint">ครั้งแรกอาจใช้เวลาสักครู่ ครั้งต่อไปจะเร็วขึ้น</p></section></main>';
      return h;
    }

    var f = q.form;
    h += '<section class="card slip">' +
      '<button type="button" class="thumb" data-act="viewImage" aria-label="ดูสลิปขนาดเต็ม"><img src="' + esc(q.data.imageUrl) + '" alt=""></button>' +
      '<div class="slipinfo">' +
      '<label for="sAmt" class="sub">จำนวนเงิน (บาท)</label>' +
      '<input id="sAmt" class="amtinput ' + (f.type === 'in' ? 'pos' : 'neg') + '" type="text" inputmode="decimal" value="' + esc(f.amount) + '" placeholder="0.00" data-field="amount">' +
      '<label for="sPayee" class="sub">จ่ายให้ / ร้าน</label>' +
      '<input id="sPayee" class="text sm" type="text" value="' + esc(f.payee) + '" placeholder="ชื่อร้านหรือผู้รับ" data-field="payee" maxlength="40">' +
      (f.readOk ? '<span class="badge ok">อ่านจากสลิปอัตโนมัติ ตรวจอีกนิดก่อนบันทึก</span>'
        : '<span class="badge warn">' + (q.status === 'error' ? 'อ่านสลิปไม่สำเร็จ' : 'อ่านได้ไม่ครบ') + ' กรุณาใส่ข้อมูลที่ขาดเอง</span>') +
      '</div></section>';

    if (q.dup) {
      h += '<div class="dupnote" role="status">' + (q.dup.inBatch ? 'สลิปนี้ซ้ำกับใบก่อนหน้าในชุดนี้' : 'สลิปนี้บันทึกไปแล้วเมื่อ ' + dayLabel(q.dup.when) + ' กด "ข้าม" ได้เลย') + '</div>';
    }

    h += '<div class="row2">' + typeToggle(f.type, 'slipType') +
      '<div class="daterow compact"><label for="sDate" class="vh">วันที่</label><input id="sDate" type="date" value="' + esc(f.date) + '" data-field="date">' +
      '<label for="sTime" class="vh">เวลา</label><input id="sTime" type="time" value="' + esc(f.time) + '" data-field="time"></div></div>' +
      '<div class="sechead tight"><h2>หมวด</h2><span class="sub">แอพเดาให้ เปลี่ยนได้</span></div>' +
      catGrid(f.type, f.cat, 'slipCat') +
      '<div class="editcats"><button type="button" class="link" data-act="openCats" data-type="' + f.type + '">แก้ไขหมวด</button></div>' +
      '<label for="sNote" class="sechead tight"><h2>ซื้ออะไร <span class="sub">(ไม่ใส่ก็ได้)</span></h2></label>' +
      '<input id="sNote" class="text" type="text" placeholder="เช่น ข้าวมันไก่ + น้ำ" value="' + esc(f.note) + '" data-field="note" maxlength="60">' +
      '</main>' +
      '<div class="footbar">' +
      '<button type="button" class="btn" data-act="skipSlip">ข้าม</button>' +
      '<button type="button" class="btn primary" data-act="saveSlip">' + (S.qi < n - 1 ? 'บันทึก · ใบถัดไป' : 'บันทึก · เสร็จ') + '</button>' +
      '</div>';
    return h;
  }

  function nextSlip() {
    if (S.qi < S.queue.length - 1) {
      S.qi++;
      var q = S.queue[S.qi];
      // ข้อมูลที่บันทึกในใบก่อนอาจทำให้ใบนี้กลายเป็นสลิปซ้ำ หรือเดาหมวดได้ดีขึ้น
      if (q.form) { q.dup = findDuplicate(q.form, S.qi); if (q.data) q.form.cat = guessCat(q.form.payee, q.form.type); }
      render();
      window.scrollTo(0, 0);
    } else {
      finishSlips();
    }
  }

  function finishSlips() {
    var n = S.savedFromSlips;
    S.queue.forEach(function (q) { if (q.data && q.data.imageUrl) URL.revokeObjectURL(q.data.imageUrl); });
    S.queue = [];
    nav('home');
    if (n) toast('บันทึกสลิป ' + n + ' ใบ · คงเหลือเดือนนี้ ' + money(balanceOf(ym(new Date()))));
  }

  function saveSlip() {
    var q = S.queue[S.qi], f = q.form;
    var amount = round2(parseFloat(String(f.amount).replace(/,/g, '')));
    if (!(amount > 0)) { toast('ใส่จำนวนเงินก่อน'); var el = document.getElementById('sAmt'); if (el) el.focus(); return; }
    var id = uid();
    var stx = { id: id, type: f.type, amount: amount, cat: f.cat, note: f.note.trim(), payee: f.payee.trim(),
      date: combineDate(f.date, f.time), source: 'slip', ref: f.ref, created: Date.now() };
    var newCat = promoteOther(stx);
    if (newCat) toast('เพิ่มหมวด "' + newCat.label + '" ไว้ให้ ครั้งหน้ากดได้เลย');
    upsertTx(stx);
    storeSlipImage(id, q.file);
    S.savedFromSlips++;
    nextSlip();
  }

  // ---------------- สรุปรายเดือน ----------------
  function viewSummary() {
    var key = S.month, list = monthTx(key), t = totals(list);
    var prev = totals(monthTx(shiftMonth(key, -1)));
    var isCurrent = key === ym(new Date());
    var carry = carryInto(key);
    var bal = round2(t.net + carry);

    var h = '<main class="screen withtab">' +
      '<header class="bar"><button type="button" class="iconbtn plain" data-act="month" data-d="-1" aria-label="เดือนก่อน">' + icon('back', 22, 2) + '</button>' +
      '<h1 class="title center">สรุป ' + monthName(key) + '</h1>' +
      '<button type="button" class="iconbtn plain" data-act="month" data-d="1" aria-label="เดือนถัดไป"' + (isCurrent ? ' disabled' : '') + '>' + icon('next', 22, 2) + '</button></header>' +
      '<div class="tiles">' +
      '<div class="tile"><span class="sub">รายรับ</span><b class="pos">' + money(t.inc) + '</b></div>' +
      '<div class="tile"><span class="sub">รายจ่าย</span><b class="neg">' + money(t.out) + '</b></div>' +
      '<div class="tile dark"><span class="sub light">' + (bal >= 0 ? 'เหลือ' : 'ติดลบ') + '</span><b>' + money(bal) + '</b></div>' +
      '</div>';

    if (!list.length) {
      return h + '<section class="empty"><b>ยังไม่มีรายการในเดือนนี้</b><p>เดือนไหนมีรายการ จะสรุปให้ตรงนี้ว่าใช้จ่ายไปกับอะไรบ้าง</p></section></main>' + bottomNav('summary');
    }

    // เทียบเดือนก่อน
    if (prev.out > 0 && t.out > 0) {
      var diff = round2(t.out - prev.out);
      h += '<div class="insight">' + (diff <= 0 ? 'ใช้จ่ายน้อยกว่าเดือนก่อน ' + money(-diff) : 'ใช้จ่ายมากกว่าเดือนก่อน ' + money(diff)) + '</div>';
    }
    if (carry) h += '<div class="insight muted">รวมยอดยกมาจากเดือนก่อน ' + money(carry, true) + '</div>';

    // หมวด
    var outs = list.filter(function (x) { return x.type === 'out'; });
    if (outs.length) {
      var byCat = {};
      outs.forEach(function (x) { byCat[x.cat] = (byCat[x.cat] || 0) + x.amount; });
      var cats = Object.keys(byCat).map(function (k) { return { id: k, sum: round2(byCat[k]) }; }).sort(function (a, b) { return b.sum - a.sum; });
      var max = cats[0].sum;
      h += '<div class="sechead"><h2>ใช้จ่ายไปกับอะไร</h2></div><section class="card bars">' + cats.map(function (c, i) {
        var cat = catOf(c.id);
        var pct = Math.round(c.sum / t.out * 100);
        return '<div class="barrow"><div class="barlabel"><span><span class="dot" style="background:' + cat.bg + '">' + catIcon(cat, 14, 2) + '</span>' + esc(cat.label) + '</span>' +
          '<span><b>' + money(c.sum) + '</b> <span class="sub">· ' + pct + '%</span></span></div>' +
          '<div class="track"><span class="' + (i === 0 ? 'top' : '') + '" style="width:' + Math.max(2, Math.round(c.sum / max * 100)) + '%"></span></div></div>';
      }).join('') + '</section>';

      // ซื้ออะไรบ่อย: จัดกลุ่มตามโน้ต > ร้าน > หมวด
      var groups = {};
      outs.forEach(function (x) {
        var name = x.note || x.payee || catOf(x.cat).label;
        var k = keyName(name);
        if (!groups[k]) groups[k] = { name: name, sum: 0, n: 0 };
        groups[k].sum += x.amount; groups[k].n++;
      });
      var tops = Object.keys(groups).map(function (k) { return groups[k]; }).sort(function (a, b) { return b.sum - a.sum; }).slice(0, 5);
      h += '<div class="sechead"><h2>จ่ายอะไรมากที่สุด</h2></div><section class="list">' + tops.map(function (g, i) {
        return '<div class="tx static"><span class="rank">' + (i + 1) + '</span><span class="txmain"><span class="txtitle">' + esc(g.name) + '</span>' +
          '<span class="txmeta">' + g.n + ' ครั้ง' + (g.n > 1 ? ' · เฉลี่ย ' + money(Math.round(g.sum / g.n)) : '') + '</span></span><span class="txamt">' + money(round2(g.sum)) + '</span></div>';
      }).join('') + '</section>';
    }

    // รายการทั้งหมดของเดือน แยกตามวัน
    var byDay = [], lastDay = null;
    sortedTx(list).forEach(function (x) {
      var d = dateInputValue(x.date);
      if (d !== lastDay) { byDay.push({ label: dayLabel(x.date), items: [] }); lastDay = d; }
      byDay[byDay.length - 1].items.push(x);
    });
    h += '<div class="sechead"><h2>รายการทั้งหมด (' + list.length + ')</h2><span class="sub">แตะเพื่อแก้ไข</span></div>' +
      byDay.map(function (g) { return '<div class="daylabel">' + g.label + '</div><div class="list">' + g.items.map(txRow).join('') + '</div>'; }).join('');

    return h + '</main>' + bottomNav('summary');
  }

  // ---------------- ตั้งค่า ----------------
  function viewSettings() {
    return '<div class="overlay" data-act="closeSheet"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="setTitle" data-stop="1">' +
      '<div class="sheethead"><h2 id="setTitle">ตั้งค่า</h2><button type="button" class="iconbtn plain" data-act="closeSheet" aria-label="ปิด">' + icon('close', 22, 2) + '</button></div>' +
      '<label class="setrow" for="carry"><span><b>ยกยอดเหลือจากเดือนก่อน</b><span class="sub">เปิด: เงินที่เหลือเดือนก่อนรวมเข้ายอดคงเหลือเดือนนี้<br>ปิด: แต่ละเดือนเริ่มนับใหม่</span></span>' +
      '<input id="carry" type="checkbox" data-act="toggleCarry"' + (DB.settings.carry ? ' checked' : '') + '></label>' +
      '<div class="setgroup"><b>สำรองข้อมูล</b><span class="sub">' + (cloud.ready
        ? 'ข้อมูลเก็บในบัญชี Claude ของคุณ (เห็นได้แค่คุณ) ปิดแอพแล้วเปิดใหม่ข้อมูลยังอยู่ สำรองเป็นไฟล์เพิ่มได้เผื่อไว้'
        : 'ตอนนี้ข้อมูลเก็บในเครื่องนี้เท่านั้น ควรสำรองไว้เป็นระยะ เผื่อเปลี่ยนเครื่องหรือล้างข้อมูล Safari') + '</span>' +
      '<div class="btnrow"><button type="button" class="btn" data-act="export">บันทึกเป็นไฟล์</button><button type="button" class="btn" data-act="copyBackup">คัดลอกข้อมูล</button></div>' +
      '<div class="btnrow"><button type="button" class="btn" data-act="import">นำเข้าจากไฟล์</button><button type="button" class="btn" data-act="pasteOpen">วางข้อมูลที่คัดลอก</button></div>' +
      (S.pasteOpen ? '<label for="pasteBox" class="sub">วางข้อมูลสำรองที่คัดลอกไว้ แล้วกดนำเข้า</label><textarea id="pasteBox" class="pastebox" rows="4"></textarea>' +
        '<button type="button" class="btn primary" data-act="pasteImport">นำเข้า</button>' : '') +
      '</div>' +
      '<div class="setgroup"><b>หมวด</b><span class="sub">เพิ่มหมวดใหม่ ลบหมวดที่ไม่ใช้ หรือแก้ชื่อหมวดที่สร้างเอง</span>' +
      '<button type="button" class="btn" data-act="openCats">จัดการหมวด</button></div>' +
      '<div class="setgroup"><span class="sub">มีทั้งหมด ' + DB.tx.length + ' รายการ</span>' +
      '<button type="button" class="btn dangerbtn" data-act="wipe">ลบข้อมูลทั้งหมด</button></div>' +
      '</section></div>';
  }

  function backupJson() { return JSON.stringify({ app: 'jodngern', version: 1, exported: new Date().toISOString(), data: DB }); }
  function copyBackup() {
    var json = backupJson();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(json).then(function () { toast('คัดลอกแล้ว เอาไปวางเก็บไว้ในโน้ตได้เลย'); }, function () { toast('คัดลอกไม่ได้ ลองปุ่ม "บันทึกเป็นไฟล์"'); });
    } else toast('คัดลอกไม่ได้ ลองปุ่ม "บันทึกเป็นไฟล์"');
  }
  // ---------------- จัดการหมวด ----------------
  function viewCats() {
    var type = S.catType || 'out';
    var base = CATS[type], other = base[base.length - 1];
    var active = catsFor(type).filter(function (c) { return c.id !== other.id; });
    var hidden = base.filter(function (c) { return c.id !== other.id && isHidden(c.id); });
    var row = function (c) {
      var ic = '<span class="caticon sm" style="background:' + c.bg + '">' + catIcon(c, 18) + '</span>';
      if (S.renaming === c.id) {
        return '<div class="catrow">' + ic + '<label for="renameBox" class="vh">ชื่อหมวด</label>' +
          '<input id="renameBox" class="text sm grow" type="text" maxlength="20" value="' + esc(c.label) + '">' +
          '<button type="button" class="btn small primary" data-act="renameSave" data-id="' + esc(c.id) + '">บันทึก</button>' +
          '<button type="button" class="iconbtn plain" data-act="renameCancel" aria-label="ยกเลิก">' + icon('close', 20, 2) + '</button></div>';
      }
      return '<div class="catrow">' + ic + '<span class="customname">' + esc(c.label) + '</span>' +
        (c.custom ? '<button type="button" class="iconbtn plain" data-act="renameStart" data-id="' + esc(c.id) + '" aria-label="แก้ชื่อหมวด ' + esc(c.label) + '">' + icon('pen', 20) + '</button>' : '') +
        '<button type="button" class="iconbtn plain danger" data-act="catRemove" data-id="' + esc(c.id) + '" aria-label="ลบหมวด ' + esc(c.label) + '">' + icon('del', 20) + '</button></div>';
    };
    return '<main class="screen">' +
      '<header class="bar"><button type="button" class="iconbtn plain" data-act="go" data-view="' + (S.catsReturn || 'home') + '" aria-label="กลับ">' + icon('back', 24, 2) + '</button>' +
      '<h1 class="title">จัดการหมวด</h1></header>' +
      '<div class="catsseg">' + typeToggle(type, 'catType') + '</div>' +
      '<div class="sechead tight"><h2>หมวดที่ใช้อยู่</h2><span class="sub">' + active.length + ' หมวด</span></div>' +
      '<section class="card catlist">' + active.map(row).join('') +
      '<div class="catrow fixed"><span class="caticon sm" style="background:' + other.bg + '">' + catIcon(other, 18) + '</span>' +
      '<span class="customname">อื่นๆ <span class="sub">· ลบไม่ได้ ใช้เมื่อไม่เข้าหมวดไหน</span></span></div></section>' +
      '<label for="newCat" class="sechead tight"><h2>เพิ่มหมวดใหม่</h2></label>' +
      '<div class="addrow"><input id="newCat" class="text sm grow" type="text" maxlength="20" placeholder="' + (type === 'in' ? 'เช่น ค่าคอม, โบนัส' : 'เช่น น้ำอัดลม, ค่าเน็ต') + '">' +
      '<button type="button" class="btn primary" data-act="catAdd">เพิ่ม</button></div>' +
      (hidden.length
        ? '<div class="sechead tight"><h2>หมวดที่ลบไว้</h2><span class="sub">กดเพื่อเอากลับมาใช้</span></div><section class="card catlist">' +
          hidden.map(function (c) {
            return '<div class="catrow muted"><span class="caticon sm" style="background:' + c.bg + '">' + catIcon(c, 18) + '</span>' +
              '<span class="customname">' + esc(c.label) + '</span>' +
              '<button type="button" class="btn small" data-act="catRestore" data-id="' + c.id + '">+ เพิ่มกลับ</button></div>';
          }).join('') + '</section>'
        : '') +
      '<p class="hint catshint">ลบหมวดแล้วรายการเดิมไม่หาย หมวดที่มากับแอพเอากลับมาได้ทุกเมื่อ</p>' +
      '</main>';
  }

  function hideBuiltin(id) {
    DB.settings.hidden = (DB.settings.hidden || []).filter(function (x) { return x !== id; }).concat([id]);
    save(); render();
    toast('ลบหมวด "' + catOf(id).label + '" แล้ว · เอากลับมาได้ด้านล่าง');
  }

  function deleteCustom(id) {
    var c = (DB.custom || []).find(function (x) { return x.id === id; });
    if (!c) return;
    askConfirm('ลบหมวด "' + c.label + '"? รายการเดิมจะย้ายไปอยู่ "อื่นๆ"', 'ลบหมวด', function () {
      DB.tx.forEach(function (t) {
        if (t.cat === id) { t.cat = c.type === 'in' ? 'inother' : 'other'; if (!t.note) t.note = c.label; }
      });
      Object.keys(DB.learn).forEach(function (k) { if (DB.learn[k] === id) delete DB.learn[k]; });
      DB.custom = DB.custom.filter(function (x) { return x.id !== id; });
      save();
      render();
      toast('ลบหมวดแล้ว');
    });
  }

  function exportData() {
    var json = backupJson();
    var name = 'จดเงิน-สำรอง-' + dateInputValue(new Date()) + '.json';
    var file;
    try { file = new File([json], name, { type: 'application/json' }); } catch (e) { file = null; }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: name }).catch(function () {});
      return;
    }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function importData(file) {
    var r = new FileReader();
    r.onload = function () { importText(r.result); };
    r.readAsText(file);
  }
  function importText(text) {
    (function () {
      try {
        var obj = JSON.parse(text);
        var d = obj && obj.data ? obj.data : obj;
        if (!d || !Array.isArray(d.tx)) throw new Error('bad');
        var have = {};
        DB.tx.forEach(function (t) { have[t.id] = true; });
        var added = 0;
        d.tx.forEach(function (t) {
          if (t && t.id && !have[t.id] && t.amount > 0 && (t.type === 'in' || t.type === 'out') && !isNaN(new Date(t.date))) { DB.tx.push(t); added++; }
        });
        Object.keys(d.learn || {}).forEach(function (k) { if (!DB.learn[k]) DB.learn[k] = d.learn[k]; });
        DB.custom = DB.custom || [];
        (d.custom || []).forEach(function (c) {
          if (c && c.id && c.label && !DB.custom.some(function (x) { return x.id === c.id; })) DB.custom.push(c);
        });
        save();
        S.sheet = null; S.pasteOpen = false; render();
        toast('นำเข้า ' + added + ' รายการ');
      } catch (e) { toast('ข้อมูลนี้ไม่ใช่ข้อมูลสำรองของแอพ'); }
    })();
  }

  // ---------------- จัดการการแตะ ----------------
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || !app.contains(el)) return;
    var act = el.getAttribute('data-act');
    // แตะในแผ่นตั้งค่าไม่ปิดแผ่น
    if ((act === 'closeSheet' || act === 'confirmNo') && el.classList.contains('overlay') && e.target.closest('[data-stop]')) return;

    switch (act) {
      case 'go':
        if (el.dataset.view === 'summary' && S.view !== 'summary') S.month = ym(new Date());
        nav(el.dataset.view); break;
      case 'add':
        S.returnTo = S.view === 'summary' ? 'summary' : 'home';
        nav('add', { form: newForm(el.dataset.type) }); break;
      case 'edit':
        var tx = DB.tx.find(function (x) { return x.id === el.dataset.id; });
        if (tx) {
          S.returnTo = S.view;
          S.form = newForm(tx.type, tx);
          if (tx.source === 'slip') loadFormImage(tx.id);
          nav('add');
        }
        break;
      case 'delete':
        askConfirm('ลบรายการนี้?', 'ลบ', function () {
          var id = S.form.id;
          DB.tx = DB.tx.filter(function (x) { return x.id !== id; });
          IMG.del(id);
          save(); nav(S.returnTo || 'home'); toast('ลบแล้ว');
        });
        break;
      case 'confirmYes': var run = S.confirm.run; S.sheet = null; S.confirm = null; render(); run(); break;
      case 'confirmNo': S.sheet = S.confirm ? S.confirm.back : null; S.confirm = null; render(); break;
      case 'copyBackup': copyBackup(); break;
      case 'delCustom': deleteCustom(el.dataset.id); break;
      case 'openCats':
        S.catsReturn = S.view; S.catType = el.dataset.type || 'out'; S.renaming = null; S.sheet = null;
        nav('cats'); break;
      case 'catType': S.catType = el.dataset.type; S.renaming = null; render(); break;
      case 'catRemove':
        if (CAT_BY_ID[el.dataset.id]) hideBuiltin(el.dataset.id); else deleteCustom(el.dataset.id);
        break;
      case 'catRestore':
        DB.settings.hidden = (DB.settings.hidden || []).filter(function (x) { return x !== el.dataset.id; });
        save(); render(); toast('เอาหมวด "' + catOf(el.dataset.id).label + '" กลับมาแล้ว');
        break;
      case 'catAdd':
        var nb = document.getElementById('newCat'), name = nb ? nb.value.trim() : '';
        if (!name) { toast('พิมพ์ชื่อหมวดก่อน'); if (nb) nb.focus(); break; }
        var dupe = sameLabel(S.catType || 'out', name);
        if (dupe && isHidden(dupe.id)) {
          DB.settings.hidden = DB.settings.hidden.filter(function (x) { return x !== dupe.id; });
          save(); render(); toast('เอาหมวด "' + dupe.label + '" กลับมาแล้ว'); break;
        }
        if (dupe) { toast('มีหมวด "' + dupe.label + '" อยู่แล้ว'); break; }
        addCustom(S.catType || 'out', name); save(); render(); toast('เพิ่มหมวด "' + name + '" แล้ว');
        break;
      case 'renameStart':
        S.renaming = el.dataset.id; render();
        var rb = document.getElementById('renameBox'); if (rb) { rb.focus(); rb.select(); }
        break;
      case 'renameCancel': S.renaming = null; render(); break;
      case 'renameSave':
        var rbox = document.getElementById('renameBox'), nn = rbox ? rbox.value.trim() : '';
        var target = (DB.custom || []).find(function (x) { return x.id === el.dataset.id; });
        if (!target) break;
        if (!nn) { toast('ชื่อหมวดว่างไม่ได้'); break; }
        if (sameLabel(target.type, nn, target.id)) { toast('มีหมวดชื่อนี้อยู่แล้ว'); break; }
        target.label = nn; S.renaming = null; save(); render(); toast('แก้ชื่อหมวดแล้ว');
        break;
      case 'pasteOpen': S.pasteOpen = !S.pasteOpen; render(); break;
      case 'pasteImport': var box = document.getElementById('pasteBox'); if (box && box.value.trim()) importText(box.value.trim()); break;
      case 'formType':
        S.form.type = el.dataset.type;
        S.form.cat = el.dataset.type === 'in' ? 'salary' : 'food';
        render(); break;
      case 'formCat': S.form.cat = el.dataset.cat; render(); break;
      case 'key': pressKey(el.dataset.k); break;
      case 'saveForm': saveForm(); break;
      case 'pickSlips': fileInput.value = ''; fileInput.click(); break;
      case 'cancelSlips':
        if (S.savedFromSlips) finishSlips();
        else askConfirm('เลิกตรวจสลิปที่เหลือ?', 'เลิก', finishSlips);
        break;
      case 'slipType':
        var q = S.queue[S.qi];
        q.form.type = el.dataset.type;
        q.form.cat = el.dataset.type === 'in' ? 'gift' : guessCat(q.form.payee, 'out');
        render(); break;
      case 'slipCat': S.queue[S.qi].form.cat = el.dataset.cat; render(); break;
      case 'skipSlip': nextSlip(); break;
      case 'saveSlip': saveSlip(); break;
      case 'viewImage': S.sheet = 'image'; S.sheetImage = S.queue[S.qi].data.imageUrl; render(); break;
      case 'viewFormImage': if (S.formImg) { S.sheet = 'image'; S.sheetImage = S.formImg; render(); } break;
      case 'month': S.month = shiftMonth(S.month, +el.dataset.d); render(); break;
      case 'settings': S.sheet = 'settings'; render(); break;
      case 'closeSheet': S.sheet = null; S.pasteOpen = false; render(); break;
      case 'toggleCarry': DB.settings.carry = el.checked; save(); render(); break;
      case 'export': exportData(); break;
      case 'import': importInput.value = ''; importInput.click(); break;
      case 'wipe':
        askConfirm('ลบรายการทั้งหมด ' + DB.tx.length + ' รายการ? ย้อนกลับไม่ได้', 'ลบทั้งหมด', function () {
          DB = { tx: [], learn: {}, settings: DB.settings, custom: [] }; IMG.clear(); save(); render(); toast('ลบข้อมูลทั้งหมดแล้ว');
        });
        break;
    }
  });

  // พิมพ์ในช่องข้อความ: เก็บค่าโดยไม่วาดหน้าใหม่ (คีย์บอร์ดไม่หุบ)
  app.addEventListener('input', function (e) {
    var field = e.target.getAttribute('data-field');
    if (!field) return;
    var form = S.view === 'review' ? S.queue[S.qi] && S.queue[S.qi].form : S.form;
    if (!form) return;
    var v = e.target.value;
    if (field === 'amount') {
      v = v.replace(/[^\d.,]/g, '');
      form.amount = v.replace(/,/g, '');
      return;
    }
    form[field] = v;
  });
  // เปลี่ยนชื่อร้านแล้วเดาหมวดใหม่
  app.addEventListener('change', function (e) {
    if (e.target.id === 'sPayee' && S.view === 'review') {
      var f = S.queue[S.qi].form;
      f.cat = guessCat(f.payee, f.type);
      render();
    }
  });

  fileInput.addEventListener('change', function () { startSlips(fileInput.files); });
  importInput.addEventListener('change', function () { if (importInput.files[0]) importData(importInput.files[0]); });

  // เตรียมตัวอ่านภาษาไทยไว้ล่วงหน้าตอนเครื่องว่าง หลังเคยใช้สลิปแล้ว
  if (DB.tx.some(function (t) { return t.source === 'slip'; }) && window.requestIdleCallback) {
    requestIdleCallback(function () { if (window.SlipReader) window.SlipReader.warmUp().catch(function () {}); });
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    var hadController = !!navigator.serviceWorker.controller, reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      // มีแอพเวอร์ชันใหม่: โหลดใหม่ครั้งเดียว ถ้าไม่ได้กรอกอะไรค้างอยู่
      if (hadController && !reloading && S.view !== 'add' && S.view !== 'review') { reloading = true; location.reload(); }
    });
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }

  render();
  cloudStart();
})();

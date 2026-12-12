/* Modul Speaking SD — app tanpa build tool. Data dari data.js. */
const D = window.DATA;
const T = D.themes;
const SEM = D.semesters;
const ORDER = ["B01", "B02", "B03", "B04", "B05", "B06", "B07", "B08", "S1",
  "B09", "B10", "B11", "B12"];
const view = document.getElementById("view");
const tabs = document.getElementById("tabs");
const overlay = document.getElementById("overlay");

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let done = new Set(JSON.parse(localStorage.getItem("sd-done") || "[]"));
const K = (id, n) => id + "-" + n;
const saveDone = () => localStorage.setItem("sd-done", JSON.stringify([...done]));
const flat = (sem) => SEM.find((s) => s.id === sem).weeks.flat();

function art(c) {
  if (c.img) return `<img src="${c.img}" alt="" loading="lazy">`;
  if (c.art && c.art.kind === "number") {
    const n = Number(c.art.value) || 1;
    return `<div class="num">${n}<span class="dots">${"<i></i>".repeat(n)}</span></div>`;
  }
  if (c.art && c.art.kind === "color") {
    const light = c.art.value.toUpperCase() === "#FFFFFF" ? "box-shadow:inset 0 0 0 1px #ddd;" : "";
    return `<div class="swatch" style="background:${c.art.value};${light}"></div>`;
  }
  return `<div class="noimg">•</div>`;
}

function tabOn(name) {
  [...tabs.querySelectorAll("a")].forEach((a) =>
    a.classList.toggle("on", a.dataset.tab === name));
}

/* ---------------- beranda ---------------- */
function viewHome(sem) {
  tabOn("tema");
  const list = ORDER.filter((id) => T[id].semester === sem);
  const cards = list.map((id) => {
    const t = T[id];
    const tot = t.meetings.length;
    const ok = t.meetings.filter((m) => done.has(K(id, m.n))).length;
    return `<a class="tcard" href="#/t/${id}" style="--c:${t.warna}">
      <span class="kode">${id}</span>
      <b>${esc(t.nama)}</b>
      <small>${esc(t.sub)}</small>
      <span class="foot">${ok ? ok + "/" : ""}${tot} pertemuan</span>
    </a>`;
  }).join("");

  view.innerHTML = `
    <div class="semtabs">
      <a href="#/" class="${sem === 1 ? "on" : ""}">Semester 1</a>
      <a href="#/2" class="${sem === 2 ? "on" : ""}">Semester 2</a>
    </div>
    <h2 class="sek">${sem === 1 ? "8 tema + Show Time" : "3 tema + 5 tema baru"}</h2>
    <div class="grid">${cards}</div>
    ${sem === 2 ? `<p class="note">Tema 13–17 (School Things, Jobs, Transport, Daily Routine, Sports &amp; Play) belum ditulis. Tempatnya sudah ada di jadwal.</p>` : ""}
    <p class="note">Ketuk tema untuk melihat 8 pertemuan. Isi tiap pertemuan sama dengan file rencana mengajar.</p>`;
}

/* ---------------- satu tema ---------------- */
function viewTheme(id) {
  tabOn("tema");
  const t = T[id];
  if (!t) return (view.innerHTML = `<p class="center">Tema tidak ada.</p>`);
  const rows = t.meetings.map((m) => {
    const ok = done.has(K(id, m.n));
    return `<a class="mrow ${ok ? "ok" : ""}" href="#/m/${id}/${m.n}" style="--c:${t.warna}">
      <span class="n">${m.n}</span>
      <span class="txt"><b>${esc(m.title)}</b><small>${esc(m.kata || "")}</small></span>
      ${ok ? `<span class="cek">✓</span>` : ""}
    </a>`;
  }).join("");
  view.innerHTML = `
    <div class="mhead" style="--c:${t.warna}">
      <a class="back" href="#/${t.semester === 2 ? 2 : ""}">← Semua tema</a>
      <div class="kode">${t.id} · SEMESTER ${t.semester}</div>
      <h1>${esc(t.nama)}</h1>
      <p>${esc(t.sub)} · ${t.cards.length} kartu</p>
      <div class="chips"><span class="chip">8 pertemuan</span><span class="chip">60 menit</span>
      <span class="chip">Guru 100% Inggris</span></div>
    </div>
    <div class="mlist">${rows}</div>
    ${t.cards.length ? `<a class="btn" href="#/k/${id}" style="--c:${t.warna}">Lihat ${t.cards.length} kartu tema ini</a>` : `<p class="note">Tema ini tanpa kartu. Kata diajarkan lewat gerak, lagu, dan peran.</p>`}
    ${t.catatan ? `<p class="note">${esc(t.catatan)}</p>` : ""}`;
  window.scrollTo(0, 0);
}

/* ---------------- satu pertemuan ---------------- */
function viewMeeting(id, n) {
  tabOn("tema");
  const t = T[id];
  const m = t && t.meetings.find((x) => x.n === n);
  if (!m) return (view.innerHTML = `<p class="center">Pertemuan tidak ada.</p>`);

  const seq = flat(t.semester);
  const idx = seq.findIndex((e) => e.tema === id && e.p === n);
  const prev = idx > 0 ? seq[idx - 1] : null;
  const next = idx >= 0 && idx < seq.length - 1 ? seq[idx + 1] : null;

  let list = t.cards.filter((c) => c.meeting === n);
  let label = `Kartu pertemuan ini (${list.length})`;
  if (!list.length) { list = t.cards; label = `Semua kartu tema (${t.cards.length})`; }

  const blocks = m.blocks.map((b) => `<li><span class="t">${b.from}–${b.to}′</span>
    <div><b>${esc(b.label)}</b><p>${esc(b.text)}</p></div></li>`).join("");
  const notes = m.notes.length
    ? `<div class="notec">${m.notes.map((x) => `<div><b>${esc(x.label)}:</b> ${esc(x.text)}</div>`).join("")}</div>`
    : "";
  const strip = list.length
    ? `<h2 class="sek">${label}</h2><div class="strip">${list.map((c) =>
        `<button class="mini" data-card="${c.no}" style="--c:${t.warna}">${art(c)}<span class="word">${esc(c.word)}</span></button>`).join("")}</div>`
    : `<h2 class="sek">Kata pertemuan ini</h2><div class="chips">${t.words.filter((w) => w.meeting === n).map((w) => `<span class="chip">${esc(w.word)}</span>`).join("")}</div>`;

  const ok = done.has(K(id, n));
  view.innerHTML = `
    <div class="mhead" style="--c:${t.warna}">
      <a class="back" href="#/t/${id}">← ${esc(t.nama)}</a>
      <div class="kode">${t.id} · PERTEMUAN ${n} · MINGGU ${Math.ceil((idx + 1) / 3)}</div>
      <h1>${esc(m.title)}</h1>
      <p>${esc(t.nama)}</p>
    </div>
    <div class="meta">
      ${m.kata ? `<div><div class="l">Kata</div><div class="v">${esc(m.kata)}</div></div>` : ""}
      ${m.alat ? `<div><div class="l">Alat</div><div class="v">${esc(m.alat)}</div></div>` : ""}
      ${m.target ? `<div><div class="l">Target</div><div class="v">${esc(m.target)}</div></div>` : ""}
    </div>
    <h2 class="sek">Menit per menit</h2>
    <ol class="blocks">${blocks}</ol>
    ${notes}
    ${strip}
    <button class="btn ${ok ? "ghost" : ""}" id="tandai" style="--c:${t.warna}">
      ${ok ? "✓ Sudah diajarkan — ketuk untuk batalkan" : "Tandai sudah diajarkan"}</button>
    <div class="mlist" style="margin-top:10px">
      ${prev ? `<a class="mrow" href="#/m/${prev.tema || id}/${prev.p || 1}" style="--c:${t.warna}"><span class="txt"><b>← Sebelumnya</b><small>${prev.tema ? esc(T[prev.tema].nama) + " · P" + prev.p : "Tema baru"}</small></span></a>` : ""}
      ${next ? `<a class="mrow" href="#/m/${next.tema || id}/${next.p || 1}" style="--c:${t.warna}"><span class="txt"><b>Berikutnya →</b><small>${next.tema ? esc(T[next.tema].nama) + " · P" + next.p : "Tema baru"}</small></span></a>` : ""}
    </div>`;
  window.scrollTo(0, 0);

  const btn = document.getElementById("tandai");
  if (btn) btn.onclick = () => {
    if (done.has(K(id, n))) done.delete(K(id, n)); else done.add(K(id, n));
    saveDone(); viewMeeting(id, n);
  };
  view.querySelectorAll("[data-card]").forEach((b) => {
    b.onclick = () => openCard(list, Number(b.dataset.card) - 1, t);
  });
}

/* ---------------- kartu ---------------- */
function cardGrid(cards, t) {
  return `<div class="cgrid" data-theme="${t.id}">${cards.map((c) => `<button class="card" data-no="${c.no}"
    style="--c:${t.warna}">${art(c)}<span class="w">${esc(c.word)}</span></button>`).join("")}</div>`;
}

function viewCardsTheme(id) {
  tabOn("kartu");
  const t = T[id];
  if (!t) return (view.innerHTML = `<p class="center">Tema tidak ada.</p>`);
  view.innerHTML = `
    <div class="mhead" style="--c:${t.warna}">
      <a class="back" href="#/t/${id}">← ${esc(t.nama)}</a>
      <div class="kode">${t.id} · KARTU</div>
      <h1>${t.cards.length} kartu</h1>
      <p>Depan: gambar dan kata. Belakang: kalimat, pertanyaan, gerakan.</p>
    </div>
    ${cardGrid(t.cards, t)}
    <p class="note">Ketuk kartu untuk melihat sisi belakang. Cetak versi A6 dari file PDF tema ini.</p>`;
  window.scrollTo(0, 0);
  view.querySelectorAll("[data-no]").forEach((b) => {
    b.onclick = () => openCard(t.cards, Number(b.dataset.no) - 1, t);
  });
}

function viewCardsAll(id) {
  tabOn("kartu");
  const chips = `<div class="filter">
    <a href="#/kartu" class="${id ? "" : "on"}">Semua</a>
    ${ORDER.filter((x) => T[x].cards.length).map((x) =>
      `<a href="#/kartu/${x}" class="${x === id ? "on" : ""}">${T[x].id} ${esc(T[x].nama)}</a>`).join("")}
  </div>`;
  if (id && T[id]) {
    view.innerHTML = chips + `<h2 class="sek">${T[id].id} · ${esc(T[id].nama)} — ${T[id].cards.length} kartu</h2>` +
      cardGrid(T[id].cards, T[id]);
    view.querySelectorAll("[data-no]").forEach((b) => {
      b.onclick = () => openCard(T[id].cards, Number(b.dataset.no) - 1, T[id]);
    });
  } else {
    const html = ORDER.filter((x) => T[x].cards.length).map((x) => {
      const t = T[x];
      return `<h2 class="sek" style="color:${t.warna}">${t.id} · ${esc(t.nama)}</h2>` + cardGrid(t.cards, t);
    }).join("");
    view.innerHTML = chips + html;
    view.querySelectorAll("[data-no]").forEach((b) => {
      const grid = b.closest(".cgrid");
      const theTheme = T[grid && grid.dataset.theme];
      if (theTheme) b.onclick = () => openCard(theTheme.cards, Number(b.dataset.no) - 1, theTheme);
    });
  }
  window.scrollTo(0, 0);
}

let cur = { list: [], i: 0, t: null };
function openCard(list, i, t) {
  cur = { list, i: Math.max(0, Math.min(i, list.length - 1)), t };
  drawCard();
}
function drawCard() {
  const { list, i, t } = cur;
  const c = list[i];
  if (!c) return;
  overlay.hidden = false;
  overlay.innerHTML = `<div class="big" style="--c:${t.warna}">
    <div class="sheet">
      <div class="bar">
        <button data-x="close">Tutup</button>
        <span class="pill" style="background:${t.warna}">${t.id} · ${i + 1}/${list.length}</span>
        <button data-x="say">Balik</button>
      </div>
      <div class="art">${art(c)}</div>
      <h3>${esc(c.word)}</h3>
      <div class="kal">${esc(c.sentence)}</div>
      <dl>
        <dt>Tanya</dt><dd>${esc(c.ask)}</dd>
        <dt>Gerak</dt><dd>${esc(c.move)}</dd>
        <dt>Pertemuan</dt><dd>P${c.meeting}</dd>
      </dl>
      <div class="nav2">
        <a data-x="prev">←</a>
        <a class="next" data-x="next">Berikutnya →</a>
      </div>
    </div></div>`;
  overlay.querySelector('[data-x="close"]').onclick = () => { overlay.hidden = true; overlay.innerHTML = ""; };
  overlay.querySelector('[data-x="say"]').onclick = () => {
    const text = c.word;
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.85;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    }
  };
  overlay.querySelector('[data-x="prev"]').onclick = () => { cur.i = (i - 1 + list.length) % list.length; drawCard(); };
  overlay.querySelector('[data-x="next"]').onclick = () => { cur.i = (i + 1) % list.length; drawCard(); };
}

/* ---------------- jadwal ---------------- */
function viewJadwal(sem) {
  tabOn("jadwal");
  const s = SEM.find((x) => x.id === sem) || SEM[0];
  const weeks = s.weeks.map((week, wi) => {
    const rows = week.map((e) => {
      if (!e.tema) {
        return `<div class="jrow kosong"><span class="m">${e.m}</span><span class="dot"></span>
          <span class="t"><b>Tema baru</b><small>${esc(e.label)} — belum ditulis</small></span></div>`;
      }
      const t = T[e.tema];
      const mt = t.meetings.find((x) => x.n === e.p) || {};
      const ok = done.has(K(e.tema, e.p));
      return `<a class="jrow ${ok ? "ok" : ""}" href="#/m/${e.tema}/${e.p}" style="--c:${t.warna}">
        <span class="m">${e.m}</span><span class="dot"></span>
        <span class="t"><b>${t.id} · ${esc(t.nama)}</b><small>P${e.p} · ${esc(mt.title || "")}</small></span>
        ${ok ? `<span class="cek">✓</span>` : ""}</a>`;
    }).join("");
    return `<div class="week"><h3>Minggu ${wi + 1}</h3><div class="rows">${rows}</div></div>`;
  }).join("");

  view.innerHTML = `
    <div class="semtabs" style="margin-bottom:6px">
      <a href="#/jadwal/1" class="${s.id === 1 ? "on" : ""}">Semester 1</a>
      <a href="#/jadwal/2" class="${s.id === 2 ? "on" : ""}">Semester 2</a>
    </div>
    <h2 class="sek">3× seminggu · 60 menit · ${s.total} pertemuan</h2>
    ${weeks}`;
  window.scrollTo(0, 0);
}

/* ---------------- router ---------------- */
function render() {
  overlay.hidden = true;
  overlay.innerHTML = "";
  const h = location.hash.replace(/^#\/?/, "");
  const p = h.split("/").filter(Boolean);
  if (p[0] === "jadwal") return viewJadwal(Number(p[1]) || 1);
  if (p[0] === "t") return viewTheme(p[1]);
  if (p[0] === "m") return viewMeeting(p[1], Number(p[2]));
  if (p[0] === "k") return viewCardsTheme(p[1]);
  if (p[0] === "kartu") return viewCardsAll(p[1]);
  if (p[0] === "2") return viewHome(2);
  return viewHome(1);
}
window.addEventListener("hashchange", render);
render();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

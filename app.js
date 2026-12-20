const $ = s => document.querySelector(s);
const nama = {};
Object.values(GEJALA).flat().forEach(([k,v]) => nama[k] = v);
Object.entries(FAKTA_ANTARA).forEach(([k,v]) => nama[k] = v);
Object.entries(DIAGNOSIS).forEach(([k,v]) => nama[k] = v.n);
const label = id => `${id} ${nama[id]}`;

// Forward chaining: ulangi sampai tidak ada aturan baru yang terpicu.
function forwardChaining(fakta) {
  const memori = new Set(fakta), terpicu = new Set(), jejak = [];
  let berubah = true, putaran = 0;
  while (berubah) {
    berubah = false; putaran++;
    for (const [id, premis, hasil] of ATURAN) {
      if (terpicu.has(id)) continue;
      if (premis.every(p => memori.has(p))) {
        terpicu.add(id);
        if (!memori.has(hasil)) { memori.add(hasil); berubah = true; }
        jejak.push({putaran, id, premis, hasil});
      }
    }
  }
  return {memori, jejak};
}

const checked = new Set();
function renderSymptoms() {
  $('#symptom-groups').innerHTML = Object.entries(GEJALA).map(([g, items]) =>
    `<div class="group"><h3>${g}</h3>${items.map(([k,v]) =>
      `<label class="sym"><input type="checkbox" value="${k}"><span>${v}</span><small>${k}</small></label>`).join('')}</div>`).join('');
  document.querySelectorAll('.sym input').forEach(c => c.addEventListener('change', () => {
    c.checked ? checked.add(c.value) : checked.delete(c.value);
    renderMemory();
  }));
}
function renderMemory(derived = []) {
  const all = [...checked, ...derived];
  $('#mem-list').innerHTML = all.map(id => `<li class="${id[0]==='G'?'':'derived'}">${label(id)}</li>`).join('');
  $('#mem-count').textContent = all.length
    ? `${checked.size} fakta dari Anda${derived.length ? `, ${derived.length} fakta hasil inferensi` : ''}.`
    : 'Belum ada fakta. Pilih gejala di sebelah kiri.';
  $('#btn-run').disabled = checked.size === 0;
}
function run() {
  const {memori, jejak} = forwardChaining(checked);
  const derived = [...memori].filter(x => !checked.has(x));
  renderMemory(derived);
  const hasil = [...memori].filter(x => x[0] === 'D').map(x => ({id:x, ...DIAGNOSIS[x]}))
    .sort((a,b) => ({tinggi:0,sedang:1,rendah:2}[a.s] - {tinggi:0,sedang:1,rendah:2}[b.s]));
  $('#diagnoses').innerHTML = hasil.length ? hasil.map(d =>
    `<article class="dx ${d.s==='tinggi'?'high':''}"><span class="tag">Tingkat keparahan: ${d.s}</span>
     <h4>${d.n}</h4><p>${d.d}</p><ul>${d.t.map(t=>`<li>${t}</li>`).join('')}</ul></article>`).join('')
    : `<div class="none">Gejala yang dipilih belum cocok dengan aturan mana pun. Tambahkan gejala lain yang Anda alami, atau konsultasikan ke teknisi.</div>`;
  $('#trace').innerHTML = jejak.map(j =>
    `<li><b>Putaran ${j.putaran}, ${j.id}:</b> JIKA ${j.premis.map(label).join(' dan ')} MAKA ${label(j.hasil)}</li>`).join('') || '<li>Tidak ada aturan yang terpicu.</li>';
  $('#result').hidden = false;
  $('#result').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}
function reset() {
  checked.clear();
  document.querySelectorAll('.sym input').forEach(c => c.checked = false);
  $('#result').hidden = true; renderMemory();
}
function renderRules() {
  $('#rule-count').textContent = ATURAN.length;
  $('#rule-table').innerHTML = '<thead><tr><th>Aturan</th><th>JIKA</th><th>MAKA</th></tr></thead><tbody>' +
    ATURAN.map(([id,p,h]) => `<tr><td>${id}</td><td>${p.map(label).join(' dan ')}</td><td>${label(h)}</td></tr>`).join('') + '</tbody>';
}
$('#btn-run').addEventListener('click', run);
$('#btn-reset').addEventListener('click', reset);
renderSymptoms(); renderMemory(); renderRules();

'use strict';
var BANK = {
        pemanasan: { nama: 'Paket Pemanasan', soal: SOAL_PEMANASAN },
        paket1: { nama: 'Paket 1', soal: SOAL_PAKET1 },
        paket2: { nama: 'Paket 2', soal: SOAL_PAKET2 },
        paket3: { nama: 'Paket 3', soal: SOAL_PAKET3 },
        booster1: { nama: 'Booster 1', soal: SOAL_BOOSTER1 },
        booster2: { nama: 'Booster 2', soal: SOAL_BOOSTER2 },
        booster3: { nama: 'Booster 3', soal: SOAL_BOOSTER3 },
        paket4: { nama: 'Paket 4', soal: SOAL_PAKET4 },
        paket5: { nama: 'Paket 5', soal: SOAL_PAKET5 },
        paket6: { nama: 'Paket 6', soal: SOAL_PAKET6 },
        paket7: { nama: 'Paket 7', soal: SOAL_PAKET7 },
        booster4: { nama: 'Booster 4', soal: SOAL_BOOSTER4 },
        booster5: { nama: 'Booster 5', soal: SOAL_BOOSTER5 },
        paket8: { nama: 'Paket 8', soal: SOAL_PAKET8 },
        paket9: { nama: 'Paket 9', soal: SOAL_PAKET9 },
        paket10: { nama: 'Paket 10', soal: SOAL_PAKET10 },
        booster6: { nama: 'Booster 6', soal: SOAL_BOOSTER6 },
        booster7: { nama: 'Booster 7', soal: SOAL_BOOSTER7 },
        paket11: { nama: 'Paket 11', soal: SOAL_PAKET11 },
        paket12: { nama: 'Paket 12', soal: SOAL_PAKET12 },
        paket13: { nama: 'Paket 13', soal: SOAL_PAKET13 },
        booster8: { nama: 'Booster 8', soal: SOAL_BOOSTER8 },
        booster9: { nama: 'Booster 9', soal: SOAL_BOOSTER9 },
        paket28: { nama: 'Paket 28', soal: SOAL_PAKET28 },
        paket29: { nama: 'Paket 29', soal: SOAL_PAKET29 },
        paket30: { nama: 'Paket 30', soal: SOAL_PAKET30 },
        paket18: { nama: 'Paket 18', soal: SOAL_PAKET18 },
        paket19: { nama: 'Paket 19', soal: SOAL_PAKET19 },
        paket20: { nama: 'Paket 20', soal: SOAL_PAKET20 },
        paket21: { nama: 'Paket 21', soal: SOAL_PAKET21 },
        paket22: { nama: 'Paket 22', soal: SOAL_PAKET22 },
        paket14: { nama: 'Paket 14', soal: SOAL_PAKET14 },
        paket15: { nama: 'Paket 15', soal: SOAL_PAKET15 },
        paket16: { nama: 'Paket 16', soal: SOAL_PAKET16 },
        paket17: { nama: 'Paket 17', soal: SOAL_PAKET17 },
        booster10: { nama: 'Booster 10', soal: SOAL_BOOSTER10 },
        paket23: { nama: 'Paket 23', soal: SOAL_PAKET23 },
        paket24: { nama: 'Paket 24', soal: SOAL_PAKET24 },
        paket25: { nama: 'Paket 25', soal: SOAL_PAKET25 },
        paket26: { nama: 'Paket 26', soal: SOAL_PAKET26 },
        paket27: { nama: 'Paket 27', soal: SOAL_PAKET27 }
      };
var PAKET_AKTIF = 'pemanasan';
var SOAL = SOAL_PEMANASAN;
function setPaket(id) {
        PAKET_AKTIF = id;
        SOAL = BANK[id].soal;
        TOTAL = SOAL.length;
      }
var TOTAL = SOAL.length;
var DURASI = 30 * 60;
var LULUS = 65;
var jawaban = [];
var kini = 0;
var sisa = DURASI;
var timerId = null;
var selesai = false;
var rKini = 0;
var hanyaSalah = false;
var deadline = 0;
var hasilTerakhir = null;
var hasilOtomatis = false;
var modePulih = '';
var MAXCOBA = 3;
var waktuSoal = [];
var percobaanKe = 1;
var lastTick = 0;
var tickKe = 0;
var punyaWaktu = false;
var adaSimpanan = false;
var modeReset = 'restart';
var riwayat = {};
Object.keys(BANK).forEach(function (id) { riwayat[id] = []; });
var URUTAN_TOPIK = ['Nasionalisme', 'Integritas', 'Bela Negara', 'Pilar Negara', 'Konsensus: Pancasila', 'Konsensus: UUD 1945', 'Konsensus: NKRI', 'Konsensus: Bhinneka Tunggal Ika', 'Bahasa Indonesia'];
function el(id) { return document.getElementById(id); }
function tampil(id) {
        var screens = ['screen-start', 'screen-exam', 'screen-result', 'screen-review'];
        for (var i = 0; i < screens.length; i++) {
          el(screens[i]).classList.toggle('active', screens[i] === id);
        }
        window.scrollTo(0, 0);
      }
function fmtWaktu(d) {
        var m = Math.floor(d / 60), s = d % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      }
function fmtDurasi(dtk) {
        dtk = Math.round(dtk);
        if (dtk >= 60) return Math.floor(dtk / 60) + ' mnt ' + (dtk % 60) + ' dtk';
        return dtk + ' dtk';
      }
function fmtTanggal(iso) {
        if (!iso) return 'percobaan sebelumnya';
        var t = new Date(iso);
        if (isNaN(t.getTime())) return 'percobaan sebelumnya';
        try {
          return t.toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch (e) { return t.toLocaleString(); }
      }
function statusSoal(i) {
        if (jawaban[i] === null || jawaban[i] === undefined) return 'empty';
        return jawaban[i] === SOAL[i].kunci ? 'ok' : 'no';
      }
var KUNCI_SIMPAN = 'latihan-twk-v1';
var KUNCI_RIWAYAT = 'latihan-twk-riwayat-v1';
function simpan() {
        try {
          localStorage.setItem(KUNCI_SIMPAN, JSON.stringify({
            paket: PAKET_AKTIF,
            jawaban: jawaban,
            kini: kini,
            deadline: deadline,
            selesai: selesai,
            otomatis: hasilOtomatis,
            hasil: hasilTerakhir,
            waktuSoal: waktuSoal,
            percobaanKe: percobaanKe
          }));
        } catch (e) { /* penyimpanan tidak tersedia: latihan tetap jalan tanpa menyimpan */ }
      }
function muatRiwayat() {
        var kosong = {};
        Object.keys(BANK).forEach(function (id) { kosong[id] = []; });
        try {
          var mentah = localStorage.getItem(KUNCI_RIWAYAT);
          if (!mentah) return kosong;
          var d = JSON.parse(mentah);
          if (!d) return kosong;
          Object.keys(BANK).forEach(function (id) { if (!(d[id] instanceof Array)) d[id] = []; });
          return d;
        } catch (e) { return kosong; }
      }
function simpanRiwayat() {
        try { localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(riwayat)); } catch (e) {}
      }
riwayat = muatRiwayat();
function muatSimpanan() {
        try {
          var mentah = localStorage.getItem(KUNCI_SIMPAN);
          if (!mentah) return null;
          var d = JSON.parse(mentah);
          if (!d || !(d.jawaban instanceof Array)) return null;
          var pid = (d.paket && BANK[d.paket]) ? d.paket : 'pemanasan';
          if (d.jawaban.length !== BANK[pid].soal.length) return null;
          return d;
        } catch (e) { return null; }
      }
function bacaSimpananInfo() {
        var d = muatSimpanan();
        if (!d) return null;
        var pid = (d.paket && BANK[d.paket]) ? d.paket : 'pemanasan';
        return { paket: pid, selesai: !!d.selesai, mentah: d };
      }
function hapusSimpanan() {
        try { localStorage.removeItem(KUNCI_SIMPAN); } catch (e) {}
      }
function labelPaket() {
        el('exam-paket').textContent = BANK[PAKET_AKTIF].nama + ' · Percobaan ' + percobaanKe + ' dari ' + MAXCOBA;
      }
function mulai(ke) {
        jawaban = [];
        waktuSoal = [];
        for (var i = 0; i < TOTAL; i++) { jawaban.push(null); waktuSoal.push(0); }
        percobaanKe = ke || (riwayat[PAKET_AKTIF].length + 1);
        if (percobaanKe > MAXCOBA) percobaanKe = MAXCOBA;
        kini = 0; rKini = 0; hanyaSalah = false; selesai = false;
        hasilTerakhir = null; hasilOtomatis = false;
        punyaWaktu = true; adaSimpanan = true;
        deadline = Date.now() + DURASI * 1000;
        sisa = DURASI;
        el('filter-toggle').classList.remove('on');
        labelPaket();
        tampil('screen-exam');
        gambarSoal();
        gambarGrid();
        simpan();
        mulaiTimer();
      }
function mulaiTimer() {
        clearInterval(timerId);
        lastTick = Date.now();
        tickKe = 0;
        gambarTimer();
        timerId = setInterval(function () {
          var now = Date.now();
          var dt = (now - lastTick) / 1000;
          lastTick = now;
          if (!selesai && dt > 0 && dt <= DURASI && waktuSoal[kini] !== undefined) {
            waktuSoal[kini] += dt;
            gambarWaktuSoal();
            tickKe++;
            if (tickKe % 10 === 0) simpan(); // simpan waktu per soal berkala (tiap ±5 detik)
          }
          sisa = Math.ceil((deadline - now) / 1000);
          gambarTimer();
          if (sisa <= 0) { kumpulkan(true); }
        }, 500);
      }
function gambarWaktuSoal() {
        var w = waktuSoal[kini] || 0;
        el('q-time').textContent = 'Waktu soal ini: ' + fmtWaktu(Math.floor(w));
      }
function lanjutkan() {
        sisa = Math.ceil((deadline - Date.now()) / 1000);
        if (sisa <= 0) { kumpulkan(true); return; }
        labelPaket();
        tampil('screen-exam');
        gambarSoal();
        gambarGrid();
        mulaiTimer();
      }
function gambarTimer() {
        var t = el('timer');
        t.textContent = fmtWaktu(Math.max(sisa, 0));
        var warn = sisa <= 300 && sisa > 0;
        t.classList.toggle('warn', warn);
        el('timer-note').classList.toggle('show', warn);
      }
function gambarSoal() {
        var q = SOAL[kini];
        el('exam-pos').textContent = (kini + 1) + ' dari ' + TOTAL;
        el('q-num').textContent = 'Soal ' + (kini + 1);
        el('q-topic').textContent = q.topik;
        gambarWaktuSoal();
        el('q-stem').textContent = q.soal;
        var box = el('q-options');
        box.innerHTML = '';
        for (var i = 0; i < 5; i++) {
          (function (idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'opt' + (jawaban[kini] === idx ? ' selected' : '');
            var letter = document.createElement('span');
            letter.className = 'letter';
            letter.textContent = HURUF[idx];
            var txt = document.createElement('span');
            txt.textContent = q.opsi[idx];
            b.appendChild(letter);
            b.appendChild(txt);
            b.addEventListener('click', function () {
              jawaban[kini] = idx;
              gambarSoal();
              gambarGrid();
            });
            box.appendChild(b);
          })(i);
        }
        el('btn-prev').disabled = kini === 0;
        el('btn-next').disabled = kini === TOTAL - 1;
        var dijawab = 0;
        for (var j = 0; j < TOTAL; j++) if (jawaban[j] !== null) dijawab++;
        el('progress-fill').style.width = (dijawab / TOTAL * 100) + '%';
      }
function gambarGrid() {
        var grid = el('num-grid');
        grid.innerHTML = '';
        var dijawab = 0;
        for (var i = 0; i < TOTAL; i++) {
          if (jawaban[i] !== null) dijawab++;
          (function (idx) {
            var c = document.createElement('button');
            c.type = 'button';
            c.className = 'num-cell' + (jawaban[idx] !== null ? ' answered' : '') + (idx === kini ? ' current' : '');
            c.textContent = idx + 1;
            c.setAttribute('aria-label', 'Ke soal ' + (idx + 1));
            c.addEventListener('click', function () {
              kini = idx;
              gambarSoal();
              gambarGrid();
            });
            grid.appendChild(c);
          })(i);
        }
        el('answered-count').textContent = dijawab + ' dari ' + TOTAL + ' dijawab';
        simpan();
      }
function mintaKumpulkan() {
        var dijawab = 0;
        for (var i = 0; i < TOTAL; i++) if (jawaban[i] !== null) dijawab++;
        var kosong = TOTAL - dijawab;
        el('modal-text').textContent = kosong === 0
          ? 'Kamu sudah menjawab semua ' + TOTAL + ' soal. Setelah dikumpulkan, jawaban tidak bisa diubah lagi.'
          : 'Kamu sudah menjawab ' + dijawab + ' dari ' + TOTAL + ' soal. Masih ada ' + kosong + ' soal kosong — soal kosong nilainya 0. Tetap kumpulkan?';
        el('modal').classList.add('show');
      }
function hitungHasil() {
        var benar = 0, salah = 0, kosong = 0;
        var perTopik = {};
        var totalWaktu = 0;
        for (var i = 0; i < TOTAL; i++) {
          var t = SOAL[i].topik;
          if (!perTopik[t]) perTopik[t] = { benar: 0, total: 0, waktu: 0 };
          perTopik[t].total++;
          var w = waktuSoal[i] || 0;
          perTopik[t].waktu += w;
          totalWaktu += w;
          var st = statusSoal(i);
          if (st === 'ok') { benar++; perTopik[t].benar++; }
          else if (st === 'no') { salah++; }
          else { kosong++; }
        }
        return {
          skor: benar * 5, benar: benar, salah: salah, kosong: kosong, perTopik: perTopik,
          waktuTotal: totalWaktu, waktuPerSoal: waktuSoal.slice(), jawaban: jawaban.slice()
        };
      }
function catatPercobaan(hasil) {
        var daftar = riwayat[PAKET_AKTIF];
        var ada = false;
        for (var i = 0; i < daftar.length; i++) {
          if (daftar[i].ke === hasil.ke) { daftar[i] = hasil; ada = true; }
        }
        if (!ada) daftar.push(hasil);
        daftar.sort(function (a, b) { return (a.ke || 0) - (b.ke || 0); });
        simpanRiwayat();
      }
function kumpulkan(otomatis) {
        if (selesai) return;
        selesai = true;
        clearInterval(timerId);
        el('modal').classList.remove('show');
        hasilOtomatis = !!otomatis;
        hasilTerakhir = hitungHasil();
        hasilTerakhir.ke = percobaanKe;
        hasilTerakhir.tanggal = new Date().toISOString();
        hasilTerakhir.otomatis = hasilOtomatis;
        punyaWaktu = true;
        catatPercobaan(hasilTerakhir);
        simpan();
        sinkronSekarang();
        gambarHasil();
        tampil('screen-result');
      }
function gambarHasil() {
        var h = hasilTerakhir;
        if (!h) return;
        el('result-paket').textContent = BANK[PAKET_AKTIF].nama + ' · Rapor Analitik · Percobaan ' + (h.ke || percobaanKe) + ' dari ' + MAXCOBA;
        el('final-score').textContent = h.skor;
        var v = el('verdict');
        var lulus = h.skor >= LULUS;
        v.textContent = lulus ? 'LULUS — di atas passing grade 65' : 'BELUM LULUS — passing grade 65';
        v.className = 'verdict ' + (lulus ? 'pass' : 'fail');
        el('result-note').textContent = hasilOtomatis
          ? 'Waktu habis, jadi jawabanmu dikumpulkan otomatis.'
          : 'Kamu menjawab ' + (h.benar + h.salah) + ' dari ' + TOTAL + ' soal.';
        el('count-correct').textContent = h.benar;
        el('count-wrong').textContent = h.salah;
        el('count-empty').textContent = h.kosong;
        var adaWaktu = punyaWaktu && typeof h.waktuTotal === 'number';
        el('stat-waktu').textContent = adaWaktu ? fmtWaktu(Math.round(h.waktuTotal)) : '—';
        el('stat-rata').textContent = adaWaktu ? fmtDurasi(h.waktuTotal / TOTAL) : '—';
        el('stat-percobaan').textContent = (h.ke || percobaanKe) + ' / ' + MAXCOBA;
        var bd = el('topic-breakdown');
        bd.innerHTML = '';
        var urutan = URUTAN_TOPIK;
        for (var k = 0; k < urutan.length; k++) {
          var nama = urutan[k], d = h.perTopik[nama];
          if (!d) continue;
          var pct = d.benar / d.total * 100;
          var row = document.createElement('div');
          row.className = 'topic-row';
          var head = document.createElement('div');
          head.className = 'row-head';
          var b = document.createElement('b'); b.textContent = nama;
          var s = document.createElement('span');
          s.textContent = d.benar + ' / ' + d.total + ' benar' + (adaWaktu && typeof d.waktu === 'number' ? ' · ' + fmtDurasi(d.waktu) : '');
          head.appendChild(b); head.appendChild(s);
          var track = document.createElement('div'); track.className = 'bar-track';
          var fill = document.createElement('div');
          fill.className = 'bar-fill' + (pct < 50 ? ' low' : (pct < 100 ? ' mid' : ''));
          fill.style.width = pct + '%';
          track.appendChild(fill);
          row.appendChild(head); row.appendChild(track);
          bd.appendChild(row);
        }
        gambarDaftarSalah(h, adaWaktu);
        gambarWaktuPerSoal(h, adaWaktu);
        gambarRiwayat(h);
        gambarCatatan(h, adaWaktu);
        var penuh = riwayat[PAKET_AKTIF].length >= MAXCOBA;
        var labelRetry = penuh ? 'Batas 3 percobaan tercapai' : 'Kerjakan Lagi (Percobaan ' + (riwayat[PAKET_AKTIF].length + 1) + ')';
        el('btn-retry-1').textContent = labelRetry;
        el('btn-retry-1').disabled = penuh;
        el('btn-retry-2').textContent = labelRetry;
        el('btn-retry-2').disabled = penuh;
      }
function gambarDaftarSalah(h, adaWaktu) {
        var box = el('wrong-list');
        box.innerHTML = '';
        var ada = false;
        for (var i = 0; i < TOTAL; i++) {
          if (statusSoal(i) === 'ok') continue;
          ada = true;
          (function (idx) {
            var q = SOAL[idx];
            var item = document.createElement('button');
            item.type = 'button';
            item.className = 'wrong-item';
            var wn = document.createElement('span');
            wn.className = 'wn';
            wn.textContent = 'Soal ' + (idx + 1);
            var wd = document.createElement('span');
            wd.className = 'wd';
            var jawabTxt = (jawaban[idx] === null || jawaban[idx] === undefined)
              ? 'Kosong' : 'Jawabanmu ' + HURUF[jawaban[idx]];
            wd.textContent = q.topik + ' · ' + jawabTxt + ' · Kunci ' + HURUF[q.kunci];
            item.appendChild(wn);
            item.appendChild(wd);
            if (adaWaktu && h.waktuPerSoal) {
              var wt = document.createElement('span');
              wt.className = 'wt';
              wt.textContent = fmtWaktu(Math.round(h.waktuPerSoal[idx] || 0));
              item.appendChild(wt);
            }
            item.addEventListener('click', function () {
              rKini = idx;
              tampil('screen-review');
              gambarBahas();
            });
            box.appendChild(item);
          })(i);
        }
        if (!ada) {
          var p = document.createElement('p');
          p.className = 'kosong-note';
          p.textContent = 'Tidak ada jawaban salah atau kosong pada percobaan ini — semua soal benar.';
          box.appendChild(p);
        }
      }
function gambarWaktuPerSoal(h, adaWaktu) {
        var wrap = el('time-wrap');
        wrap.innerHTML = '';
        if (!adaWaktu || !h.waktuPerSoal) {
          var p = document.createElement('p');
          p.className = 'kosong-note';
          p.textContent = 'Data waktu per soal tidak tersimpan untuk percobaan ini.';
          wrap.appendChild(p);
          return;
        }
        var grid = document.createElement('div');
        grid.className = 'time-grid';
        for (var i = 0; i < TOTAL; i++) {
          var cell = document.createElement('div');
          cell.className = 'time-cell ' + statusSoal(i);
          var tn = document.createElement('div');
          tn.className = 'tn';
          tn.textContent = 'Soal ' + (i + 1);
          var tv = document.createElement('div');
          tv.className = 'tv';
          tv.textContent = fmtWaktu(Math.round(h.waktuPerSoal[i] || 0));
          cell.appendChild(tn);
          cell.appendChild(tv);
          grid.appendChild(cell);
        }
        wrap.appendChild(grid);
      }
function gambarRiwayat(h) {
        var box = el('attempt-history');
        box.innerHTML = '';
        var daftar = riwayat[PAKET_AKTIF].slice().sort(function (a, b) { return (a.ke || 0) - (b.ke || 0); });
        if (daftar.length === 0) daftar = [h];
        for (var i = 0; i < daftar.length; i++) {
          var r = daftar[i];
          var row = document.createElement('div');
          row.className = 'hist-row' + (r.ke === h.ke ? ' now' : '');
          var hk = document.createElement('span');
          hk.className = 'hk';
          hk.textContent = 'Percobaan ' + (r.ke || (i + 1));
          var hs = document.createElement('span');
          hs.className = 'hs';
          hs.textContent = r.skor + ' / 150';
          var hd = document.createElement('span');
          hd.className = 'hd';
          var waktuTxt = (typeof r.waktuTotal === 'number') ? ' · waktu ' + fmtWaktu(Math.round(r.waktuTotal)) : '';
          hd.textContent = r.benar + ' benar · ' + r.salah + ' salah · ' + r.kosong + ' kosong' + waktuTxt + ' · ' + fmtTanggal(r.tanggal);
          row.appendChild(hk);
          row.appendChild(hs);
          row.appendChild(hd);
          box.appendChild(row);
        }
      }
function gambarCatatan(h, adaWaktu) {
        var ul = el('report-notes');
        ul.innerHTML = '';
        var catatan = [];
        var urutan = URUTAN_TOPIK;
        var lemah = null, kuat = null;
        for (var k = 0; k < urutan.length; k++) {
          var d = h.perTopik[urutan[k]];
          if (!d || !d.total) continue;
          var pct = d.benar / d.total;
          if (!lemah || pct < lemah.pct) lemah = { nama: urutan[k], pct: pct, benar: d.benar, total: d.total };
          if (!kuat || pct > kuat.pct) kuat = { nama: urutan[k], pct: pct, benar: d.benar, total: d.total };
        }
        if (lemah && lemah.pct < 1) {
          catatan.push('Topik terlemah percobaan ini: ' + lemah.nama + ' — baru ' + lemah.benar + ' dari ' + lemah.total + ' soal benar. Ini fokus perbaikan yang paling menguntungkan untuk percobaan berikutnya.');
        }
        if (kuat && kuat.pct === 1 && (!lemah || kuat.nama !== lemah.nama)) {
          catatan.push('Topik terkuat: ' + kuat.nama + ' — semua ' + kuat.total + ' soal benar. Pertahankan.');
        }
        if (h.kosong > 0) {
          catatan.push('Masih ada ' + h.kosong + ' soal kosong. Di ujian asli soal kosong nilainya sama dengan salah (0), jadi selalu isi jawaban terbaikmu daripada dibiarkan kosong.');
        }
        if (adaWaktu && h.waktuPerSoal) {
          var rata = h.waktuTotal / TOTAL;
          catatan.push('Rata-rata waktumu ' + fmtDurasi(rata) + ' per soal; patokan dari batas 30 menit untuk 30 soal adalah 1 mnt per soal.');
          var palingLama = 0;
          for (var i = 1; i < TOTAL; i++) if ((h.waktuPerSoal[i] || 0) > (h.waktuPerSoal[palingLama] || 0)) palingLama = i;
          if ((h.waktuPerSoal[palingLama] || 0) >= 90) {
            catatan.push('Soal paling lama: Soal ' + (palingLama + 1) + ' (' + SOAL[palingLama].topik + ') — ' + fmtDurasi(h.waktuPerSoal[palingLama]) + ', dan hasilnya ' + (statusSoal(palingLama) === 'ok' ? 'benar' : (statusSoal(palingLama) === 'no' ? 'salah' : 'kosong')) + '. Soal yang menghabiskan waktu selama ini layak ditandai dulu dan dikerjakan belakangan.');
          }
        }
        var prev = null;
        for (var j = 0; j < riwayat[PAKET_AKTIF].length; j++) {
          if (riwayat[PAKET_AKTIF][j].ke === (h.ke || 0) - 1) prev = riwayat[PAKET_AKTIF][j];
        }
        if (prev) {
          var dSkor = h.skor - prev.skor;
          var arah = dSkor > 0 ? 'naik ' + dSkor + ' poin' : (dSkor < 0 ? 'turun ' + Math.abs(dSkor) + ' poin' : 'sama persis');
          var kalimat = 'Dibanding Percobaan ' + prev.ke + ' (skor ' + prev.skor + '), skormu ' + arah + ' menjadi ' + h.skor + '.';
          if (adaWaktu && typeof prev.waktuTotal === 'number') {
            var dW = Math.round(h.waktuTotal - prev.waktuTotal);
            kalimat += ' Total waktu ' + (dW < 0 ? 'lebih cepat ' + fmtDurasi(-dW) : (dW > 0 ? 'lebih lama ' + fmtDurasi(dW) : 'sama')) + ' dari percobaan sebelumnya.';
          }
          catatan.push(kalimat);
        }
        if (riwayat[PAKET_AKTIF].length >= MAXCOBA) {
          catatan.push('Kuota 3 percobaan untuk paket ini sudah habis. Riwayat ketiga percobaan di atas adalah bahan membaca pola kesalahanmu: topik yang berulang kali lemah di beberapa percobaan adalah prioritas belajar berikutnya.');
        }
        if (catatan.length === 0) catatan.push('Belum ada catatan khusus dari percobaan ini.');
        for (var n = 0; n < catatan.length; n++) {
          var li = document.createElement('li');
          li.textContent = catatan[n];
          ul.appendChild(li);
        }
      }
function renderBahas(teks) {
        var blok = String(teks).split(/\n\s*\n/);
        var html = '';
        for (var i = 0; i < blok.length; i++) {
          var b = blok[i]
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
          if (b) html += '<p>' + b + '</p>';
        }
        return html;
      }
function daftarTampil() {
        var list = [];
        for (var i = 0; i < TOTAL; i++) {
          if (!hanyaSalah || statusSoal(i) !== 'ok') list.push(i);
        }
        return list;
      }
function gambarBahas() {
        var q = SOAL[rKini];
        var st = statusSoal(rKini);
        el('review-pos').textContent = (rKini + 1) + ' dari ' + TOTAL;
        el('r-num').textContent = 'Soal ' + (rKini + 1);
        el('r-topic').textContent = q.topik;
        var rTime = el('r-time');
        if (punyaWaktu && waktuSoal[rKini] !== undefined) {
          rTime.textContent = 'Waktu: ' + fmtWaktu(Math.round(waktuSoal[rKini]));
          rTime.style.display = '';
        } else {
          rTime.textContent = '';
          rTime.style.display = 'none';
        }
        var chip = el('r-status');
        if (st === 'ok') { chip.textContent = 'Benar'; chip.className = 'status-chip ok'; }
        else if (st === 'no') { chip.textContent = 'Salah'; chip.className = 'status-chip no'; }
        else { chip.textContent = 'Kosong'; chip.className = 'status-chip empty'; }
        el('r-stem').textContent = q.soal;
        var box = el('r-options');
        box.innerHTML = '';
        for (var i = 0; i < 5; i++) {
          var d = document.createElement('div');
          var cls = 'opt review';
          var tag = '';
          if (i === q.kunci) { cls += ' correct'; tag = '<span class="tag good">KUNCI</span>'; }
          if (jawaban[rKini] === i && i !== q.kunci) { cls += ' wrongpick'; tag = '<span class="tag bad">JAWABANMU</span>'; }
          else if (jawaban[rKini] === i && i === q.kunci) { tag = '<span class="tag good">JAWABANMU ✓</span>'; }
          d.className = cls;
          var letter = document.createElement('span');
          letter.className = 'letter';
          letter.textContent = HURUF[i];
          var txt = document.createElement('span');
          txt.textContent = q.opsi[i];
          d.appendChild(letter);
          d.appendChild(txt);
          if (tag) {
            var tg = document.createElement('span');
            tg.innerHTML = tag;
            d.appendChild(tg.firstChild);
          }
          box.appendChild(d);
        }
        el('r-yours').textContent = (jawaban[rKini] === null || jawaban[rKini] === undefined)
          ? 'Tidak dijawab' : HURUF[jawaban[rKini]] + '. ' + q.opsi[jawaban[rKini]];
        el('r-key').textContent = HURUF[q.kunci] + '. ' + q.opsi[q.kunci];
        el('explain-title').textContent = PAKET_AKTIF === 'pemanasan' ? 'Cara pikirku' : 'Pembahasan';
        el('r-explain').innerHTML = renderBahas(q.bahas);
        var list = daftarTampil();
        var pos = list.indexOf(rKini);
        el('btn-rprev').disabled = pos <= 0;
        el('btn-rnext').disabled = pos === -1 || pos >= list.length - 1;
        gambarGridBahas();
      }
function gambarGridBahas() {
        var grid = el('review-grid');
        grid.innerHTML = '';
        var benar = 0;
        for (var i = 0; i < TOTAL; i++) {
          if (statusSoal(i) === 'ok') benar++;
          (function (idx) {
            var c = document.createElement('button');
            c.type = 'button';
            c.className = 'num-cell ' + statusSoal(idx) + (idx === rKini ? ' current' : '');
            c.textContent = idx + 1;
            c.setAttribute('aria-label', 'Pembahasan soal ' + (idx + 1));
            c.addEventListener('click', function () {
              if (hanyaSalah && statusSoal(idx) === 'ok') {
                hanyaSalah = false;
                el('filter-toggle').classList.remove('on');
              }
              rKini = idx;
              gambarBahas();
            });
            grid.appendChild(c);
          })(i);
        }
        el('review-count').textContent = benar + ' benar dari ' + TOTAL + ' soal';
      }
function langkahBahas(arah) {
        var list = daftarTampil();
        var pos = list.indexOf(rKini);
        if (pos === -1) {
          // soal saat ini tersembunyi oleh filter; lompat ke yang terdekat
          for (var i = 0; i < list.length; i++) {
            if ((arah > 0 && list[i] > rKini) || (arah < 0 && list[i] < rKini)) {
              rKini = list[i]; gambarBahas(); return;
            }
          }
          return;
        }
        var baru = pos + arah;
        if (baru >= 0 && baru < list.length) { rKini = list[baru]; gambarBahas(); }
      }
var KARTU = {
        pemanasan: { line: 'attempt-line', stats: 'pkg-stats', panel: 'resume-panel', title: 'resume-title', text: 'resume-text', main: 'btn-resume-main', reset: 'btn-resume-reset', start: 'btn-start', wipe: 'btn-wipe' },
        paket1: { line: 'attempt-line-p1', stats: 'pkg-stats-p1', panel: 'resume-panel-p1', title: 'resume-title-p1', text: 'resume-text-p1', main: 'btn-resume-main-p1', reset: 'btn-resume-reset-p1', start: 'btn-start-p1', wipe: 'btn-wipe-p1' },
        paket2: { line: 'attempt-line-p2', stats: 'pkg-stats-p2', panel: 'resume-panel-p2', title: 'resume-title-p2', text: 'resume-text-p2', main: 'btn-resume-main-p2', reset: 'btn-resume-reset-p2', start: 'btn-start-p2', wipe: 'btn-wipe-p2' },
        paket3: { line: 'attempt-line-p3', stats: 'pkg-stats-p3', panel: 'resume-panel-p3', title: 'resume-title-p3', text: 'resume-text-p3', main: 'btn-resume-main-p3', reset: 'btn-resume-reset-p3', start: 'btn-start-p3', wipe: 'btn-wipe-p3' },
        booster1: { line: 'attempt-line-b1', stats: 'pkg-stats-b1', panel: 'resume-panel-b1', title: 'resume-title-b1', text: 'resume-text-b1', main: 'btn-resume-main-b1', reset: 'btn-resume-reset-b1', start: 'btn-start-b1', wipe: 'btn-wipe-b1' },
        booster2: { line: 'attempt-line-b2', stats: 'pkg-stats-b2', panel: 'resume-panel-b2', title: 'resume-title-b2', text: 'resume-text-b2', main: 'btn-resume-main-b2', reset: 'btn-resume-reset-b2', start: 'btn-start-b2', wipe: 'btn-wipe-b2' }
      };
var modeKartu = { pemanasan: '', paket1: '', paket2: '', paket3: '', booster1: '', booster2: '' };
var simpanPaket = null;
var simpanSelesai = false;
var simpanMentah = null;
function segarkanBeranda() {
        var info = bacaSimpananInfo();
        simpanPaket = info ? info.paket : null;
        simpanSelesai = info ? info.selesai : false;
        simpanMentah = info ? info.mentah : null;
        Object.keys(KARTU).forEach(function (id) { segarkanKartu(id); });
      }
function segarkanKartu(id) {
        var K = KARTU[id];
        var daftar = riwayat[id];
        var used = daftar.length;
        var penuh = used >= MAXCOBA;
        var line = el(K.line);
        line.innerHTML = '';
        var lbl = document.createElement('span');
        lbl.textContent = 'Percobaan terpakai:';
        line.appendChild(lbl);
        for (var i = 0; i < MAXCOBA; i++) {
          var dot = document.createElement('span');
          dot.className = 'dot' + (i < used ? ' used' : '');
          line.appendChild(dot);
        }
        var sisaTxt = document.createElement('span');
        sisaTxt.textContent = used + ' dari ' + MAXCOBA + (penuh ? ' — kuota habis' : ' · sisa ' + (MAXCOBA - used));
        line.appendChild(sisaTxt);
        var stats = el(K.stats);
        if (used > 0) {
          var best = null, last = null;
          for (var j = 0; j < daftar.length; j++) {
            var r = daftar[j];
            if (best === null || r.skor > best) best = r.skor;
            if (last === null || (r.ke || 0) > (last.ke || 0)) last = r;
          }
          stats.innerHTML = '';
          var b1 = document.createElement('b'); b1.textContent = 'Skor terbaik: ' + best + ' dari 150';
          var b2 = document.createElement('b'); b2.textContent = 'Skor terakhir: ' + last.skor + ' dari 150';
          stats.appendChild(b1);
          stats.appendChild(document.createTextNode(' · '));
          stats.appendChild(b2);
        } else {
          stats.textContent = 'Belum pernah dikerjakan.';
        }
        var panel = el(K.panel);
        var milikku = (simpanPaket === id && simpanMentah);
        if (milikku && !simpanSelesai) {
          modeKartu[id] = 'lanjut';
          modePulih = 'lanjut';
          var dj = 0;
          for (var k = 0; k < simpanMentah.jawaban.length; k++) if (simpanMentah.jawaban[k] !== null && simpanMentah.jawaban[k] !== undefined) dj++;
          var sisaPulih = Math.max(Math.ceil(((simpanMentah.deadline || 0) - Date.now()) / 1000), 0);
          el(K.title).textContent = 'Latihan belum selesai';
          el(K.text).textContent = 'Percobaan ' + (simpanMentah.percobaanKe || 1) + ': kamu sudah menjawab ' + dj + ' dari ' + BANK[id].soal.length + ' soal, dan sisa waktumu ' + fmtWaktu(sisaPulih) + '. Progresmu tersimpan otomatis di perangkat ini — lanjutkan kapan saja.';
          el(K.main).textContent = 'Lanjutkan Latihan';
          var rr = el(K.reset);
          rr.textContent = 'Ulangi Percobaan Ini';
          rr.disabled = false;
          panel.hidden = false;
          el(K.start).hidden = true;
        } else if (milikku && simpanSelesai && simpanMentah.hasil) {
          modeKartu[id] = 'hasil';
          modePulih = 'hasil';
          var h = simpanMentah.hasil;
          el(K.title).textContent = 'Hasil terakhir tersimpan';
          el(K.text).textContent = 'Skor terakhirmu ' + h.skor + ' dari 150 (' + h.benar + ' benar, ' + h.salah + ' salah, ' + h.kosong + ' kosong) pada Percobaan ' + (h.ke || simpanMentah.percobaanKe || 1) + '. Rapor lengkapnya — jawaban salah, waktu per soal, dan riwayat percobaan — tetap tersimpan di perangkat ini.';
          el(K.main).textContent = 'Lihat Rapor Terakhir';
          var rr2 = el(K.reset);
          rr2.textContent = penuh ? 'Batas 3 percobaan tercapai' : 'Kerjakan Lagi';
          rr2.disabled = penuh;
          panel.hidden = false;
          el(K.start).hidden = true;
        } else if (used > 0) {
          modeKartu[id] = 'arsip';
          var lastRec = daftar[daftar.length - 1];
          el(K.title).textContent = 'Hasil terakhir tersimpan';
          el(K.text).textContent = 'Skor terakhirmu ' + lastRec.skor + ' dari 150 (' + lastRec.benar + ' benar, ' + lastRec.salah + ' salah, ' + lastRec.kosong + ' kosong) pada Percobaan ' + (lastRec.ke || used) + '. Rapor lengkapnya tetap tersimpan di perangkat ini.';
          el(K.main).textContent = 'Lihat Rapor Terakhir';
          var rr3 = el(K.reset);
          rr3.textContent = penuh ? 'Batas 3 percobaan tercapai' : 'Kerjakan Lagi';
          rr3.disabled = penuh;
          panel.hidden = false;
          el(K.start).hidden = true;
        } else {
          modeKartu[id] = '';
          panel.hidden = true;
          var bs = el(K.start);
          bs.hidden = false;
          bs.disabled = penuh;
          bs.textContent = penuh ? 'Batas 3 percobaan tercapai' : 'Mulai Latihan';
        }
        el(K.wipe).hidden = !penuh;
      }
function tampilkanHasil(id) {
        var daftar = riwayat[id];
        if (!daftar || daftar.length === 0) return;
        var rec = daftar[daftar.length - 1];
        setPaket(id);
        hasilTerakhir = rec;
        hasilOtomatis = !!rec.otomatis;
        selesai = true;
        percobaanKe = rec.ke || percobaanKe;
        var i;
        if (rec.jawaban instanceof Array && rec.jawaban.length === TOTAL) jawaban = rec.jawaban.slice();
        else { jawaban = []; for (i = 0; i < TOTAL; i++) jawaban.push(null); }
        if (rec.waktuPerSoal instanceof Array && rec.waktuPerSoal.length === TOTAL) { waktuSoal = rec.waktuPerSoal.slice(); punyaWaktu = true; }
        else { waktuSoal = []; for (i = 0; i < TOTAL; i++) waktuSoal.push(0); punyaWaktu = false; }
        gambarHasil();
        tampil('screen-result');
      }
function cobaMulai(id, ke) {
        var info = bacaSimpananInfo();
        if (info && info.paket !== id && !info.selesai) { mintaMulaiBaru('ganti', id, ke); return; }
        setPaket(id);
        mulai(ke);
      }
function aksiResumeMain(id) {
        var m = modeKartu[id];
        if (m === 'arsip') { tampilkanHasil(id); return; }
        if (m === 'hasil') {
          if (PAKET_AKTIF !== id || !hasilTerakhir) pulihkanState();
          gambarHasil();
          tampil('screen-result');
        } else if (m === 'lanjut') {
          if (PAKET_AKTIF !== id) pulihkanState();
          lanjutkan();
        }
      }
function aksiResumeReset(id) {
        if (modeKartu[id] === 'lanjut') mintaMulaiBaru('restart', id);
        else mintaMulaiBaru('next', id, riwayat[id].length + 1);
      }
function buatKartuDinamis(id, grid) {
        var suffix = id.indexOf('booster') === 0 ? '-b' + id.slice(7) : '-p' + id.slice(5);
        KARTU[id] = { line: 'attempt-line' + suffix, stats: 'pkg-stats' + suffix, panel: 'resume-panel' + suffix, title: 'resume-title' + suffix, text: 'resume-text' + suffix, main: 'btn-resume-main' + suffix, reset: 'btn-resume-reset' + suffix, start: 'btn-start' + suffix, wipe: 'btn-wipe' + suffix };
        modeKartu[id] = '';
        var card = document.createElement('div');
        card.className = 'pkg-card';
        card.style.marginBottom = '20px';
        var boost = id.indexOf('booster') === 0;
        card.innerHTML =
          '<div class="pkg-top"><h3>' + BANK[id].nama + '</h3><span class="pkg-badge">Bisa dikerjakan</span></div>' +
          '<p class="pkg-desc">30 soal HOTS anti-loop: kelima opsi sama-sama masuk akal, kunci ditentukan satu pembeda spesifik — bukan hafalan dan bukan tebakan eliminasi. Tiap soal dibahas dalam empat bagian — soal ini membahas apa, dari sisi kisi-kisi, proses memilih jawaban, dan contoh soal serupa.</p>' +
          '<div class="info-grid">' +
          '<div class="info-cell"><div class="num">30</div><div class="lbl">soal pilihan ganda</div></div>' +
          '<div class="info-cell"><div class="num">30:00</div><div class="lbl">menit waktu pengerjaan</div></div>' +
          '<div class="info-cell"><div class="num">150</div><div class="lbl">skor maksimal (benar × 5)</div></div>' +
          '<div class="info-cell"><div class="num">65</div><div class="lbl">passing grade TWK</div></div></div>' +
          '<div class="topic-list"><h2>Isi soal</h2><ul>' +
          '<li><span>Nasionalisme</span><span>7 soal</span></li>' +
          '<li><span>Integritas</span><span>5 soal</span></li>' +
          '<li><span>Bela Negara</span><span>6 soal</span></li>' +
          '<li><span>Empat Konsensus Kebangsaan</span><span>8 soal</span></li>' +
          '<li><span>Bahasa Indonesia</span><span>4 soal</span></li></ul></div>' +
          '<div class="attempt-line" id="attempt-line' + suffix + '"></div>' +
          '<p class="pkg-stats" id="pkg-stats' + suffix + '"></p>' +
          '<div class="resume-panel" id="resume-panel' + suffix + '" hidden>' +
          '<h2 id="resume-title' + suffix + '">Latihan tersimpan</h2><p id="resume-text' + suffix + '"></p>' +
          '<div class="resume-actions"><button class="btn primary" id="btn-resume-main' + suffix + '">Lanjutkan Latihan</button>' +
          '<button class="btn ghost-danger" id="btn-resume-reset' + suffix + '">Mulai dari Awal</button></div></div>' +
          '<button class="btn primary big" id="btn-start' + suffix + '">Mulai Latihan</button>' +
          '<button class="link-btn" id="btn-wipe' + suffix + '" hidden>Hapus seluruh riwayat percobaan &amp; mulai dari nol</button>';
        grid.appendChild(card);
        ikatTombolPaket(id);
      }
function buatKartuTerkunci(nama, meta, grid, boost) {
        var card = document.createElement('div');
        card.className = 'pkg-mini' + (boost ? ' boost' : '');
        card.setAttribute('aria-disabled', 'true');
        var nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = nama;
        var mt = document.createElement('div'); mt.className = 'meta'; mt.textContent = meta;
        var soon = document.createElement('span'); soon.className = 'soon'; soon.textContent = 'Segera hadir · Terkunci';
        card.appendChild(nm); card.appendChild(mt); card.appendChild(soon);
        grid.appendChild(card);
      }
function buatDaftarPaket() {
        var g = el('grid-paket');
        for (var n = 4; n <= 30; n++) {
          var pid = 'paket' + n;
          if (BANK[pid]) buatKartuDinamis(pid, g);
          else buatKartuTerkunci('Paket ' + n, '30 soal · campuran sedang–kompleks', g, false);
        }
        var b = el('grid-booster');
        for (var m = 3; m <= 10; m++) {
          var bid = 'booster' + m;
          if (BANK[bid]) buatKartuDinamis(bid, b);
          else buatKartuTerkunci('Booster ' + m, '30 soal · kesulitan absolut', b, true);
        }
      }
function ikatTombolPaket(id) {
        var K = KARTU[id];
        el(K.start).addEventListener('click', function () { cobaMulai(id); });
        el(K.main).addEventListener('click', function () { aksiResumeMain(id); });
        el(K.reset).addEventListener('click', function () { aksiResumeReset(id); });
        el(K.wipe).addEventListener('click', function () { mintaMulaiBaru('wipe', id); });
      }
['pemanasan', 'paket1', 'paket2', 'paket3', 'booster1', 'booster2'].forEach(ikatTombolPaket);
el('btn-prev').addEventListener('click', function () { if (kini > 0) { kini--; gambarSoal(); gambarGrid(); } });
el('btn-next').addEventListener('click', function () { if (kini < TOTAL - 1) { kini++; gambarSoal(); gambarGrid(); } });
el('btn-submit').addEventListener('click', mintaKumpulkan);
el('modal-cancel').addEventListener('click', function () { el('modal').classList.remove('show'); });
el('modal-ok').addEventListener('click', function () { kumpulkan(false); });
el('modal').addEventListener('click', function (e) { if (e.target === el('modal')) el('modal').classList.remove('show'); });
el('btn-to-review').addEventListener('click', function () {
        rKini = 0;
        tampil('screen-review');
        gambarBahas();
      });
el('btn-back-result').addEventListener('click', function () { tampil('screen-result'); });
var paketTarget = 'pemanasan';
var targetKe = 1;
function mintaMulaiBaru(mode, id, ke) {
        paketTarget = id || PAKET_AKTIF;
        targetKe = ke || (riwayat[paketTarget].length + 1);
        var nama = BANK[paketTarget].nama;
        var info = bacaSimpananInfo();
        if (mode === 'next' && info && info.paket !== paketTarget && !info.selesai) mode = 'ganti';
        modeReset = mode;
        var t = el('reset-title'), p = el('reset-text'), ok = el('reset-ok');
        if (mode === 'next') {
          t.textContent = 'Mulai percobaan berikutnya?';
          p.textContent = 'Hasil percobaan ini sudah tersimpan permanen di riwayat rapor ' + nama + ' dan tidak akan hilang. Kamu akan mulai Percobaan ' + targetKe + ' dari ' + MAXCOBA + ' dari soal pertama dengan waktu penuh 30 menit.';
          ok.textContent = 'Ya, mulai percobaan baru';
        } else if (mode === 'ganti') {
          t.textContent = 'Ganti paket latihan?';
          p.textContent = BANK[info.paket].nama + ' masih punya percobaan yang belum selesai. Memulai ' + nama + ' akan membuang percobaan yang belum selesai itu. Riwayat percobaan yang sudah selesai — di paket mana pun — tidak ikut terhapus.';
          ok.textContent = 'Ya, buang & mulai ' + nama;
        } else if (mode === 'wipe') {
          t.textContent = 'Hapus seluruh riwayat percobaan?';
          p.textContent = 'Seluruh riwayat ' + nama + ' — skor, jawaban, dan waktu dari semua percobaan — akan dihapus permanen, dan kuota 3 percobaan kembali dari awal. Tindakan ini tidak bisa dibatalkan.';
          ok.textContent = 'Ya, hapus semua';
        } else {
          var keRestart = (info && info.mentah && typeof info.mentah.percobaanKe === 'number') ? info.mentah.percobaanKe : percobaanKe;
          targetKe = keRestart;
          t.textContent = 'Ulangi percobaan ini dari awal?';
          p.textContent = 'Jawaban pada Percobaan ' + keRestart + ' di ' + nama + ' yang sedang berjalan akan dihapus, dan kamu mengulangnya dari soal pertama dengan waktu penuh 30 menit. Nomor percobaan tidak berubah, dan riwayat percobaan yang sudah selesai tidak ikut terhapus.';
          ok.textContent = 'Ya, ulangi percobaan ini';
        }
        el('modal-reset').classList.add('show');
      }
el('btn-retry-1').addEventListener('click', function () { mintaMulaiBaru('next', PAKET_AKTIF, riwayat[PAKET_AKTIF].length + 1); });
el('btn-retry-2').addEventListener('click', function () { mintaMulaiBaru('next', PAKET_AKTIF, riwayat[PAKET_AKTIF].length + 1); });
el('reset-cancel').addEventListener('click', function () { el('modal-reset').classList.remove('show'); });
el('modal-reset').addEventListener('click', function (e) { if (e.target === el('modal-reset')) el('modal-reset').classList.remove('show'); });
el('reset-ok').addEventListener('click', function () {
        el('modal-reset').classList.remove('show');
        if (modeReset === 'wipe') {
          var info = bacaSimpananInfo();
          var milikTarget = info && info.paket === paketTarget;
          riwayat[paketTarget] = [];
          simpanRiwayat();
          if (milikTarget) {
            hapusSimpanan();
            if (PAKET_AKTIF === paketTarget) {
              jawaban = []; waktuSoal = [];
              for (var i = 0; i < TOTAL; i++) { jawaban.push(null); waktuSoal.push(0); }
              kini = 0; selesai = false; hasilTerakhir = null; hasilOtomatis = false;
              adaSimpanan = false; punyaWaktu = false; percobaanKe = 1; deadline = 0;
            }
          }
          segarkanBeranda();
          tampil('screen-start');
        } else if (modeReset === 'ganti') {
          hapusSimpanan();
          setPaket(paketTarget);
          mulai(targetKe);
        } else if (modeReset === 'next') {
          var info2 = bacaSimpananInfo();
          if (info2 && info2.paket === paketTarget) hapusSimpanan();
          setPaket(paketTarget);
          mulai(targetKe);
        } else {
          var ke = targetKe;
          hapusSimpanan();
          setPaket(paketTarget);
          mulai(ke);
        }
      });
function keBeranda() { segarkanBeranda(); tampil('screen-start'); }
el('btn-home-1').addEventListener('click', keBeranda);
el('btn-home-2').addEventListener('click', keBeranda);
el('btn-rprev').addEventListener('click', function () { langkahBahas(-1); });
el('btn-rnext').addEventListener('click', function () { langkahBahas(1); });
el('filter-toggle').addEventListener('click', function () {
        hanyaSalah = !hanyaSalah;
        el('filter-toggle').classList.toggle('on', hanyaSalah);
        if (hanyaSalah) {
          var list = daftarTampil();
          if (list.length > 0 && list.indexOf(rKini) === -1) rKini = list[0];
        }
        gambarBahas();
      });
function pulihkanState() {
        var d = muatSimpanan();
        if (!d) { adaSimpanan = false; return false; }
        var pid = (d.paket && BANK[d.paket]) ? d.paket : 'pemanasan';
        setPaket(pid);
        adaSimpanan = true;
        jawaban = d.jawaban;
        kini = (typeof d.kini === 'number' && d.kini >= 0 && d.kini < TOTAL) ? d.kini : 0;
        deadline = (typeof d.deadline === 'number') ? d.deadline : 0;
        selesai = !!d.selesai;
        hasilOtomatis = !!d.otomatis;
        hasilTerakhir = d.hasil || null;
        if (d.waktuSoal instanceof Array && d.waktuSoal.length === TOTAL) {
          waktuSoal = d.waktuSoal;
          punyaWaktu = true;
        } else {
          waktuSoal = [];
          for (var wi = 0; wi < TOTAL; wi++) waktuSoal.push(0);
          punyaWaktu = false;
        }
        percobaanKe = (typeof d.percobaanKe === 'number' && d.percobaanKe >= 1 && d.percobaanKe <= MAXCOBA)
          ? d.percobaanKe : (riwayat[PAKET_AKTIF].length + 1);
        if (!selesai && Math.ceil((deadline - Date.now()) / 1000) <= 0) {
          // Waktu sudah habis saat halaman tertutup: kumpulkan otomatis sekarang.
          selesai = true;
          hasilOtomatis = true;
          hasilTerakhir = hitungHasil();
          hasilTerakhir.ke = percobaanKe;
          hasilTerakhir.tanggal = new Date().toISOString();
          hasilTerakhir.otomatis = true;
          punyaWaktu = true;
          catatPercobaan(hasilTerakhir);
          simpan();
          sinkronSekarang();
        }
        if (selesai && hasilTerakhir) {
          if (typeof hasilTerakhir.ke !== 'number') hasilTerakhir.ke = percobaanKe;
          // Hasil dari versi aplikasi sebelumnya belum tercatat di riwayat: daftarkan sekarang.
          var sudahAda = false;
          for (var ri = 0; ri < riwayat[PAKET_AKTIF].length; ri++) {
            if (riwayat[PAKET_AKTIF][ri].ke === hasilTerakhir.ke) sudahAda = true;
          }
          if (!sudahAda) {
            if (!(hasilTerakhir.jawaban instanceof Array)) hasilTerakhir.jawaban = jawaban.slice();
            catatPercobaan(hasilTerakhir);
          }
          percobaanKe = hasilTerakhir.ke;
        } else if (selesai && !hasilTerakhir) {
          adaSimpanan = false;
        }
        return true;
      }
var KUNCI_SYNC = 'latihan-twk-sync-v1';
var modeSinkron = 'memeriksa';
var emailUser = '';
var timerSinkron = null;
var putSedangBerjalan = false;
var putPerluUlang = false;
var statusSinkron = '';
function bacaMetaSync() {
        try {
          var d = JSON.parse(localStorage.getItem(KUNCI_SYNC) || 'null');
          if (!d) return { email: '', updatedAt: null };
          return { email: d.email || '', updatedAt: d.updatedAt || d.syncedAt || null };
        } catch (e) { return { email: '', updatedAt: null }; }
      }
function tulisMetaSync(email, updatedAt) {
        try {
          localStorage.setItem(KUNCI_SYNC, JSON.stringify({ email: email || '', updatedAt: updatedAt || null }));
        } catch (e) {}
      }
function bacaSyncedAt() { return bacaMetaSync().updatedAt; }
function tulisSyncedAt(v) { tulisMetaSync(emailUser || bacaMetaSync().email, v); }
function msWaktu(v) {
        var t = Date.parse(v || '');
        return isNaN(t) ? 0 : t;
      }
function setStatusSinkron(teks) {
        statusSinkron = teks;
        var s = el('sync-status');
        if (s) s.textContent = (modeSinkron === 'masuk') ? teks : '';
      }
function bacaSimpananMentah() {
        try {
          var m = localStorage.getItem(KUNCI_SIMPAN);
          return m ? JSON.parse(m) : null;
        } catch (e) { return null; }
      }
function lokalPunyaData() {
        try {
          if (localStorage.getItem(KUNCI_SIMPAN)) return true;
          var mentah = localStorage.getItem(KUNCI_RIWAYAT);
          if (!mentah) return false;
          var d = JSON.parse(mentah);
          if (!d) return false;
          for (var k in d) { if (d[k] instanceof Array && d[k].length > 0) return true; }
          return false;
        } catch (e) { return false; }
      }
function serverPunyaData(data) {
        if (!data) return false;
        var s = data.simpan;
        if (s && typeof s === 'object' && Object.keys(s).length > 0) return true;
        var r = data.riwayat;
        if (r && typeof r === 'object') {
          for (var k in r) { if (r[k] instanceof Array && r[k].length > 0) return true; }
        }
        return false;
      }
function kirimProgres() {
        if (modeSinkron !== 'masuk') return Promise.resolve();
        if (putSedangBerjalan) { putPerluUlang = true; return Promise.resolve(); }
        putSedangBerjalan = true;
        var payload = { simpan: bacaSimpananMentah() || {}, riwayat: riwayat };
        return fetch('/api/progress', {
          method: 'PUT', credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (res.status === 401) {
            putSedangBerjalan = false;
            putPerluUlang = false;
            modeSinkron = 'keluar';
            setStatusSinkron('');
            segarkanBarAkun();
            return null;
          }
          if (!res.ok) { setStatusSinkron('Sinkron gagal — tersimpan di browser ini'); return null; }
          return res.json().catch(function () { return null; });
        }).then(function (data) {
          if (data) {
            var u = data.updatedAt || data.updated_at || null;
            if (u) tulisMetaSync(emailUser, u);
            setStatusSinkron('Tersinkron ✓');
          }
        }).catch(function () { setStatusSinkron('Sinkron gagal — tersimpan di browser ini'); })
        .then(function () {
          putSedangBerjalan = false;
          if (putPerluUlang && modeSinkron === 'masuk') { putPerluUlang = false; kirimProgres(); }
        });
      }
function jadwalkanSinkron() {
        if (modeSinkron !== 'masuk') return;
        if (timerSinkron) clearTimeout(timerSinkron);
        timerSinkron = setTimeout(function () { timerSinkron = null; kirimProgres(); }, 1500);
      }
function sinkronSekarang() {
        if (modeSinkron !== 'masuk') return;
        if (timerSinkron) { clearTimeout(timerSinkron); timerSinkron = null; }
        kirimProgres();
      }
var simpanLokalAsli = simpan;
simpan = function () { simpanLokalAsli(); jadwalkanSinkron(); };
var simpanRiwayatLokalAsli = simpanRiwayat;
simpanRiwayat = function () { simpanRiwayatLokalAsli(); sinkronSekarang(); };
var hapusSimpananAsli = hapusSimpanan;
hapusSimpanan = function () { hapusSimpananAsli(); sinkronSekarang(); };
function adopsiServer(data, serverUpdatedAt) {
        try {
          var s = data.simpan;
          if (s && typeof s === 'object' && !(s instanceof Array) && Object.keys(s).length > 0) {
            localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(s));
          } else {
            localStorage.removeItem(KUNCI_SIMPAN);
          }
          if (data.riwayat != null) localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(data.riwayat));
        } catch (e) {}
        riwayat = muatRiwayat();
        tulisMetaSync(emailUser, serverUpdatedAt);
      }
function muatProgresServer() {
        return fetch('/api/progress', { credentials: 'same-origin' })
          .then(function (res) {
            if (res.status === 401) { modeSinkron = 'keluar'; segarkanBarAkun(); return null; }
            return res.ok ? res.json() : null;
          })
          .then(function (data) {
            if (!data) return null;
            var serverUpdatedAt = data.updatedAt || data.updated_at || null;
            var meta = bacaMetaSync();
            var lokalPunya = lokalPunyaData();
            if (serverUpdatedAt && (!meta.updatedAt || msWaktu(serverUpdatedAt) > msWaktu(meta.updatedAt))) {
              adopsiServer(data, serverUpdatedAt);
              setStatusSinkron('Tersinkron ✓');
              return null;
            }
            if (!serverUpdatedAt) {
              /* Server kosong (updatedAt null): unggah data lokal pertama kali bila ada. */
              if (serverPunyaData(data) && !lokalPunya) { adopsiServer(data, null); return null; }
              if (lokalPunya) return kirimProgres();
              return null;
            }
            /* Server tidak lebih baru dari meta lokal. */
            if (lokalPunya && meta.updatedAt && msWaktu(meta.updatedAt) > msWaktu(serverUpdatedAt)) return kirimProgres();
            setStatusSinkron('Tersinkron ✓');
            return null;
          })
          .catch(function () { return null; });
      }
function segarkanBarAkun() {
        var bar = el('account-bar');
        var note = el('local-note');
        var btnMasuk = el('btn-masuk');
        var btnKeluar = el('btn-logout');
        var emailEl = el('account-email');
        var statusEl = el('sync-status');
        if (!bar) return;
        if (modeSinkron === 'masuk') {
          bar.hidden = false;
          if (note) note.hidden = true;
          emailEl.textContent = emailUser ? ('Masuk sebagai ' + emailUser) : 'Sudah masuk';
          emailEl.hidden = false;
          if (statusEl) { statusEl.hidden = false; statusEl.textContent = statusSinkron; }
          if (btnMasuk) btnMasuk.hidden = true;
          if (btnKeluar) btnKeluar.hidden = false;
        } else if (modeSinkron === 'keluar') {
          bar.hidden = false;
          if (note) note.hidden = true;
          emailEl.textContent = 'Belum masuk';
          emailEl.hidden = false;
          if (statusEl) { statusEl.hidden = true; statusEl.textContent = ''; }
          if (btnMasuk) btnMasuk.hidden = false;
          if (btnKeluar) btnKeluar.hidden = true;
        } else if (modeSinkron === 'lokal') {
          bar.hidden = true;
          if (note) note.hidden = false;
        } else {
          bar.hidden = true;
          if (note) note.hidden = true;
        }
      }
function tampilLogin() {
        el('login-error').hidden = true;
        el('modal-login').classList.add('show');
      }
function tutupModalLogin() {
        el('modal-login').classList.remove('show');
      }
function kirimAuth(path) {
        var email = el('login-email').value.trim();
        var password = el('login-password').value;
        var err = el('login-error');
        err.hidden = true;
        fetch(path, {
          method: 'POST', credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, password: password })
        }).then(function (res) {
          return res.json().catch(function () { return null; }).then(function (d) { return { ok: res.ok, data: d }; });
        }).then(function (x) {
          if (x.ok) {
            modeSinkron = 'masuk';
            emailUser = (x.data && x.data.email) || email;
            tulisMetaSync(emailUser, bacaMetaSync().updatedAt);
            tutupModalLogin();
            muatProgresServer().then(function () { mulaiAplikasi(); });
          } else {
            err.textContent = (x.data && x.data.error) || 'Gagal masuk. Periksa email dan kata sandimu, lalu coba lagi.';
            err.hidden = false;
          }
        }).catch(function () {
          err.textContent = 'Tidak bisa terhubung ke server. Periksa koneksimu, lalu coba lagi.';
          err.hidden = false;
        });
      }
el('login-form').addEventListener('submit', function (e) { e.preventDefault(); kirimAuth('/api/auth/login'); });
el('btn-signup').addEventListener('click', function () { kirimAuth('/api/auth/signup'); });
el('btn-masuk').addEventListener('click', function () { tampilLogin(); });
el('btn-login-cancel').addEventListener('click', function () { tutupModalLogin(); });
el('modal-login').addEventListener('click', function (e) { if (e.target === el('modal-login')) tutupModalLogin(); });
el('btn-logout').addEventListener('click', function () {
        var selesaiKeluar = function () {
          modeSinkron = 'keluar';
          if (timerSinkron) { clearTimeout(timerSinkron); timerSinkron = null; }
          setStatusSinkron('');
          segarkanBarAkun();
          tampil('screen-start');
        };
        try {
          fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).then(selesaiKeluar, selesaiKeluar);
        } catch (e) { selesaiKeluar(); }
      });
var PAKET_ID = Object.keys(BANK);
el('btn-ekspor').addEventListener('click', function () {
        var data = { simpan: bacaSimpananMentah() || {}, riwayat: riwayat, dieksporPada: new Date().toISOString() };
        try {
          var mentahR = localStorage.getItem(KUNCI_RIWAYAT);
          if (mentahR) data.riwayat = JSON.parse(mentahR);
        } catch (e) {}
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'latihan-twk-progres.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1000);
      });
el('btn-impor').addEventListener('click', function () { el('impor-file').click(); });
el('impor-file').addEventListener('change', function () {
        var berkas = el('impor-file').files && el('impor-file').files[0];
        el('impor-file').value = '';
        if (!berkas) return;
        var gagal = function () {
          var err = el('impor-error');
          err.textContent = 'File tidak valid — progresmu yang sekarang tidak berubah.';
          err.hidden = false;
        };
        var proses = function (teks) {
          var d;
          try { d = JSON.parse(teks); } catch (e) { gagal(); return; }
          if (!d || typeof d !== 'object' || (d instanceof Array)) { gagal(); return; }
          var r = d.riwayat;
          var s = d.simpan;
          if (!r || typeof r !== 'object' || (r instanceof Array)) { gagal(); return; }
          if (!s || typeof s !== 'object' || (s instanceof Array)) { gagal(); return; }
          for (var i = 0; i < PAKET_ID.length; i++) {
            if (r[PAKET_ID[i]] !== undefined && !(r[PAKET_ID[i]] instanceof Array)) { gagal(); return; }
          }
          if (Object.keys(s).length > 0 && !(s.jawaban instanceof Array)) { gagal(); return; }
          try {
            localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(r));
            if (Object.keys(s).length > 0) localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(s));
            else localStorage.removeItem(KUNCI_SIMPAN);
          } catch (e) { gagal(); return; }
          riwayat = muatRiwayat();
          el('impor-error').hidden = true;
          pulihkanState();
          segarkanBeranda();
          tampil('screen-start');
          sinkronSekarang();
        };
        if (berkas.text) {
          berkas.text().then(proses, gagal);
        } else {
          var reader = new FileReader();
          reader.onload = function () { proses(reader.result); };
          reader.onerror = gagal;
          reader.readAsText(berkas);
        }
      });
var sudahBoot = false;
function mulaiAplikasi() {
        if (!sudahBoot) { sudahBoot = true; buatDaftarPaket(); }
        pulihkanState();
        segarkanBeranda();
        segarkanBarAkun();
        tampil('screen-start');
      }
(function boot() {
        modeSinkron = 'memeriksa';
        var janji;
        try { janji = fetch('/api/auth/me', { credentials: 'same-origin' }); }
        catch (e) { modeSinkron = 'lokal'; mulaiAplikasi(); return; }
        Promise.resolve(janji).then(function (res) {
          if (res.status === 200) {
            return res.json().catch(function () { return null; }).then(function (d) {
              modeSinkron = 'masuk';
              emailUser = (d && d.email) || '';
              tulisMetaSync(emailUser, bacaMetaSync().updatedAt);
              return muatProgresServer();
            }).then(function () { mulaiAplikasi(); });
          }
          if (res.status === 401) { modeSinkron = 'keluar'; mulaiAplikasi(); return null; }
          modeSinkron = 'lokal'; /* 404/405/status lain: host statis tanpa API */
          mulaiAplikasi();
          return null;
        }).catch(function () { modeSinkron = 'lokal'; mulaiAplikasi(); }); /* fetch gagal: mode lokal, tanpa UI login */
      })();

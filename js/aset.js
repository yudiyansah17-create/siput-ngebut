// Semua gambar Siput Ngebut, dibuat dari kode (SVG). Dipakai pratinjau, ekspor PNG, dan nanti game-nya.
const Aset = (() => {
  const G = '#3b2314';                       // garis luar
  const S = (w = 5) => `stroke="${G}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let n = 0; const id = () => 'a' + (++n);
  const lin = (i, a, b, o = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${i}" ${o}><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const bungkus = (isi, vb, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra}>${isi}</svg>`;

  /* ---------- cangkang: pusat 0,0 jari-jari 56 ---------- */
  function spiral(r0, r1, putar, mulai) {
    let d = ''; const N = 60;
    for (let i = 0; i <= N; i++) { const k = i / N, r = r0 + (r1 - r0) * k, a = mulai + k * putar * 2 * Math.PI; d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }
    return d;
  }
  function bola(a, b, dalam, r = 56) {
    const c = id();
    return `<clipPath id="${c}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${a}"/><g clip-path="url(#${c})"><path d="M-70 10C-40 50 30 50 60 -30L80 80L-80 80Z" fill="${b}"/>${dalam}<ellipse cx="-22" cy="-36" rx="17" ry="8" transform="rotate(-35 -22 -36)" fill="#fff" opacity=".6"/></g><circle r="${r}" fill="none" ${S()}/>`;
  }
  const CANGKANG = {
    keong: { nama: 'Keong Asli', plus: 'Seimbang di semua hal', minus: 'Tidak ada yang menonjol', gambar: (w = ['#ffb13d', '#ee8526']) => bola(w[0], w[1], '') + `<path d="${spiral(52, 5, 2.1, .9)}" fill="none" ${S()}/>` },
    helm: { nama: 'Helm Proyek', plus: 'Cepat pulih kalau kena serangan', minus: 'Agak lambat menambah laju', gambar: () => {
      const c = id();
      return `<path d="M-62 34C-66 -30 -36 -58 0 -58S64 -30 60 34Z" fill="#ffd42e"/><clipPath id="${c}"><path d="M-62 34C-66 -30 -36 -58 0 -58S64 -30 60 34Z"/></clipPath><g clip-path="url(#${c})"><path d="M-70 40C-20 30 40 10 48 -50L90 -50V60H-70Z" fill="#f5b014"/><path d="M-13 -70H13V40H-13Z" fill="#fff"/><path d="M4 -70H13V40H4Z" fill="#e3dccf"/><ellipse cx="-36" cy="-24" rx="7" ry="18" transform="rotate(24 -36 -24)" fill="#fff" opacity=".7"/></g><path d="M-62 34C-66 -30 -36 -58 0 -58S64 -30 60 34Z" fill="none" ${S()}/><path d="M-13 -57V30M13 -57V30" ${S(4)}/><path d="M-68 30H68Q78 32 76 42Q74 50 64 50H-62Q-72 50 -72 40Q-72 31 -68 30Z" fill="#ffc21c" ${S()}/>`; } },
    ban: { nama: 'Ban Bekas', plus: 'Turbo gelinding lebih lama', minus: 'Laju biasa sedikit lebih pelan', gambar: () => {
      let t = ''; for (let i = 0; i < 16; i++) t += `<rect x="-7" y="-60" width="14" height="13" rx="3" fill="#2c2d38" ${S(4)} transform="rotate(${i * 22.5})"/>`;
      let j = ''; for (let i = 0; i < 5; i++) j += `<path d="M-5 -8L-7 -26H7L5 -8Z" fill="#dfe6ee" ${S(3)} transform="rotate(${i * 72})"/>`;
      return t + `<circle r="53" fill="#454757" ${S()}/><path d="M-38 -20A43 43 0 0 1 -8 -42" fill="none" stroke="#8d90a5" stroke-width="7" stroke-linecap="round"/><circle r="31" fill="#e8452f" ${S()}/><circle r="25" fill="#8a2318"/>${j}<circle r="10" fill="#ffd42e" ${S(4)}/>`; } },
    gadang: { nama: 'Rumah Gadang', plus: 'Kadang dapat jurus dobel dari peti', minus: 'Lebih lama pusing kalau kena', gambar: () => {
      let p = ''; for (const x of [-40, 24]) p += `<rect x="${x}" y="4" width="17" height="22" rx="2" fill="#ffe08a" ${S(4)}/><path d="M${x + 8.5} 4V26" ${S(3)}/>`;
      let u = ''; for (let i = 0; i < 7; i++) u += `<path d="M${-48 + i * 14} 38l7 -7l7 7l-7 7Z" fill="${i % 2 ? '#ffd042' : '#48a868'}"/>`;
      return `<path d="M-54 -8H54L48 52H-48Z" fill="#c8432d"/><path d="M10 -8H54L48 52H20Z" fill="#a83222"/>${u}<path d="M-54 -8H54L48 52H-48Z" fill="none" ${S()}/>${p}<path d="M-12 52V8Q0 -4 12 8V52Z" fill="#6b2f1c" ${S(4)}/><circle cx="6" cy="30" r="2.5" fill="#ffd042"/><path d="M-78 -66C-70 -34 -34 -26 0 -26S70 -34 78 -66C80 -34 70 -8 58 0H-58C-70 -8 -80 -34 -78 -66Z" fill="#6a4a34" ${S()}/><path d="M-44 -58C-36 -40 -18 -34 0 -34S36 -40 44 -58C46 -38 38 -24 28 -20H-28C-38 -24 -46 -38 -44 -58Z" fill="#83603f" ${S()}/><path d="M-62 -14C-30 -8 30 -8 62 -14" fill="none" stroke="#ffd042" stroke-width="5" stroke-linecap="round"/>`; } },
    racing: { nama: 'Knalpot Racing', plus: 'Turbo lebih kencang', minus: 'Meter drift cepat kelewat', gambar: () => {
      const pipa = (y, r) => `<g transform="translate(-44 ${y}) rotate(${r})"><rect x="-44" y="-9" width="56" height="18" rx="6" fill="#cfd8e2" ${S()}/><path d="M-36 -3H4" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="-44" cy="0" rx="6" ry="11" fill="#4b4f5e" ${S(4)}/></g>`;
      return pipa(12, 14) + pipa(34, 4) + bola('#e8452f', '#b92b22', `<path d="M-8 -60L18 -60L2 60L-24 60Z" fill="#fff"/><path d="M26 -60L34 -60L18 60L10 60Z" fill="#fff"/>`) + `<circle cx="-2" cy="2" r="25" fill="#fff" ${S(4)}/><path d="M-12 -10H10L-3 18" fill="none" stroke="${G}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`; } },
    batok: { nama: 'Batok Kelapa', plus: 'Belokannya paling lincah', minus: 'Gampang terdorong lawan', gambar: () => {
      let f = ''; for (const [x, y, r] of [[-34, 6, 60], [-18, 26, 40], [4, 34, 10], [28, 24, -30], [38, -4, -70], [-10, -34, 100], [16, -38, 70], [-38, -20, 95]]) f += `<path d="M-7 0Q0 -4 8 0" fill="none" stroke="#5a3a22" stroke-width="4" stroke-linecap="round" transform="translate(${x} ${y}) rotate(${r})"/>`;
      return bola('#a56b3c', '#7d4b27', f) + `<circle cx="-13" cy="-4" r="6" fill="${G}"/><circle cx="11" cy="-8" r="6" fill="${G}"/><ellipse cx="2" cy="13" rx="7" ry="6" fill="${G}"/><path d="M4 -56C6 -78 26 -84 44 -76C36 -62 20 -54 4 -56Z" fill="#5fbf4a" ${S(4)}/>`; } }
  };

  /* ---------- siput: kotak 240x180, tanah di y=164 ---------- */
  CANGKANG.kristal = { nama: 'Mahkota Garam', plus: 'Kebal lemparan garam', minus: 'Turbo sedikit lebih singkat' };
  const TOKOH = {
    lelet: { nama: 'Si Lelet', peran: 'Siput pemain', sifat: 'Santai, tapi pantang mundur', kulit: ['#c9e265', '#97bd3c'], cangkang: 'keong', muka: 'biasa' },
    garang: { nama: 'Bang Garang', peran: 'Lawan agresif', sifat: 'Hobi melempar garam', kulit: ['#b79bf0', '#8767cf'], cangkang: 'racing', muka: 'galak' },
    neng: { nama: 'Neng Licin', peran: 'Lawan gesit', sifat: 'Selalu menemukan jalur basah', kulit: ['#ffb0c4', '#ee7f9e'], cangkang: 'batok', muka: 'manis' },
    mbah: { nama: 'Mbah Kilat', peran: 'Lawan sabar', sifat: 'Menyimpan turbo untuk akhir', kulit: ['#e9d3ae', '#c8a878'], cangkang: 'gadang', muka: 'tua' }
  };
  function siput(t, cang) {
    if (typeof t === 'string') t = TOKOH[t];
    const [a, b] = t.kulit, c = id();
    const badan = 'M12 158C36 152 58 142 90 138C130 134 150 136 158 116C164 100 164 80 184 75C206 69 224 84 222 106C221 122 209 130 208 142C207 150 218 152 218 158C218 164 210 165 200 165H24C14 165 8 161 12 158Z';
    const m = t.muka, mata = (x, y) => {
      let s = `<circle cx="${x}" cy="${y}" r="14.5" fill="#fff" ${S()}/><circle cx="${x + 4}" cy="${y + 1}" r="7" fill="${G}"/><circle cx="${x + 6.5}" cy="${y - 2}" r="2.4" fill="#fff"/>`;
      if (m === 'galak') s += `<path d="M${x - 15} ${y - 15}L${x + 13} ${y - 5}" stroke="${G}" stroke-width="8" stroke-linecap="round"/>`;
      if (m === 'manis') s += `<path d="M${x + 9} ${y - 12}l6 -8M${x + 2} ${y - 15}l2 -9" ${S(4)}/>`;
      if (m === 'tua') s += `<path d="M${x - 14} ${y - 13}Q${x} ${y - 27} ${x + 15} ${y - 12}Q${x} ${y - 17} ${x - 14} ${y - 13}Z" fill="#fff" ${S(3.5)}/>`;
      return s; };
    const mulut = { biasa: `<path d="M196 112Q206 123 217 110" fill="none" ${S()}/>`, galak: `<path d="M194 118Q205 107 218 114" fill="none" ${S()}/><path d="M203 111l3 8l4 -8Z" fill="#fff" ${S(2.5)}/>`, manis: `<path d="M197 109Q207 126 218 107Q208 111 197 109Z" fill="#a8324c" ${S(4)}/>`, tua: `<path d="M190 109Q200 102 208 108Q214 101 226 108Q222 121 208 114Q196 122 190 109Z" fill="#fff" ${S(4)}/>` }[m];
    const hias = m === 'manis' ? `<g transform="translate(170 78)">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-9" rx="7" ry="8" fill="#fff" ${S(3)} transform="rotate(${r})"/>`).join('')}<circle r="5.5" fill="#ffc83a" ${S(3)}/></g>`
      : m === 'galak' ? `<path d="M164 90Q190 72 222 92L223 103Q192 84 161 102Z" fill="#e8452f" ${S(4)}/><path d="M164 92l-20 -8l5 12l-9 8l22 -4Z" fill="#e8452f" ${S(4)}/>` : '';
    return `<path d="M193 90C190 70 184 62 181 44" fill="none" ${S(17)}/><path d="M208 90C212 72 214 62 217 46" fill="none" ${S(17)}/><path d="M193 90C190 70 184 62 181 44" fill="none" stroke="${b}" stroke-width="8"/><path d="M208 90C212 72 214 62 217 46" fill="none" stroke="${a}" stroke-width="8"/>
      <clipPath id="${c}"><path d="${badan}"/></clipPath><path d="${badan}" fill="${a}"/><g clip-path="url(#${c})"><path d="M0 170V152C60 156 140 160 168 140C180 128 176 104 180 80L150 80L60 130L0 150Z" fill="${b}"/><path d="M8 164H222" stroke="#fff" stroke-width="6" opacity=".45"/></g><path d="${badan}" fill="none" ${S()}/>
      <ellipse cx="188" cy="112" rx="7" ry="5" fill="#ff7d6b" opacity=".6"/>${mulut}${hias}${mata(180, 36)}${mata(217, 38)}
      <g transform="translate(94 90)">${CANGKANG[cang || t.cangkang].gambar()}</g>`;
  }
  const siputSvg = (t, c, x = '') => bungkus(siput(t, c), '-10 -8 256 180', x);
  const cangkangSvg = (k, x = '') => bungkus(CANGKANG[k].gambar(), '-96 -92 192 160', x);

  /* ---------- benda lintasan: kotak 100x100 ---------- */
  const daun = '<path d="M14 74C10 34 40 12 88 14C90 60 62 90 26 80Z" fill="#6fcf4c"/><path d="M26 80C62 90 90 60 88 14C76 44 52 62 26 80Z" fill="#46a63a"/><path d="M14 74C10 34 40 12 88 14C90 60 62 90 26 80ZM10 90C30 66 52 46 74 28M42 58L38 36M54 47L74 50" fill="none" ' + S() + '/>';
  const tetes = (f = '#5cc8f2', g = '#2f9ddb') => `<path d="M50 8C62 32 82 46 82 65A32 30 0 0 1 18 65C18 46 38 32 50 8Z" fill="${f}"/><path d="M50 95A32 30 0 0 0 82 65C82 56 78 49 72 42C76 70 58 84 30 86Q38 95 50 95Z" fill="${g}"/><path d="M50 8C62 32 82 46 82 65A32 30 0 0 1 18 65C18 46 38 32 50 8Z" fill="none" ${S()}/><path d="M31 62Q32 52 39 45" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  const BENDA = {
    daun: { nama: 'Daun muda', guna: 'Mengisi tenaga jurus', g: daun },
    air: { nama: 'Genangan', guna: 'Licin, jadi lebih cepat', g: `<path d="M6 66C2 48 24 46 32 42C44 32 62 40 74 42C94 44 100 60 92 70C84 84 60 78 48 82C28 88 8 82 6 66Z" fill="#5cc8f2" ${S()}/><path d="M22 60Q36 50 50 54M60 68Q70 70 78 62" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` },
    garam: { nama: 'Garam', guna: 'Mengerut dan melambat', g: `<path d="M8 84C22 76 32 34 50 28C68 34 78 76 92 84Q50 94 8 84Z" fill="#fff"/><path d="M50 28C68 34 78 76 92 84Q70 90 48 89C64 76 58 46 50 28Z" fill="#cddbe8"/><path d="M8 84C22 76 32 34 50 28C68 34 78 76 92 84Q50 94 8 84Z" fill="none" ${S()}/><path d="M36 64l5 -5l5 5l-5 5ZM55 50l4 -4l4 4l-4 4ZM60 74l5 -5l5 5l-5 5Z" fill="#8fa9c0"/>` },
    pasir: { nama: 'Pasir kering', guna: 'Seret, harus dihindari', g: `<path d="M4 76C14 62 26 66 36 58C50 48 62 58 72 62C86 62 94 68 96 78Q50 92 4 76Z" fill="#f3cf83" ${S()}/><g fill="#c08a3e"><circle cx="28" cy="73" r="3"/><circle cx="46" cy="66" r="3"/><circle cx="60" cy="76" r="3"/><circle cx="76" cy="71" r="3"/></g>` },
    jamur: { nama: 'Jamur pegas', guna: 'Memantulkan ke depan', g: `<path d="M38 52H62L66 88Q50 96 34 88Z" fill="#fff3d9" ${S()}/><path d="M8 56C8 24 30 10 50 10S92 24 92 56Q50 68 8 56Z" fill="#e8452f" ${S()}/><g fill="#fff"><ellipse cx="32" cy="34" rx="8" ry="7"/><ellipse cx="60" cy="25" rx="7" ry="5"/><ellipse cx="74" cy="44" rx="7" ry="6"/><circle cx="49" cy="48" r="5"/></g>` },
    batu: { nama: 'Batu kali', guna: 'Harus dilewati memutar', g: `<path d="M8 82C4 58 22 32 46 28C74 24 94 54 92 82Q50 92 8 82Z" fill="#aab4bd"/><path d="M92 82C94 54 74 24 46 28C74 40 74 66 58 87Q78 86 92 82Z" fill="#808d99"/><path d="M8 82C4 58 22 32 46 28C74 24 94 54 92 82Q50 92 8 82Z" fill="none" ${S()}/><path d="M24 58Q30 46 40 42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>` },
    embun: { nama: 'Embun', guna: 'Uang untuk modif siput', g: tetes('#8fe9e0', '#3fbcb8') },
    piala: { nama: 'Piala keong', guna: 'Hadiah juara tiap lintasan', g: `<path d="M24 22H8Q8 50 32 52M76 22H92Q92 50 68 52" fill="none" ${S(6)}/><path d="M22 12H78Q80 60 50 64Q20 60 22 12Z" fill="#ffd042" ${S()}/><path d="M62 14H76Q77 54 54 61Q66 44 62 14Z" fill="#f0a41f"/><path d="M42 62H58V78H42Z" fill="#f0a41f" ${S()}/><path d="M26 78H74V92H26Z" fill="#8a4b2a" ${S()}/><path d="${spiral(15, 2, 1.7, .6).replace(/([ML])([-\d.]+) ([-\d.]+)/g, (_, c, x, y) => c + (+x + 47) + ' ' + (+y + 36))}" fill="none" ${S(4)}/>` }
  };
  const bendaSvg = (k, x = '') => bungkus(BENDA[k].g, '0 0 100 100', x);

  /* ---------- jurus: lencana 120x120 ---------- */
  const lencana = (a, b, isi) => { const g = id(), c = id(); return `<defs>${lin(g, a, b)}</defs><circle cx="60" cy="60" r="54" fill="${G}"/><circle cx="60" cy="60" r="49" fill="#fff"/><circle cx="60" cy="60" r="43" fill="url(#${g})"/><clipPath id="${c}"><circle cx="60" cy="60" r="43"/></clipPath><g clip-path="url(#${c})"><path d="M10 50C30 10 90 10 110 50V0H10Z" fill="#fff" opacity=".22"/>${isi}</g>`; };
  const kecil = (k, s, x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${CANGKANG[k].gambar()}</g>`;
  const JURUS = {
    turbo: { nama: 'Turbo Lendir', guna: 'Melesat. Jejaknya bisa dipakai lawan di belakang.', g: () => lencana('#ffcf3f', '#f2701d', `<path d="M8 72Q30 60 58 70L58 96Q30 98 8 90Z" fill="#b8f04a" ${S(4)}/><path d="M10 42H36M4 54H30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` + `<g transform="translate(33 32) scale(.34)">${siput('lelet')}</g>`) },
    cangkang: { nama: 'Masuk Cangkang', guna: 'Kebal sebentar, tetapi berhenti merayap.', g: () => lencana('#7fd0ff', '#2f7fd6', `<path d="M60 20L94 32V60Q92 88 60 102Q28 88 26 60V32Z" fill="#fff" ${S(4)}/>` + kecil('keong', .46, 60, 58)) },
    hujan: { nama: 'Hujan Lokal', guna: 'Jalur sendiri jadi licin beberapa detik.', g: () => lencana('#9b8cf5', '#5a4bc4', `<path d="M34 62A15 15 0 0 1 36 34A20 20 0 0 1 74 30A17 17 0 0 1 88 62Z" fill="#fff" ${S(4)}/>` + [[36, 66, .22], [54, 72, .26], [74, 66, .22]].map(([x, y, s]) => `<g transform="translate(${x - 3} ${y}) scale(${s})">${tetes()}</g>`).join('')) },
    garam: { nama: 'Lempar Garam', guna: 'Siput di depan mengerut dan melambat.', g: () => lencana('#ff8f8a', '#d63a4b', `<g transform="rotate(38 60 60)"><path d="M42 44H78L84 94Q60 102 36 94Z" fill="#dff1fb" ${S(4)}/><path d="M39 70H81L84 94Q60 102 36 94Z" fill="#fff" ${S(4)}/><path d="M44 44Q44 24 60 24T76 44Z" fill="#aab4bd" ${S(4)}/><g fill="${G}"><circle cx="54" cy="35" r="2.6"/><circle cx="62" cy="31" r="2.6"/><circle cx="68" cy="37" r="2.6"/></g></g><g fill="#fff"><rect x="88" y="42" width="6" height="6"/><rect x="82" y="26" width="6" height="6"/><rect x="95" y="56" width="5" height="5"/></g>`) },
    guling: { nama: 'Gelinding', guna: 'Sangat cepat, tetapi tidak bisa belok.', g: () => lencana('#8be28a', '#2b9c5c', kecil('keong', .52, 64, 58, 40) + `<path d="M26 82A44 44 0 0 1 24 42M92 88A44 44 0 0 1 36 92" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`) }
  };
  const jurusSvg = (k, x = '') => bungkus(JURUS[k].g(), '0 0 120 120', x);

  /* ---------- latar: bisa disambung kiri-kanan ---------- */
  const bukit = (w, h, y, amp, k, f, warna) => { let d = `M0 ${h}`; for (let i = 0; i <= 48; i++) { const x = w * i / 48; d += `L${x.toFixed(1)} ${(y + amp * Math.sin(2 * Math.PI * k * i / 48 + f)).toFixed(1)}`; } return `<path d="${d}L${w} ${h}Z" fill="${warna}"/>`; };
  const ulang = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const awan = (x, y, s, o = .9) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-50 14A18 18 0 0 1 -34 -12A26 26 0 0 1 12 -20A20 20 0 0 1 46 14Z" fill="#fff" opacity="${o}"/>`;
  const LATAR = {
    kebun: { nama: 'Kebun Belakang', isi: 'Lintasan awal: banyak daun, sedikit rintangan.', tanah: ['#a7793f', '#956833'], tepi: '#63b843', langit: ['#74d3f2', '#e3f9d2'], g: (w, h) => {
      const u = h / 200;
      return `<circle cx="${w * .8}" cy="${50 * u}" r="${25 * u}" fill="#fff3a6"/>${awan(w * .2, 45 * u, .7 * u)}${awan(w * .57, 28 * u, .5 * u)}${bukit(w, h, 118 * u, 14 * u, 2, 1, '#a9e08a')}${bukit(w, h, 138 * u, 9 * u, 3, 0, '#7fcb5f')}` +
        ulang(Math.round(w / (22 * u)), i => { const s = w / Math.round(w / (22 * u)), x = i * s; return `<path d="M${x + s * .15} ${h}V${142 * u}L${x + s / 2} ${132 * u}L${x + s * .85} ${142 * u}V${h}Z" fill="${i % 2 ? '#fffaf0' : '#f3e6d0'}" stroke="#c9ad85" stroke-width="${1.5 * u}"/>`; }) + `<path d="M0 ${156 * u}H${w}M0 ${178 * u}H${w}" stroke="#e6d3b3" stroke-width="${5 * u}"/>` +
        ulang(Math.max(2, Math.round(w / (125 * u))), i => { const x = (i + .5) * w / Math.max(2, Math.round(w / (125 * u))), y = (92 + i % 2 * 14) * u; return `<path d="M${x} ${h}V${y}" stroke="#3f8f3a" stroke-width="${6 * u}"/><path d="M${x} ${y + 55 * u}q${22 * u} ${-20 * u} ${30 * u} 0q${-18 * u} ${10 * u} ${-30 * u} 0" fill="#4aa63f"/>` + ulang(10, j => `<ellipse cx="${x}" cy="${y - 19 * u}" rx="${6.5 * u}" ry="${11 * u}" fill="${j % 2 ? '#ffc021' : '#ffd64f'}" transform="rotate(${j * 36} ${x} ${y})"/>`) + `<circle cx="${x}" cy="${y}" r="${13 * u}" fill="#7a4524"/>`; }) +
        bukit(w, h, 186 * u, 4 * u, Math.max(4, Math.round(w / (30 * u))), 0, '#4fa83e'); } },
    sawah: { nama: 'Pematang Sawah', isi: 'Banyak genangan licin dan bebek menyeberang.', tanah: ['#8d6b46', '#7c5c3a'], tepi: '#8ccf3f', langit: ['#ffc58a', '#fff2c9'], g: (w, h) => {
      const u = h / 200, k = w / 2;
      return `<circle cx="${w * .3}" cy="${70 * u}" r="${27 * u}" fill="#fff8d8"/><path d="M${k - 150 * u} ${130 * u}C${k - 60 * u} ${105 * u} ${k - 30 * u} ${30 * u} ${k - 12 * u} ${26 * u}Q${k} ${33 * u} ${k + 12 * u} ${26 * u}C${k + 30 * u} ${30 * u} ${k + 70 * u} ${105 * u} ${k + 160 * u} ${130 * u}Z" fill="#9aa9d6"/><path d="M${k - 34 * u} ${56 * u}Q${k - 20 * u} ${30 * u} ${k - 12 * u} ${26 * u}Q${k} ${33 * u} ${k + 12 * u} ${26 * u}Q${k + 22 * u} ${32 * u} ${k + 34 * u} ${56 * u}L${k + 14 * u} ${48 * u}L${k} ${62 * u}L${k - 16 * u} ${48 * u}Z" fill="#fff" opacity=".7"/>${awan(w * .74, 46 * u, .6 * u, .8)}` +
        [['#cbe87a', 122, 5], ['#a6d957', 138, 5], ['#7ec440', 154, 4], ['#5fae35', 172, 3]].map(([c, y, a], i) => bukit(w, h, y * u, a * u, 2, i, '#e9f8d8') + bukit(w, h, (y + 4) * u, a * u, 2, i, c)).join('') +
        `<g transform="translate(${w * .72} ${128 * u}) scale(${u})"><path d="M-18 34V6M18 34V6" stroke="#6d4526" stroke-width="5"/><path d="M-22 4H22V16H-22Z" fill="#c98b4b"/><path d="M-34 6L0 -22L34 6Z" fill="#8a5a30"/></g>` +
        [.12, .9].map((p, i) => { const x = w * p, y = (62 + i * 16) * u; return `<path d="M${x} ${h}Q${x + 8 * u} ${120 * u} ${x} ${y}" fill="none" stroke="#7d5535" stroke-width="${7 * u}"/>` + [-160, -125, -55, -20, 15, 165].map(r => `<path d="M0 0Q20 -13 44 4Q22 -1 0 5Z" fill="#3e9440" transform="translate(${x} ${y}) rotate(${r}) scale(${u})"/>`).join(''); }).join(''); } },
    pasar: { nama: 'Pasar Subuh', isi: 'Sempit dan ramai: sandal, sayur jatuh, tumpahan es.', tanah: ['#a7a3ad', '#96919d'], tepi: '#d98f5c', langit: ['#ff9a76', '#ffe0a3'], g: (w, h) => {
      const u = h / 200, m = Math.max(2, Math.round(w / (105 * u))), s = w / m, W = ['#e8452f', '#2f9ddb', '#43ab5b', '#f0a41f'];
      return bukit(w, h, 96 * u, 10 * u, 2, 0, '#f58f78') + ulang(m * 2, i => `<rect x="${i * s / 2}" y="${(70 + (i * 37 % 34)) * u}" width="${s / 2 + 1}" height="${h}" fill="${i % 2 ? '#c9677a' : '#b85a74'}"/><rect x="${i * s / 2 + s * .17}" y="${(82 + (i * 37 % 34)) * u}" width="${s * .13}" height="${12 * u}" fill="#ffe28a"/>`) +
        ulang(m, i => { const x = i * s + s * .06, L = s * .88, y = 104 * u; return `<rect x="${x + 5 * u}" y="${y}" width="${L - 10 * u}" height="${h - y}" fill="#6b3c36"/>` + `<rect x="${x + 3 * u}" y="${158 * u}" width="${L - 6 * u}" height="${h - 158 * u}" fill="#d9945a"/><path d="M${x + 3 * u} ${174 * u}H${x + L - 3 * u}" stroke="#a96537" stroke-width="${3 * u}"/>` + ulang(6, j => `<circle cx="${x + L * (j + .9) / 6.8}" cy="${153 * u}" r="${8 * u}" fill="${['#ff7d3a', '#8ccf3f', '#e8452f', '#ffd042'][(i + (j >> 1)) % 4]}"/>`) + ulang(6, j => `<path d="M${x + L * j / 6} ${y - 8 * u}h${L / 6}v${22 * u}a${L / 12} ${L / 12} 0 0 1 ${-L / 6} 0Z" fill="${j % 2 ? '#fff6e6' : W[i % 4]}"/>`) + `<circle cx="${x + L / 2}" cy="${133 * u}" r="${5 * u}" fill="#fff3a6"/>`; }); } },
    gp: { nama: 'Grand Prix Malam', isi: 'Final: semua lawan memakai jurus terbaiknya.', tanah: ['#5b5673', '#4e4966'], tepi: '#e8452f', langit: ['#231b52', '#7a3f8f'], g: (w, h) => {
      const u = h / 200, m = Math.round(w / (13 * u)), W = ['#ffd042', '#ff8f8a', '#8fe9e0', '#c9e265', '#fff'];
      return ulang(26, i => `<circle cx="${(i * 97 % 100) / 100 * w}" cy="${(i * 53 % 80) * u}" r="${(1 + i % 2) * u}" fill="#fff" opacity=".8"/>`) + `<circle cx="${w * .82}" cy="${38 * u}" r="${17 * u}" fill="#fff3c9"/>` +
        [.2, .55].map(p => `<path d="M${w * p} ${108 * u}L${w * p - 55 * u} 0H${w * p + 5 * u}Z" fill="#fff" opacity=".13"/>`).join('') + `<rect y="${104 * u}" width="${w}" height="${h}" fill="#3a2a6b"/>` +
        ulang(3, r => ulang(m, i => `<circle cx="${(i + (r % 2 ? .75 : .25)) * w / m}" cy="${(120 + r * 17) * u}" r="${5.4 * u}" fill="${W[(i * 7 + r * 3) % 5]}" opacity="${.55 + r * .2}"/>`)) + `<rect y="${168 * u}" width="${w}" height="${h}" fill="#e8452f"/>` + ulang(m, i => `<rect x="${i * w / m}" y="${(168 + (i % 2) * 8) * u}" width="${w / m}" height="${8 * u}" fill="#fff"/>`) +
        ulang(Math.max(3, Math.round(w / (60 * u))), i => { const q = w / Math.max(3, Math.round(w / (60 * u))), x = q * (i + .5); return `<path d="M${x - q / 2} ${76 * u}Q${x} ${92 * u} ${x + q / 2} ${76 * u}" fill="none" stroke="#1b1440" stroke-width="${2 * u}"/><ellipse cx="${x}" cy="${93 * u}" rx="${10 * u}" ry="${9 * u}" fill="${i % 2 ? '#ff6b4a' : '#ffd042'}"/>`; }); } }
  };
  // pemandangan + lintasan jadi satu
  function lokasi(k, w, h, batas = .56, jalur = 3) {
    const L = LATAR[k], g = id(), y = h * batas, t = (h - y) / jalur;
    return `<defs>${lin(g, ...L.langit)}</defs><rect width="${w}" height="${y + 2}" fill="url(#${g})"/>${L.g(w, y)}` + ulang(jalur, i => `<rect y="${y + i * t}" width="${w}" height="${t + 1}" fill="${L.tanah[i % 2]}"/>`) + ulang(jalur - 1, i => `<path d="M0 ${y + (i + 1) * t}H${w}" stroke="#fff" stroke-width="${h / 130}" stroke-dasharray="${h / 22} ${h / 26}" opacity=".55"/>`) + `<rect y="${y - h * .012}" width="${w}" height="${h * .03}" fill="${L.tepi}"/>`;
  }
  const latarSvg = (k, w, h, x = '') => { const g = id(); return bungkus(`<defs>${lin(g, ...LATAR[k].langit)}</defs><rect width="${w}" height="${h}" fill="url(#${g})"/>${LATAR[k].g(w, h)}`, `0 0 ${w} ${h}`, x); };

  /* ---------- logo: kotak 640x330 ---------- */
  const huruf = (t, x, y, s, a, b) => { const g = id(), p = `x="${x}" y="${y}" font-family="'Titan One','Lilita One',sans-serif" font-size="${s}" text-anchor="middle" stroke-linejoin="round"`; return `<defs>${lin(g, a, b)}</defs><text ${p} dy="9" fill="${G}" stroke="${G}" stroke-width="34">${t}</text><text ${p} fill="#fff" stroke="#fff" stroke-width="18">${t}</text><text ${p} fill="url(#${g})" stroke="${G}" stroke-width="7" paint-order="stroke">${t}</text>`; };
  const logo = (s = 1) => `<g transform="rotate(-4 320 165)"><path d="M10 250C60 214 130 226 320 226S600 214 632 244C640 262 618 268 606 268C600 268 602 304 588 304S576 270 562 270S548 292 534 292S522 272 500 272H170C156 272 158 318 142 318S130 274 114 274S102 294 88 294S78 272 60 272C34 274 -6 270 10 250Z" fill="#b8f04a" ${S(9)}/><path d="M40 252Q90 236 170 240" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/><g transform="skewX(-7) translate(22 0)">${huruf('SIPUT', 236, 124, 128, '#fff07a', '#ffb31f')}${huruf('NGEBUT', 326, 244, 140, '#ff9a4d', '#e23a2b')}</g></g>` + (s ? `<g transform="translate(442 -26) scale(.8)">${siput('lelet')}</g>` : '');
  const logoSvg = (x = '', s = 1) => bungkus(logo(s), '-20 -50 690 385', x);

  const angin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M0 0H70M-34 26H50M-6 52H60"/></g>`;
  const di = (k, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${siput(k)}</g>`;
  const benda = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${BENDA[k].g}</g>`;
  const jejak = (x, y, p, t = 20) => `<path d="M${x} ${y}q${p * .2} ${-t * .8} ${p * .5} ${-t * .4}T${x + p} ${y - t * .5}V${y + t * .5}H${x}Z" fill="#b8f04a" opacity=".9"/>`;

  function ikon() { const g = id(); return `<defs>${lin(g, '#5fd2f5', '#c9f4b0')}</defs><rect width="512" height="512" fill="url(#${g})"/>` + ulang(12, i => `<path d="M256 300L${256 + 520 * Math.cos(i * .5236)} ${300 + 520 * Math.sin(i * .5236)}L${256 + 520 * Math.cos(i * .5236 + .26)} ${300 + 520 * Math.sin(i * .5236 + .26)}Z" fill="#fff" opacity=".28"/>`) + `<path d="M0 408Q256 362 512 402V512H0Z" fill="#5fb843"/><path d="M0 436C80 404 160 424 270 410V466C190 474 90 456 0 478Z" fill="#b8f04a" ${S(9)}/>` + `<g transform="translate(18 74) rotate(-5 230 200) scale(2.02)">${siput('lelet')}</g>`; }
  const ikonSvg = (x = '') => bungkus(ikon(), '0 0 512 512', x);
  const bannerSvg = (x = '') => bungkus(lokasi('kebun', 1200, 630, .62, 2) + jejak(0, 592, 380, 30) + benda('garam', 560, 424, .9) + benda('daun', 1080, 520, .85) + angin(56, 330, 1) + di('mbah', 60, 318, .85) + di('neng', 330, 330, .8) + di('garang', 900, 296, .95) + angin(250, 480, 1.1) + di('lelet', 350, 366, 1.42, -3) + `<g transform="translate(292 38) scale(.98)">${logo()}</g>`, '0 0 1200 630', x);
  const lebarSvg = (x = '') => bungkus(lokasi('gp', 1600, 500, .6, 2) + jejak(700, 468, 330, 30) + di('mbah', 700, 214, .82) + di('neng', 1010, 226, .8) + angin(890, 372, 1) + di('garang', 1310, 236, 1) + di('lelet', 960, 262, 1.25, -3) + `<g transform="translate(50 82) scale(1.02)">${logo()}</g>`, '0 0 1600 500', x);
  const tombol = (t, x, y, w, h, a, b, s) => { const g = id(); return `<defs>${lin(g, a, b)}</defs><rect x="${x}" y="${y + h * .1}" width="${w}" height="${h}" rx="${h * .42}" fill="${G}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * .42}" fill="url(#${g})" stroke="${G}" stroke-width="${h * .07}"/><path d="M${x + h * .4} ${y + h * .2}H${x + w - h * .4}" stroke="#fff" stroke-width="${h * .09}" stroke-linecap="round" opacity=".5"/><text x="${x + w / 2}" y="${y + h * .67}" text-anchor="middle" font-family="'Titan One',sans-serif" font-size="${s}" fill="#fff" stroke="${G}" stroke-width="${s * .16}" stroke-linejoin="round" paint-order="stroke">${t}</text>`; };
  const judulSvg = (x = '') => bungkus(lokasi('kebun', 540, 960, .58, 3) + `<g transform="translate(26 96) scale(.76)">${logo()}</g>` + jejak(0, 750, 190, 26) + di('garang', 290, 520, .85) + di('lelet', 90, 520, 1.5, -3) + benda('daun', 440, 700, .7) + tombol('BALAPAN', 120, 790, 300, 78, '#ffb63d', '#ee6a20', 38) + tombol('Modif', 60, 886, 200, 54, '#7fd0ff', '#2f7fd6', 25) + tombol('Rak Piala', 280, 886, 200, 54, '#8be28a', '#2b9c5c', 25), '0 0 540 960', x);
  const uiSvg = (x = '') => bungkus(tombol('BALAPAN', 10, 8, 270, 74, '#ffb63d', '#ee6a20', 36) + tombol('Modif', 300, 8, 170, 74, '#7fd0ff', '#2f7fd6', 30) + tombol('Lagi!', 490, 8, 150, 74, '#8be28a', '#2b9c5c', 30) +
    `<rect x="10" y="112" width="300" height="38" rx="19" fill="#fff" ${S(5)}/><rect x="16" y="118" width="190" height="26" rx="13" fill="#8ed63a"/><path d="M28 125H190" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><g transform="translate(-2 100) scale(.6)">${daun}</g><rect x="350" y="106" width="130" height="50" rx="25" fill="#fff" ${S(5)}/><g transform="translate(356 109) scale(.42)">${BENDA.embun.g}</g><text x="438" y="141" text-anchor="middle" font-family="'Titan One',sans-serif" font-size="28" fill="${G}">250</text><rect x="510" y="106" width="130" height="50" rx="25" fill="#ffd042" ${S(5)}/><text x="575" y="141" text-anchor="middle" font-family="'Titan One',sans-serif" font-size="26" fill="${G}">Juara 1</text>`, '0 0 650 170', x);
  return { CANGKANG, TOKOH, BENDA, JURUS, LATAR, siputSvg, cangkangSvg, bendaSvg, jurusSvg, latarSvg, logoSvg, ikonSvg, bannerSvg, lebarSvg, judulSvg, uiSvg, lokasiSvg: (k, w, h, x = '') => bungkus(lokasi(k, w, h), `0 0 ${w} ${h}`, x) };
})();
if (typeof module !== 'undefined') module.exports = Aset;

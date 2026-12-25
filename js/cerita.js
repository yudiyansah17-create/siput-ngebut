// Cerita Siput Ngebut: kisah orisinal, empat bab. Tiap baris = [tokoh, kalimat].
export const PEMBUKA = [
  ['raja', 'Siput-siput daratan! Aku Raja Asin, penguasa pantai utara.'],
  ['raja', 'Pulau ini terlalu basah. Mulai minggu depan, semua kebun akan kujadikan ladang garam!'],
  ['mbah', 'Garam? Kita semua bisa mengerut jadi keripik!'],
  ['raja', 'Kalau keberatan, kalahkan aku di Grand Prix Malam. Tapi yang boleh masuk hanya pemegang empat Tetes Pusaka. Sampai jumpa, calon keripik!'],
  ['lelet', 'Empat Tetes Pusaka... Tiga dipegang jagoan tiap kampung, satu lagi dipegang Raja Asin sendiri.'],
  ['neng', 'Kamu? Lelet, kemarin kamu butuh dua hari untuk menyeberangi halaman.'],
  ['lelet', 'Waktu itu aku sedang menikmati pemandangan. Sekarang aku mau ngebut!']
];
export const BAB = [
  { lintasan: 'senja', bos: 'neng', syarat: 3, hadiah: 'batok', nama: 'Kampung Senja',
    buka: [['neng', 'Mau Tetes Pusaka milikku? Buktikan dulu kamu bisa masuk tiga besar.'], ['lelet', 'Cuma tiga besar? Aku bahkan sudah sarapan.']],
    duel: [['neng', 'Lumayan juga. Tapi sekarang satu lawan satu, dan awan hujan ada di pihakku.'], ['lelet', 'Hujan? Siput kok diancam pakai hujan.'], ['neng', 'Hujannya khusus bikin kamu berat, Lelet!']],
    menang: [['neng', 'Aku... kalah? Sama Lelet?'], ['lelet', 'Aku juga kaget, kok.'], ['neng', 'Ini Tetes Pusakaku, dan pakai juga batok kelapa ini. Tolong selamatkan kebun kita, ya.']] },
  { lintasan: 'sawah', bos: 'mbah', syarat: 2, hadiah: 'gadang', nama: 'Pematang Sawah',
    buka: [['mbah', 'Dulu Mbah ini juara tujuh kali. Sekarang encok tujuh kali.'], ['mbah', 'Masuk dua besar dulu, Nak. Ingat, genangan itu sahabat siput.'], ['lelet', 'Siap, Mbah. Lewat yang basah, hindari yang kering.']],
    duel: [['mbah', 'Bagus. Sekarang lawan Mbah. Jangan sungkan karena Mbah sudah tua.'], ['lelet', 'Mbah yakin kuat?'], ['mbah', 'Nak, turbo Mbah ini lebih tua dari kakekmu.']],
    menang: [['mbah', 'Hahaha! Akhirnya ada yang bisa menyusul Mbah.'], ['mbah', 'Bawalah Tetes Pusaka ini. Rumah gadang ini juga, atapnya sudah tidak bocor.'], ['mbah', 'Hati-hati di Pasar Malam. Bang Garang sekarang bekerja untuk Raja Asin.']] },
  { lintasan: 'pasar', bos: 'garang', syarat: 2, hadiah: 'racing', nama: 'Pasar Malam',
    buka: [['garang', 'Pasar ini wilayahku. Raja Asin menjanjikan aku separuh pulau!'], ['lelet', 'Separuh pulau yang isinya garam semua?'], ['garang', '...Aku belum tanya soal itu. Pokoknya balapan dulu!']],
    duel: [['garang', 'Kantong garamku penuh. Siap-siap mengerut!'], ['neng', 'Lelet, simpan jurus Masuk Cangkang untuk menahan garamnya!'], ['lelet', 'Bang, kamu sendiri juga siput, lho.']],
    menang: [['garang', 'Curang! Eh, tidak. Kamu memang lebih cepat.'], ['garang', 'Aku sudah tanya Raja Asin. Katanya bagianku memang garam semua.'], ['garang', 'Ambil Tetes Pusaka ini, sekalian cangkang knalpotku. Hajar dia untukku!']] },
  { lintasan: 'gp', bos: 'raja', syarat: 2, hadiah: 'kristal', nama: 'Grand Prix Malam',
    buka: [['raja', 'Jadi kamu yang mengumpulkan Tetes Pusaka. Kukira kamu lumut.'], ['lelet', 'Terima kasih, lumut itu enak.'], ['raja', 'Masuk dua besar dulu, baru kamu pantas melawanku!']],
    duel: [['raja', 'Baiklah. Satu lawan satu. Kalau aku menang, pulau ini jadi asin selamanya.'], ['mbah', 'Ingat semua yang kamu pelajari, Nak!'], ['garang', 'Drift di tikungan, lepas saat merah!'], ['lelet', 'Pelan-pelan aku sampai di sini. Sekarang waktunya ngebut.']],
    menang: [['raja', 'Tidak mungkin... Tidak ada yang pernah mengalahkanku.'], ['neng', 'Pernah ada yang mengajakmu balapan sebelumnya?'], ['raja', '...Tidak pernah. Makanya kupikir, kalau pulaunya kurebut, kalian terpaksa main denganku.'], ['lelet', 'Lain kali tinggal bilang saja. Minggu depan ada balapan lagi, mau ikut?'], ['raja', 'Boleh? Kalau begitu... garamnya kupakai untuk rujak saja!'], ['mbah', 'Nah, itu baru raja yang benar. Sini, mangganya sudah Mbah kupas.']] }
];

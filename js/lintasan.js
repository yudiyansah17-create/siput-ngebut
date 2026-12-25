// Data empat lintasan. titik = [x, tinggi, z]; ramp & zona memakai indeks 0..699 sepanjang lintasan.
export const LINTASAN = {
  senja: { nama: 'Kampung Senja', ket: 'Lebar dan ramah untuk pemula', putaran: 2, ramp: [236, 610],
    titik: [[0, 0, 0], [0, 0, 45], [6, 1, 92], [38, 4, 122], [80, 6, 112], [98, 4, 74], [78, 1.5, 44], [80, .5, 8], [112, 1, -22], [116, 3.5, -64], [82, 5.5, -94], [40, 4, -96], [8, 1.5, -76], [0, 0, -38]],
    zona: [['air', 128, 20, 2.6], ['pasir', 400, 18, -2.6]] },
  sawah: { nama: 'Pematang Sawah', ket: 'Banyak genangan licin yang mempercepat', putaran: 2, ramp: [286, 612],
    titik: [[0, 0, 0], [0, 0, 50], [-8, 1, 95], [-45, 2, 118], [-88, 4, 100], [-94, 5, 62], [-62, 3, 36], [-62, 1, 2], [-100, 1, -20], [-106, 3, -64], [-68, 5, -94], [-24, 3, -86], [-2, 0, -44]],
    zona: [['air', 70, 24, -2.5], ['air', 215, 22, 2.4], ['pasir', 345, 18, 0], ['air', 440, 24, -2.4], ['pasir', 530, 16, 2.6], ['air', 644, 22, 2.4]] },
  pasar: { nama: 'Pasar Malam', ket: 'Tikungan rapat di antara sayur raksasa', putaran: 3, ramp: [226, 634],
    titik: [[0, 0, 0], [0, 0, 40], [16, 0, 80], [58, 1, 94], [92, 1, 66], [84, 0, 24], [104, 0, -10], [138, 1, -34], [134, 3, -76], [98, 4, -98], [66, 3, -80], [36, 1, -88], [8, 0, -76], [0, 0, -36]],
    zona: [['air', 150, 16, 2.4], ['pasir', 270, 16, -2.4], ['air', 500, 18, -2.4], ['pasir', 560, 14, 2.4]] },
  gp: { nama: 'Grand Prix Malam', ket: 'Final yang panjang, dua kali terbang', putaran: 3, ramp: [228, 545],
    titik: [[0, 0, 0], [0, 0, 60], [10, 2, 112], [50, 6, 138], [96, 8, 122], [108, 6, 82], [80, 3, 52], [90, 1, 14], [134, 0, 12], [172, 3, -10], [170, 7, -56], [128, 6, -74], [92, 2, -56], [58, 1, -70], [36, 1, -96], [10, 1, -94], [0, 0, -50]],
    zona: [['air', 185, 18, 2.4], ['pasir', 330, 16, -2.4], ['air', 430, 20, 2.4], ['pasir', 600, 16, 0]] }
};

// Peta petualangan: posisi delapan titik di pulau dan kamera yang dipakai untuk merendernya.
export const PETA = { titik: [[-32, 9], [-21, 3], [-14, -9], [-1, -11], [5, 1], [13, 11], [24, 4], [31, -9]], fov: 33, dari: [0, 62, 52], ke: [0, 0, .5] };

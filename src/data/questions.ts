import type { QuestionItem } from '../types/quiz';

/**
 * 20 Soal HOTS Pengetahuan Kuantitatif SNBT 2027
 * Direkonstruksi penuh dari seluruh 20 soal PDF dengan peningkatan kedalaman penalaran,
 * struktur/bentuk identik dengan PDF, parameter IRT 3PL simulasi, serta pembahasan
 * super lengkap (Formal & Smart Solution) yang 100% terverifikasi secara matematis.
 */
export const QUESTIONS: QuestionItem[] = [
  // ===================== SOAL 1 (PG) =====================
  {
    id: 'q-01',
    number: 1,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Sedang-Tinggi',
    prompt:
      'Diketahui bilangan real $d$ memenuhi persamaan $$\\frac{\\sqrt{4d + 9}}{15} = \\frac{3}{5}$$ serta bilangan real $k$ memenuhi $k^2 - 2k = d - 3$. Jika $k < 0$, maka nilai $\\sqrt{d - 2k + 1} - k$ sama dengan ...',
    options: [
      { id: 'A', label: '$-2$', speechText: 'A. minus 2' },
      { id: 'B', label: '$2$', speechText: 'B. 2' },
      { id: 'C', label: '$5$', speechText: 'C. 5' },
      { id: 'D', label: '$8$', speechText: 'D. 8' },
      { id: 'E', label: '$11$', speechText: 'E. 11' },
    ],
    correctAnswer: 'D',
    speechText:
      'Soal nomor 1. Diketahui bilangan real d memenuhi persamaan akar kuadrat dari 4 d ditambah 9, dibagi 15, sama dengan 3 per 5. Serta bilangan real k memenuhi k kuadrat minus 2 k sama dengan d minus 3. Jika k kurang dari nol, maka nilai akar kuadrat dari d minus 2 k ditambah 1, lalu dikurangi k, sama dengan berapa?',
    irt: { a: 1.05, b: -0.6, c: 0.2 },
    solution: {
      formal: {
        diketahui:
          '$\\dfrac{\\sqrt{4d+9}}{15} = \\dfrac{3}{5}$, persamaan $k^2 - 2k = d - 3$, dan syarat $k < 0$.',
        ditanyakan: 'Nilai dari $\\sqrt{d - 2k + 1} - k$.',
        konsep: 'Sifat persamaan bentuk akar, pemfaktoran persamaan kuadrat, dan seleksi akar berdasarkan syarat domain.',
        langkah: [
          'Kalikan kedua ruas persamaan pertama dengan $15$: $\\sqrt{4d + 9} = 15 \\times \\dfrac{3}{5} = 9$.',
          'Kuadratkan kedua ruas (valid karena $9 > 0$): $4d + 9 = 81 \\implies 4d = 72 \\implies d = 18$.',
          'Substitusi $d = 18$ ke persamaan kedua: $k^2 - 2k = 18 - 3 = 15 \\implies k^2 - 2k - 15 = 0$.',
          'Faktorkan persamaan kuadrat: $(k - 5)(k + 3) = 0$, sehingga diperoleh $k = 5$ atau $k = -3$.',
          'Karena syarat soal adalah $k < 0$, maka nilai yang memenuhi adalah $k = -3$.',
          'Substitusikan $d = 18$ dan $k = -3$ ke ekspresi yang diminta: $\\sqrt{18 - 2(-3) + 1} - (-3) = \\sqrt{18 + 6 + 1} + 3 = \\sqrt{25} + 3 = 5 + 3 = 8$.',
        ],
        kesimpulan: 'Nilai $\\sqrt{d - 2k + 1} - k$ adalah $8$ (Pilihan **D**).',
        analisisOpsi: [
          'A ($-2$): Jebakan jika mengambil $k = 5$ (mengabaikan syarat $k < 0$): $\\sqrt{9} - 5 = -2$.',
          'B ($2$): Kesalahan tanda pada suku akhir ($5 - 3 = 2$ bukan $5 - (-3)$).',
          'C ($5$): Berhenti setelah menghitung akar $\\sqrt{25} = 5$ dan lupa mengurangkan $k$.',
          'E ($11$): Kesalahan tanda saat menjumlahkan atau mengestimasi nilai akar.',
        ],
      },
      kilat: {
        strategiUtama: 'Loncat langsung dari pecahan senilai $\\dfrac{3}{5} = \\dfrac{9}{15}$ ke nilai $4d+9 = 81$ tanpa menulis langkah panjang.',
        langkahCepat: [
          'Lihat $\\frac{3}{5} = \\frac{9}{15}$, langsung tahu $\\sqrt{4d+9} = 9 \\implies 4d+9 = 81 \\implies d = 18$.',
          'Dari $k(k-2) = 15$ dengan $k < 0$, cari dua bilangan negatif berselisih $2$ yang hasil kalinya $15$: langsung dapat $k = -3$.',
          'Hitung cepat: $\\sqrt{18 + 6 + 1} + 3 = 5 + 3 = 8$.',
        ],
        jebakan: 'Hati-hati pada dua jebakan klasik: mengabaikan syarat $k < 0$ dan salah tanda saat mengurangi bilangan negatif $(-k = +3)$.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 1. Kalikan kedua ruas dengan 15 sehingga akar dari 4 d ditambah 9 sama dengan 9. Kuadratkan kedua ruas menjadi 4 d ditambah 9 sama dengan 81, maka d sama dengan 18. Substitusi ke persamaan kedua menjadi k kuadrat minus 2 k minus 15 sama dengan nol, difaktorkan menjadi k minus 5 dikali k ditambah 3 sama dengan nol. Karena k kurang dari nol, kita pilih k sama dengan minus 3. Maka akar dari 18 dikurangi 2 kali minus 3 ditambah 1 adalah akar 25 yaitu 5. Lalu dikurangi minus 3 menjadi 5 ditambah 3 sama dengan 8. Jadi jawabannya adalah D.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 1. Ubah 3 per 5 menjadi 9 per 15 sehingga langsung ketemu 4 d ditambah 9 sama dengan 81 dan d sama dengan 18. Untuk k dikali k minus 2 sama dengan 15 dengan k negatif, langsung terbayang minus 3 dikali minus 5, maka k sama dengan minus 3. Masukkan ke ekspresi akhir menjadi akar 25 ditambah 3, hasilnya 8. Jawaban D.',
    },
  },

  // ===================== SOAL 2 (PG) =====================
  {
    id: 'q-02',
    number: 2,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Sedang-Tinggi',
    prompt:
      'Grafik fungsi kuadrat $f(x) = ax^2 + bx + 5$ melalui titik $P(-2, 13)$ dan memiliki sumbu simetri $x = 1$. Jika titik $Q(3, k)$ juga terletak pada grafik tersebut, maka nilai $a + b + k$ sama dengan ...',
    options: [
      { id: 'A', label: '$5$', speechText: 'A. 5' },
      { id: 'B', label: '$7$', speechText: 'B. 7' },
      { id: 'C', label: '$8$', speechText: 'C. 8' },
      { id: 'D', label: '$9$', speechText: 'D. 9' },
      { id: 'E', label: '$11$', speechText: 'E. 11' },
    ],
    correctAnswer: 'B',
    speechText:
      'Soal nomor 2. Grafik fungsi kuadrat f dari x sama dengan a x kuadrat ditambah b x ditambah 5, melalui titik P minus 2 koma 13, dan memiliki sumbu simetri x sama dengan 1. Jika titik Q 3 koma k juga terletak pada grafik tersebut, maka nilai a ditambah b ditambah k sama dengan berapa?',
    irt: { a: 1.15, b: -0.25, c: 0.2 },
    solution: {
      formal: {
        diketahui:
          '$f(x) = ax^2 + bx + 5$, titik $P(-2, 13)$ pada grafik, sumbu simetri $x_p = 1$, dan titik $Q(3, k)$ pada grafik.',
        ditanyakan: 'Nilai $a + b + k$.',
        konsep: 'Persamaan sumbu simetri parabola $x_p = -\\dfrac{b}{2a}$ dan substitusi koordinat titik ke fungsi kuadrat.',
        langkah: [
          'Dari sumbu simetri: $-\\dfrac{b}{2a} = 1 \\implies b = -2a$.',
          'Substitusikan titik $P(-2, 13)$ ke $f(x)$: $a(-2)^2 + b(-2) + 5 = 13 \\implies 4a - 2b = 8 \\implies 2a - b = 4$.',
          'Substitusikan $b = -2a$ ke persamaan di atas: $2a - (-2a) = 4 \\implies 4a = 4 \\implies a = 1$.',
          'Diperoleh $b = -2(1) = -2$, sehingga rumus fungsinya $f(x) = x^2 - 2x + 5$.',
          'Cari nilai $k = f(3) = 3^2 - 2(3) + 5 = 9 - 6 + 5 = 8$.',
          'Hitung hasil akhir: $a + b + k = 1 + (-2) + 8 = 7$.',
        ],
        kesimpulan: 'Nilai $a + b + k$ adalah $7$ (Pilihan **B**).',
        analisisOpsi: [
          'A ($5$): Menganggap $a + b = -3$ atau salah tanda pada $f(3)$.',
          'C ($8$): Hanya menghitung nilai $k = f(3) = 8$ tanpa menambahkan $a + b = -1$.',
          'D ($9$): Kesalahan menganggap $a + b = +1$ (lupa $b = -2$).',
          'E ($11$): Kesalahan mensubstitusi $a = 1, b = 2$.',
        ],
      },
      kilat: {
        strategiUtama: 'Gunakan sifat simetri parabola di sekitar $x = 1$ dan identitas $a + b = f(1) - f(0)$.',
        langkahCepat: [
          'Bentuk puncak: $f(x) = a(x-1)^2 + c$. Dari $f(0) = 5 \\implies a + c = 5$. Dari $f(-2) = 13 \\implies 9a + c = 13$.',
          'Kurangkan: $8a = 8 \\implies a = 1$, maka puncak $c = f(1) = 4$.',
          'Karena $x = 3$ berjarak $2$ dari sumbu simetri $x = 1$, maka $k = f(3) = 1(2)^2 + 4 = 8$.',
          'Ingat $a + b = f(1) - f(0) = 4 - 5 = -1$, sehingga $a + b + k = -1 + 8 = 7$.',
        ],
        jebakan: 'Jangan lupa bahwa $a + b + 5 = f(1)$, bukan $f(1)$ langsung. Nilai $5$ harus dikurangkan dulu untuk mendapat $a + b$.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 2. Dari sumbu simetri minus b per 2 a sama dengan 1, didapat b sama dengan minus 2 a. Substitusikan titik minus 2 koma 13 sehingga 4 a minus 2 b ditambah 5 sama dengan 13, disederhanakan menjadi 2 a minus b sama dengan 4. Masukkan b sama dengan minus 2 a, diperoleh 4 a sama dengan 4, jadi a sama dengan 1 dan b sama dengan minus 2. Maka k sama dengan f dari 3 yaitu 9 minus 6 ditambah 5 sama dengan 8. Akhirnya a ditambah b ditambah k sama dengan 1 minus 2 ditambah 8 sama dengan 7. Jawaban B.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 2. Pakai bentuk puncak f dari x sama dengan a dikali x minus 1 kuadrat ditambah c. Jarak 0 ke 1 adalah 1, jarak minus 2 ke 1 adalah 3. Selisih nilai fungsi 13 minus 5 yaitu 8 sama dengan selisih kuadrat 9 minus 1 yaitu 8 dikali a, jadi langsung dapat a sama dengan 1 dan c sama dengan 4. Maka f dari 3 adalah 4 ditambah 4 sama dengan 8. Nilai a ditambah b sama dengan f dari 1 minus f dari 0 yaitu minus 1. Jadi hasil akhirnya minus 1 ditambah 8 sama dengan 7. Jawaban B.',
    },
  },

  // ===================== SOAL 3 (PG) =====================
  {
    id: 'q-03',
    number: 3,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Statistika & Data',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Delapan bilangan yaitu $4, 11, 2, 9, 5, 13, 7, 2$ digabungkan dengan satu bilangan bulat $p$, lalu kesembilan bilangan tersebut diurutkan dari yang terkecil hingga terbesar menjadi $x_1 \\le x_2 \\le \\dots \\le x_9$. Diketahui mediannya adalah $7$, modusnya **tunggal** yaitu $2$, dan rata-rata kesembilan bilangan lebih dari $6$. Jika $p$ adalah bilangan bulat **terkecil** yang memenuhi seluruh syarat, maka nilai $x_4 + (x_2 \\times x_6)$ sama dengan ...',
    options: [
      { id: 'A', label: '$19$', speechText: 'A. 19' },
      { id: 'B', label: '$21$', speechText: 'B. 21' },
      { id: 'C', label: '$23$', speechText: 'C. 23' },
      { id: 'D', label: '$25$', speechText: 'D. 25' },
      { id: 'E', label: '$56$', speechText: 'E. 56' },
    ],
    correctAnswer: 'B',
    speechText:
      'Soal nomor 3. Delapan bilangan yaitu 4, 11, 2, 9, 5, 13, 7, 2 digabungkan dengan satu bilangan bulat p, lalu kesembilan bilangan diurutkan dari terkecil hingga terbesar menjadi x 1 sampai x 9. Diketahui mediannya adalah 7, modusnya tunggal yaitu 2, dan rata-rata kesembilan bilangan lebih dari 6. Jika p adalah bilangan bulat terkecil yang memenuhi seluruh syarat, maka nilai x 4 ditambah hasil kali x 2 dengan x 6 sama dengan berapa?',
    irt: { a: 1.35, b: 0.45, c: 0.2 },
    solution: {
      formal: {
        diketahui:
          '8 data awal terurut: $2, 2, 4, 5, 7, 9, 11, 13$ (jumlah $= 53$). Ditambah bilangan bulat $p$ sehingga median $x_5 = 7$, modus tunggal $= 2$, dan rata-rata $> 6$.',
        ditanyakan: 'Nilai $x_4 + (x_2 \\times x_6)$ untuk bilangan bulat $p$ terkecil yang memenuhi.',
        konsep: 'Pengertian median (data tengah ke-5 dari 9 data), modus tunggal (frekuensi terbesar unik), dan pertidaksamaan rata-rata.',
        langkah: [
          'Syarat rata-rata $> 6$: $\\dfrac{53 + p}{9} > 6 \\implies 53 + p > 54 \\implies p > 1 \\implies p \\ge 2$.',
          'Syarat median $x_5 = 7$: Saat ini ada $4$ data sebelum angka $7$ (yaitu $2, 2, 4, 5$). Jika $p < 7$, maka data ke-5 akan tergeser menjadi $\\le 6$, sehingga wajib $p \\ge 7$.',
          'Syarat modus tunggal $= 2$: Frekuensi angka $2$ adalah $2$, sedangkan angka lain muncul masing-masing $1$ kali. Jadi $p$ tidak boleh sama dengan $4, 5, 7, 9, 11,$ atau $13$ agar tidak muncul modus kedua.',
          'Menggabungkan syarat $p \\ge 7$ dan $p \\neq 7, 9, 11, 13$, bilangan bulat terkecil yang memenuhi adalah $p = 8$.',
          'Urutan kesembilan data menjadi: $2, 2, 4, 5, 7, 8, 9, 11, 13$. Cek: median $= x_5 = 7$, modus tunggal $= 2$, rata-rata $= 61/9 \\approx 6{,}78 > 6$ (semua terpenuhi).',
          'Ambil nilai posisi: $x_2 = 2$, $x_4 = 5$, dan $x_6 = 8$. Maka $x_4 + (x_2 \\times x_6) = 5 + (2 \\times 8) = 5 + 16 = 21$.',
        ],
        kesimpulan: 'Nilai $x_4 + (x_2 \\times x_6)$ adalah $21$ (Pilihan **B**).',
        analisisOpsi: [
          'A ($19$): Jebakan utama jika lupa syarat "modus tunggal" dan memilih $p = 7$, sehingga $x_6 = 7$ dan $5 + 14 = 19$.',
          'C ($23$): Salah memilih $p = 9$ (padahal $9$ juga melanggar modus tunggal).',
          'D ($25$): Salah mengambil $x_6 = 10$ atau salah mengurutkan data.',
          'E ($56$): Kesalahan urutan operasi hitung: $(5 + 2) \\times 8 = 56$.',
        ],
      },
      kilat: {
        strategiUtama: 'Langsung uji dari syarat median ke atas ($p = 7, 8, \\dots$) sambil coret angka yang sudah ada agar modus tetap tunggal.',
        langkahCepat: [
          'Urutkan cepat: $2, 2, 4, 5, \\mathbf{7}, 9, 11, 13$. Agar $7$ tetap di posisi ke-5, $p$ harus ditaruh di kanan $5$, minimal $p = 7$.',
          'Angka $7$ sudah ada → coret! Coba $p = 8$ → belum ada, rata-rata $(53+8)/9 > 6$ lolos!',
          'Maka $x_6$ pasti $8$, $x_4 = 5$, $x_2 = 2$. Hitung $5 + 2\\times 8 = 21$.',
        ],
        jebakan: 'Dua jebakan klasik: langsung mengambil $p = 7$ (mengabaikan frasa "modus tunggal") dan menjumlahkan sebelum mengalikan.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 3. Urutkan delapan data awal menjadi 2, 2, 4, 5, 7, 9, 11, 13 dengan jumlah 53. Agar median yaitu data ke-5 bernilai 7, p harus minimal 7. Namun karena modus harus tunggal yaitu 2, nilai p tidak boleh sama dengan angka 7 agar tidak terbentuk modus ganda. Maka bilangan bulat terkecil yang memenuhi adalah p sama dengan 8. Rata-rata menjadi 61 per 9 yang lebih besar dari 6. Urutan lengkap menjadi 2, 2, 4, 5, 7, 8, 9, 11, 13. Sehingga x 4 sama dengan 5, x 2 sama dengan 2, dan x 6 sama dengan 8. Hasil dari 5 ditambah 2 kali 8 adalah 21. Jawaban B.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 3. Supaya angka 7 duduk di tengah, p harus di sebelah kanan, minimal 7. Tapi angka 7 sudah ada sehingga bikin modus kembar, jadi langsung naik ke p sama dengan 8. Data ke-6 jadi 8, data ke-4 adalah 5, data ke-2 adalah 2. Kalikan dulu 2 kali 8 sama dengan 16, tambah 5 dapat 21. Jawaban B.',
    },
  },

  // ===================== SOAL 4 (PG — STIMULUS GAMBAR GRID) =====================
  {
    id: 'q-04',
    number: 4,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Geometri & Koordinat',
    difficultyLabel: 'Sangat Tinggi (HOTS)',
    prompt:
      'Banyaknya seluruh segitiga (kecil, sedang, maupun besar) yang dapat dibentuk dari segmen-segmen garis pada bangun datar di atas adalah ...',
    options: [
      { id: 'A', label: '$24$', speechText: 'A. 24' },
      { id: 'B', label: '$26$', speechText: 'B. 26' },
      { id: 'C', label: '$28$', speechText: 'C. 28' },
      { id: 'D', label: '$30$', speechText: 'D. 30' },
      { id: 'E', label: '$32$', speechText: 'E. 32' },
    ],
    correctAnswer: 'D',
    speechText:
      'Soal nomor 4. Perhatikan gambar bangun datar pada kisi koordinat 0 sampai 4 yang menampilkan segitiga siku-siku besar dengan garis vertikal, garis horizontal, serta dua garis diagonal berpotongan di titik 1 koma 3. Banyaknya seluruh segitiga, baik kecil, sedang, maupun besar, yang dapat dibentuk dari segmen-segmen garis pada bangun datar tersebut adalah berapa?',
    irt: { a: 1.55, b: 1.15, c: 0.2 },
    solution: {
      formal: {
        diketahui:
          'Bangun segitiga siku-siku besar dengan titik sudut $(0,0), (0,4), (4,4)$, garis vertikal $x=1,2,3$, garis horizontal $y=1,2,3$ hingga diagonal $y=x$, serta dua segmen diagonal tambahan: $(0,4)-(2,2)$ dan $(0,2)-(2,4)$ yang berpotongan tepat di titik kisi $(1,3)$.',
        ditanyakan: 'Total banyaknya segitiga tak-berdegenerasi yang seluruh ketiga sisinya terletak pada segmen gambar.',
        konsep: 'Pencacahan sistematis (kombinatorika geometri) dengan mengklasifikasikan segitiga berdasarkan **luas satuan** agar tidak ada yang terlewat atau terhitung ganda.',
        langkah: [
          '**Kelompok Luas $0{,}5$ satuan (12 segitiga):** $4$ segitiga siku-siku dasar sepanjang diagonal utama: $(0,0)-(0,1)-(1,1)$, $(1,1)-(1,2)-(2,2)$, $(2,2)-(2,3)-(3,3)$, $(3,3)-(3,4)-(4,4)$. Ditambah $8$ segitiga kecil hasil silangan diagonal di persegi $[0,2]\\times[2,4]$ (2 di masing-masing dari 4 kuadran kecil mengelilingi $(1,3)$: yaitu $(0,2)-(1,2)-(1,3)$, $(0,2)-(0,3)-(1,3)$, $(1,2)-(2,2)-(1,3)$, $(2,2)-(1,3)-(2,3)$, $(1,3)-(2,3)-(2,4)$, $(1,3)-(1,4)-(2,4)$, $(1,3)-(0,4)-(1,4)$, dan $(0,3)-(1,3)-(0,4)$).',
          '**Kelompok Luas $1$ satuan (6 segitiga):** Gabungan dua segitiga kecil berluas $0{,}5$: yaitu $(1,1)-(2,2)-(1,3)$ (di luar persegi atas? Perhatikan sisi $(1,1)-(1,3)$, $(1,1)-(2,2)$, $(2,2)-(1,3)$ semuanya ada!), $(0,2)-(2,2)-(1,3)$, $(0,2)-(1,3)-(0,4)$, $(2,2)-(1,3)-(3,3)$, $(2,2)-(1,3)-(2,4)$, dan $(1,3)-(0,4)-(2,4)$.',
          '**Kelompok Luas $2$ satuan (7 segitiga):** $(0,0)-(0,2)-(2,2)$, $(1,1)-(1,3)-(3,3)$, $(2,2)-(2,4)-(4,4)$, ditambah $4$ segitiga setengah persegi $[0,2]\\times[2,4]$: $(0,2)-(2,2)-(0,4)$, $(0,2)-(2,2)-(2,4)$, $(0,2)-(0,4)-(2,4)$, dan $(2,2)-(0,4)-(2,4)$.',
          '**Kelompok Luas $4$ satuan (2 segitiga):** Dua segitiga siku-siku besar yang dibentuk oleh garis $(0,4)-(2,2)$ yang membagi dua segitiga utama: $(0,0)-(2,2)-(0,4)$ dan $(2,2)-(0,4)-(4,4)$.',
          '**Kelompok Luas $4{,}5$ satuan (2 segitiga):** Segitiga ukuran $3\\times 3$: $(0,0)-(0,3)-(3,3)$ dan $(1,1)-(1,4)-(4,4)$.',
          '**Kelompok Luas $8$ satuan (1 segitiga):** Segitiga terluar $(0,0)-(0,4)-(4,4)$.',
          'Jumlahkan seluruh kelompok: $12 + 6 + 7 + 2 + 2 + 1 = 30$ segitiga.',
        ],
        kesimpulan: 'Total terdapat tepat $30$ segitiga pada bangun datar tersebut (Pilihan **D**).',
        analisisOpsi: [
          'A ($24$): Terlewat menghitung kelompok gabungan luas $1$ atau segitiga silang $(1,1)-(2,2)-(1,3)$ dan $(2,2)-(1,3)-(3,3)$.',
          'B ($26$): Umumnya lupa $4$ segitiga setengah persegi di $[0,2]\\times[2,4]$ atau dua segitiga luas $4$.',
          'C ($28$): Sering terlewat 2 segitiga gabungan diagonal yang melintasi batas persegi $[0,2]\\times[2,4]$, yakni $(1,1)-(2,2)-(1,3)$ dan $(2,2)-(1,3)-(3,3)$.',
          'E ($32$): Menghitung ganda dua segitiga atau menganggap ada segmen penghubung padahal tidak tergambar.',
        ],
      },
      kilat: {
        strategiUtama: 'Pisahkan menjadi (1) segitiga murni kisi lama, (2) segitiga murni dalam bujur sangkar silang $[0,2]\\times[2,4]$, dan (3) segitiga lintas batas yang melibatkan garis diagonal baru.',
        langkahCepat: [
          'Kisi asli tanpa diagonal tambahan: $4 + 3 + 2 + 1 = 10$ segitiga.',
          'Di dalam bujur sangkar $[0,2]\\times[2,4]$ (dibelah menjadi 4 kotak dengan tanda X di titik $(1,3)$): ada $8$ (luas $0{,}5$) + $4$ (luas $1$) + $4$ (luas $2$) = $16$ segitiga baru.',
          'Segitiga lintas batas yang memakai garis $(0,4)-(2,2)$ atau $(0,2)-(2,4)$: ada $2$ segitiga besar luas $4$ ($(0,0)-(2,2)-(0,4)$ dan $(2,2)-(0,4)-(4,4)$) + $2$ segitiga lancip luas $1$ ($(1,1)-(2,2)-(1,3)$ dan $(2,2)-(1,3)-(3,3)$) = $4$ segitiga.',
          'Total $= 10 + 16 + 4 = 30$.',
        ],
        jebakan: 'Dua segitiga kecil yang paling sering luput adalah segitiga yang kaki-kakinya menjulur keluar kotak $[0,2]\\times[2,4]$ yaitu $(1,1)-(2,2)-(1,3)$ dan $(2,2)-(1,3)-(3,3)$!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 4. Cara paling aman adalah mengelompokkan segitiga berdasarkan luasnya. Pertama, luas setengah satuan berjumlah 12 segitiga, terdiri dari 4 di sepanjang diagonal utama dan 8 di dalam persegi kiri atas. Kedua, luas 1 satuan berjumlah 6 segitiga. Ketiga, luas 2 satuan berjumlah 7 segitiga. Keempat, luas 4 satuan berjumlah 2 segitiga. Kelima, luas 4 setengah satuan berjumlah 2 segitiga. Keenam, luas 8 satuan yaitu segitiga terluar berjumlah 1. Jika dijumlahkan, 12 ditambah 6 ditambah 7 ditambah 2 ditambah 2 ditambah 1 sama dengan 30 segitiga. Jadi jawabannya adalah D.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 4. Pecah jadi tiga bagian. Kisi segitiga asli berisi 10 segitiga. Persegi bersilang di kiri atas berisi 16 segitiga baru. Lalu jangan lupa 4 segitiga lintas batas, yaitu 2 segitiga besar luas 4 dan 2 segitiga lancip luas 1 yang menempel di bawah dan kanan persegi. Total 10 ditambah 16 ditambah 4 sama dengan 30. Jawaban D.',
    },
  },

  // ===================== SOAL 5 (PG) =====================
  {
    id: 'q-05',
    number: 5,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Untuk setiap bilangan bulat $r$, didefinisikan operator $[r]$ sebagai berikut:\n$$[r] = \\begin{cases} \\dfrac{r^2 - 4}{4}, & \\text{jika } r \\text{ genap dan } r > 0 \\\\[8pt] 3 - \\dfrac{r^2}{2}, & \\text{jika } r \\text{ genap dan } r \\le 0 \\\\[8pt] \\dfrac{1 - r^2}{4}, & \\text{jika } r \\text{ ganjil} \\end{cases}$$\nNilai dari $\\big[[0] - [-3]\\big] + \\big[1 - [-4]\\big]$ sama dengan ...',
    options: [
      { id: 'A', label: '$-14$', speechText: 'A. minus 14' },
      { id: 'B', label: '$-4$', speechText: 'B. minus 4' },
      { id: 'C', label: '$2$', speechText: 'C. 2' },
      { id: 'D', label: '$6$', speechText: 'D. 6' },
      { id: 'E', label: '$14$', speechText: 'E. 14' },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 5. Untuk setiap bilangan bulat r, didefinisikan operator kurung siku r menjadi tiga aturan. Aturan pertama: r kuadrat minus 4 dibagi 4 jika r genap dan lebih dari nol. Aturan kedua: 3 dikurangi r kuadrat dibagi 2 jika r genap dan kurang dari atau sama dengan nol. Aturan ketiga: 1 dikurangi r kuadrat dibagi 4 jika r ganjil. Hitunglah nilai dari kurung siku dalam kurung siku 0 dikurangi kurung siku minus 3, ditambah kurung siku dari 1 dikurangi kurung siku minus 4.',
    irt: { a: 1.25, b: 0.25, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Fungsi piecewise $[r]$ untuk bilangan bulat $r$ dengan tiga cabang (genap positif, genap non-positif, ganjil).',
        ditanyakan: 'Nilai dari $\\big[[0] - [-3]\\big] + \\big[1 - [-4]\\big]$.',
        konsep: 'Evaluasi fungsi bersarang (komposisi) dari dalam ke luar dengan ketelitian paritas (ingat: $0$ adalah bilangan genap!).',
        langkah: [
          'Hitung suku terdalam bagian pertama: $r = 0$ adalah genap dan $r \\le 0$, sehingga $[0] = 3 - \\dfrac{0^2}{2} = 3$.',
          'Hitung $[-3]$: $r = -3$ adalah ganjil, sehingga $[-3] = \\dfrac{1 - (-3)^2}{4} = \\dfrac{1 - 9}{4} = -2$.',
          'Kurangkan: $[0] - [-3] = 3 - (-2) = 5$.',
          'Evaluasi lapis luar pertama: $r = 5$ adalah ganjil, sehingga $[5] = \\dfrac{1 - 5^2}{4} = \\dfrac{1 - 25}{4} = -6$.',
          'Hitung suku terdalam bagian kedua: $r = -4$ adalah genap dan $r \\le 0$, sehingga $[-4] = 3 - \\dfrac{(-4)^2}{2} = 3 - 8 = -5$.',
          'Kurangkan: $1 - [-4] = 1 - (-5) = 6$.',
          'Evaluasi lapis luar kedua: $r = 6$ adalah genap dan $r > 0$, sehingga $[6] = \\dfrac{6^2 - 4}{4} = \\dfrac{32}{4} = 8$.',
          'Jumlahkan kedua bagian: $-6 + 8 = 2$.',
        ],
        kesimpulan: 'Nilai ekspresi tersebut adalah $2$ (Pilihan **C**).',
        analisisOpsi: [
          'A ($-14$): Salah mengambil cabang kedua untuk $[6]$ sehingga mendapat $-6 - 8 = -14$ (atau lupa tanda negatif).',
          'B ($-4$): Menganggap $[0] = 0$ sehingga $[0 - (-2)] = [2] = 0$ dan salah hitung suku lain.',
          'D ($6$): Salah menghitung $[5]$ atau salah tanda pada $[0] - [-3] = 3 - 2 = 1 \\implies [1] = 0$, lalu $0 + 8 = 8$.',
          'E ($14$): Salah tanda pada $[5]$ menjadi $+6$, sehingga $6 + 8 = 14$.',
        ],
      },
      kilat: {
        strategiUtama: 'Hitung dari kurung terdalam langsung, perhatikan bahwa fungsi hanya bergantung pada $r^2$ sehingga $[-r] = [r]$ khusus untuk cabang ganjil!',
        langkahCepat: [
          '$[0] = 3$, $[-3] = (1-9)/4 = -2 \\implies [3-(-2)] = [5] = (1-25)/4 = -6$.',
          '$[-4] = 3 - 8 = -5 \\implies [1-(-5)] = [6] = (36-4)/4 = 8$.',
          'Gabung: $-6 + 8 = 2$.',
        ],
        jebakan: 'Jangan pernah lupa bahwa $0$ tergolong bilangan **genap**, sehingga masuk cabang $r$ genap dan $r \\le 0$ ($[0] = 3$).',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 5. Evaluasi dari dalam ke luar. Nol adalah bilangan genap kurang dari atau sama dengan nol, sehingga kurung siku nol sama dengan 3. Minus 3 adalah ganjil, sehingga kurung siku minus 3 sama dengan 1 minus 9 dibagi 4 yaitu minus 2. Selisihnya 3 dikurangi minus 2 sama dengan 5. Kurung siku 5 sama dengan 1 minus 25 dibagi 4 yaitu minus 6. Bagian kedua: kurung siku minus 4 sama dengan 3 minus 8 yaitu minus 5. Satu dikurangi minus 5 sama dengan 6. Karena 6 genap lebih dari nol, kurung siku 6 sama dengan 36 minus 4 dibagi 4 yaitu 8. Totalnya minus 6 ditambah 8 sama dengan 2. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 5. Ingat nol itu genap! Jadi kurung siku nol nilainya 3, kurung siku minus 3 nilainya minus 2, selisihnya 5, lalu kurung siku 5 adalah minus 6. Suku kedua: kurung siku minus 4 nilainya minus 5, satu dikurangi minus 5 adalah 6, kurung siku 6 nilainya 8. Hasil akhir minus 6 ditambah 8 sama dengan 2. Jawaban C.',
    },
  },

  // ===================== KELOMPOK A: SOAL 6, 7, 8 (PG) =====================
  {
    id: 'q-06',
    number: 6,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt: 'Berdasarkan informasi pada stimulus bersama di atas, nilai $a^2 - p + a$ sama dengan ...',
    options: [
      { id: 'A', label: '$4$', speechText: 'A. 4' },
      { id: 'B', label: '$8$', speechText: 'B. 8' },
      { id: 'C', label: '$12$', speechText: 'C. 12' },
      { id: 'D', label: '$16$', speechText: 'D. 16' },
      { id: 'E', label: '$20$', speechText: 'E. 20' },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 6. Berdasarkan informasi pada stimulus bersama mengenai grafik g dan garis L, nilai dari a kuadrat minus p ditambah a sama dengan berapa?',
    irt: { a: 1.3, b: 0.35, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Parabola $g(x) = x^2 - 2x - 15$, garis $L : ax - 2y + 34 = 0$, berpotongan di $C(p, q)$ dan $D(-4, t)$ dengan $p \\neq -4$.',
        ditanyakan: 'Nilai $a^2 - p + a$.',
        konsep: 'Titik potong dua grafik memenuhi kedua persamaan secara simultan dan teorema Vieta ($x_1 + x_2 = -b/a$).',
        langkah: [
          'Titik $D(-4, t)$ berada pada parabola $g(x)$, maka $t = g(-4) = (-4)^2 - 2(-4) - 15 = 16 + 8 - 15 = 9$. Jadi $D(-4, 9)$.',
          'Substitusikan $D(-4, 9)$ ke garis $L : ax - 2y + 34 = 0$: $a(-4) - 2(9) + 34 = 0 \\implies -4a + 16 = 0 \\implies a = 4$.',
          'Persamaan garis $L$ menjadi $4x - 2y + 34 = 0 \\iff y = 2x + 17$.',
          'Cari absis titik potong $C(p, q)$: $x^2 - 2x - 15 = 2x + 17 \\implies x^2 - 4x - 32 = 0$.',
          'Faktorkan: $(x - 8)(x + 4) = 0$. Karena $p \\neq -4$, diperoleh $p = 8$.',
          'Hitung $a^2 - p + a = 4^2 - 8 + 4 = 16 - 8 + 4 = 12$.',
        ],
        kesimpulan: 'Nilai $a^2 - p + a$ adalah $12$ (Pilihan **C**).',
        analisisOpsi: [
          'A ($4$): Lupa menambahkan $+a$ atau salah tanda pada $p$.',
          'B ($8$): Hanya mencari $p = 8$ atau menghitung $a^2 - p = 8$.',
          'D ($16$): Salah menemukan $p = 4$ sehingga $16 - 4 + 4 = 16$.',
          'E ($20$): Hanya menghitung $a^2 + a = 20$ tanpa mengurangkan $p$.',
        ],
      },
      kilat: {
        strategiUtama: 'Cari $a$ dulu dari titik $D$, lalu langsung pakai **jumlah akar Vieta** untuk mendapat $p$ tanpa memfaktorkan!',
        langkahCepat: [
          'Dari $g(-4) = 16 + 8 - 15 = 9$, masukkan ke $-4a - 18 + 34 = 0 \\implies a = 4$.',
          'Persamaan potong: $x^2 - 2x - 15 = 2x + 17 \\implies$ koefisien $x$ adalah $-4$.',
          'Rumus jumlah akar: $p + (-4) = -(-4)/1 = 4 \\implies p = 8$.',
          'Hitung: $16 - 8 + 4 = 12$.',
        ],
        jebakan: 'Saat membagi $ax - 2y + 34 = 0$ untuk menjadi $y = mx + c$, jangan lupa membagi koefisien $x$ dengan $2$ ($m = a/2 = 2$).',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 6. Substitusi x sama dengan minus 4 ke fungsi g untuk memperoleh t sama dengan 16 ditambah 8 minus 15 yaitu 9. Masukkan titik minus 4 koma 9 ke garis L sehingga minus 4 a dikurangi 18 ditambah 34 sama dengan nol, diperoleh a sama dengan 4. Maka garis L adalah y sama dengan 2 x ditambah 17. Samakan dengan parabola menjadi x kuadrat minus 4 x minus 32 sama dengan nol, difaktorkan menghasilkan x sama dengan 8 atau minus 4. Jadi p sama dengan 8. Hasil a kuadrat minus p ditambah a adalah 16 minus 8 ditambah 4 sama dengan 12. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 6. Dapat titik D minus 4 koma 9, langsung dapat a sama dengan 4. Persamaan potong memiliki jumlah akar 4, karena satu akarnya minus 4 maka akar lainnya p langsung ketemu 8. Hitung 16 minus 8 ditambah 4 hasilnya 12. Jawaban C.',
    },
  },
  {
    id: 'q-07',
    number: 7,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt: 'Jika titik $E(r, 1)$ terletak pada garis $k$ dan $m$ adalah gradien garis $k$, maka nilai $m \\times (r + 10)$ sama dengan ...',
    options: [
      { id: 'A', label: '$-8$', speechText: 'A. minus 8' },
      { id: 'B', label: '$-4$', speechText: 'B. minus 4' },
      { id: 'C', label: '$0$', speechText: 'C. 0' },
      { id: 'D', label: '$2$', speechText: 'D. 2' },
      { id: 'E', label: '$4$', speechText: 'E. 4' },
    ],
    correctAnswer: 'E',
    speechText:
      'Soal nomor 7. Jika titik E dengan koordinat r koma 1 terletak pada garis k, dan m adalah gradien garis k, maka nilai m dikali r ditambah 10 sama dengan berapa?',
    irt: { a: 1.2, b: 0.15, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Garis $k$ melalui $C(8, 33)$ dan $D(-4, 9)$, identik dengan garis $L : 4x - 2y + 34 = 0$. Titik $E(r, 1) \\in k$.',
        ditanyakan: 'Nilai $m \\times (r + 10)$.',
        konsep: 'Garis lurus tunggal ditentukan oleh dua titik berbeda, sehingga garis $k$ berimpit dengan garis $L$.',
        langkah: [
          'Karena hanya ada satu garis lurus yang melalui dua titik berbeda $C$ dan $D$, maka garis $k$ sama persis dengan garis $L : 4x - 2y + 34 = 0 \\iff y = 2x + 17$.',
          'Gradien garis $k$ adalah $m = 2$ (dapat dicek lewat titik $C(8,33)$ dan $D(-4,9)$: $m = \\dfrac{33-9}{8-(-4)} = \\dfrac{24}{12} = 2$).',
          'Karena titik $E(r, 1)$ terletak pada garis $k$, substitusikan $y = 1$: $1 = 2r + 17 \\implies 2r = -16 \\implies r = -8$.',
          'Hitung hasil akhir: $m \\times (r + 10) = 2 \\times (-8 + 10) = 2 \\times 2 = 4$.',
        ],
        kesimpulan: 'Nilai $m \\times (r + 10)$ adalah $4$ (Pilihan **E**).',
        analisisOpsi: [
          'A ($-8$): Hanya menuliskan nilai $r = -8$.',
          'B ($-4$): Salah tanda saat menghitung $r + 10$ atau memakai gradien $m = -2$.',
          'C ($0$): Kesalahan mendapatkan $r = -10$.',
          'D ($2$): Hanya menuliskan gradien $m = 2$ atau nilai $(r + 10) = 2$.',
        ],
      },
      kilat: {
        strategiUtama: 'Jangan menghitung ulang titik $C(8, 33)$! Garis $k$ pasti berimpit dengan garis $L$, jadi langsung ambil $m = a/2 = 2$.',
        langkahCepat: [
          'Dari $4x - 2y + 34 = 0 \\implies y = 2x + 17$, langsung dapat $m = 2$.',
          'Untuk $y = 1$: $2r = -16 \\implies r = -8$.',
          'Hitung $2 \\times (-8 + 10) = 4$.',
        ],
        jebakan: 'Banyak peserta membuang waktu mencari koordinat $C$ dulu untuk menghitung gradien, padahal $k \\equiv L$.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 7. Karena garis k melalui dua titik potong yang sama dengan garis L, garis k berimpit dengan L yaitu y sama dengan 2 x ditambah 17. Maka gradien m sama dengan 2. Substitusikan y sama dengan 1 sehingga 1 sama dengan 2 r ditambah 17, menghasilkan r sama dengan minus 8. Jadi m dikali r ditambah 10 sama dengan 2 dikali minus 8 ditambah 10, yaitu 2 kali 2 sama dengan 4. Jawaban E.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 7. Garis k itu sama persis dengan garis L. Jadi gradien m langsung 2. Masukkan y sama dengan 1, langsung dapat r minus 8. Maka 2 dikali minus 8 tambah 10 hasilnya 4. Jawaban E.',
    },
  },
  {
    id: 'q-08',
    number: 8,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt: 'Persamaan garis $h$ yang tegak lurus terhadap garis $k$ dan melalui titik puncak parabola $g(x)$ adalah ...',
    options: [
      { id: 'A', label: '$x + 2y + 31 = 0$', speechText: 'A. x ditambah 2 y ditambah 31 sama dengan nol' },
      { id: 'B', label: '$x - 2y - 33 = 0$', speechText: 'B. x dikurangi 2 y dikurangi 33 sama dengan nol' },
      { id: 'C', label: '$2x + y + 14 = 0$', speechText: 'C. 2 x ditambah y ditambah 14 sama dengan nol' },
      { id: 'D', label: '$2x - y - 18 = 0$', speechText: 'D. 2 x dikurangi y dikurangi 18 sama dengan nol' },
      { id: 'E', label: '$x + 2y - 31 = 0$', speechText: 'E. x ditambah 2 y dikurangi 31 sama dengan nol' },
    ],
    correctAnswer: 'A',
    speechText:
      'Soal nomor 8. Persamaan garis h yang tegak lurus terhadap garis k dan melalui titik puncak parabola g dari x adalah yang mana?',
    irt: { a: 1.4, b: 0.65, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Gradien garis $k$ adalah $m_k = 2$, dan fungsi parabola $g(x) = x^2 - 2x - 15$.',
        ditanyakan: 'Persamaan garis $h$ yang tegak lurus $k$ dan melalui puncak parabola $g(x)$.',
        konsep: 'Syarat dua garis saling tegak lurus ($m_h \\cdot m_k = -1$) dan rumus titik puncak parabola $\\left(-\\frac{b}{2a},\\, g\\!\\left(-\\frac{b}{2a}\\right)\\right)$.',
        langkah: [
          'Tentukan gradien garis $h$: $m_h = -\\dfrac{1}{m_k} = -\\dfrac{1}{2}$.',
          'Tentukan absis puncak parabola $g(x) = x^2 - 2x - 15$: $x_p = -\\dfrac{-2}{2(1)} = 1$.',
          'Tentukan ordinat puncak: $y_p = g(1) = 1^2 - 2(1) - 15 = -16$. Jadi titik puncak adalah $(1, -16)$.',
          'Susun persamaan garis $h$: $y - (-16) = -\\dfrac{1}{2}(x - 1) \\iff 2(y + 16) = -(x - 1)$.',
          'Sederhanakan: $2y + 32 = -x + 1 \\iff x + 2y + 31 = 0$.',
        ],
        kesimpulan: 'Persamaan garis $h$ adalah $x + 2y + 31 = 0$ (Pilihan **A**).',
        analisisOpsi: [
          'B ($x - 2y - 33 = 0$): Gradiennya $+\\frac{1}{2}$ (tidak tegak lurus terhadap $m_k = 2$).',
          'C ($2x + y + 14 = 0$): Gradiennya $-2$ (lupa membalik pecahan saat mencari gradien tegak lurus).',
          'D ($2x - y - 18 = 0$): Sejajar dengan garis $k$ ($m = 2$).',
          'E ($x + 2y - 31 = 0$): Salah tanda pada konstanta saat memindahkan ruas.',
        ],
      },
      kilat: {
        strategiUtama: 'Tukar koefisien $x$ dan $y$ dari $2x - y + 17 = 0$ dan balik satu tanda → pasti berbentuk $x + 2y + c = 0$, lalu substitusi puncak $(1, -16)$!',
        langkahCepat: [
          'Garis $k$: $2x - y + 17 = 0 \\implies$ garis tegak lurus pasti $x + 2y + c = 0$ (hanya tersisa opsi **A** dan **E**!).',
          'Puncak $g(x)$ ada di $x = 1 \\implies y = 1 - 2 - 15 = -16$.',
          'Substitusi $(1, -16)$: $1 + 2(-16) + c = 0 \\implies -31 + c = 0 \\implies c = 31$.',
          'Hasil: $x + 2y + 31 = 0$ (**A**).',
        ],
        jebakan: 'Perhatikan tanda saat memindahkan $-31$ ke kanan: $c = +31$, bukan $-31$!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 8. Karena gradien garis k sama dengan 2, gradien garis yang tegak lurus adalah minus setengah. Titik puncak parabola x kuadrat minus 2 x minus 15 berada di x sama dengan 1 dan y sama dengan minus 16. Susun persamaan garis y ditambah 16 sama dengan minus setengah dikali x minus 1. Kalikan 2 menjadi 2 y ditambah 32 sama dengan minus x ditambah 1. Pindah ruas menjadi x ditambah 2 y ditambah 31 sama dengan nol. Jawaban A.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 8. Dari garis 2 x minus y, garis tegak lurusnya pasti berbentuk x ditambah 2 y ditambah c sama dengan nol. Tersisa opsi A atau E. Titik puncak parabola adalah 1 koma minus 16. Masukkan ke x ditambah 2 y menghasilkan minus 31, sehingga c harus positif 31 agar sama dengan nol. Langsung pilih A.',
    },
  },

  // ===================== KELOMPOK B: SOAL 9, 10, 11 (PG — STIMULUS GAMBAR) =====================
  {
    id: 'q-09',
    number: 9,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Geometri & Koordinat',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt: 'Jarak terdekat antara titik $P$ ke garis yang memuat sisi $\\overline{QR}$ sama dengan ...',
    options: [
      { id: 'A', label: '$5$', speechText: 'A. 5' },
      { id: 'B', label: '$6$', speechText: 'B. 6' },
      { id: 'C', label: '$7$', speechText: 'C. 7' },
      { id: 'D', label: '$\\sqrt{65}$', speechText: 'D. akar kuadrat dari 65' },
      { id: 'E', label: '$\\sqrt{85}$', speechText: 'E. akar kuadrat dari 85' },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 9. Berdasarkan gambar alas prisma segitiga P Q R dengan titik Q 1 koma 2, R 7 koma 10, dan P 9 koma 1, jarak terdekat antara titik P ke garis yang memuat sisi Q R sama dengan berapa?',
    irt: { a: 1.45, b: 0.85, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Koordinat sudut segitiga alas: $Q(1, 2)$, $R(7, 10)$, dan $P(9, 1)$.',
        ditanyakan: 'Jarak tegak lurus $d$ dari titik $P(9, 1)$ ke garis $QR$.',
        konsep: 'Persamaan garis melalui dua titik dan rumus jarak titik $(x_0, y_0)$ ke garis $Ax + By + C = 0$, yaitu $d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.',
        langkah: [
          'Tentukan gradien garis $QR$: $m_{QR} = \\dfrac{10 - 2}{7 - 1} = \\dfrac{8}{6} = \\dfrac{4}{3}$.',
          'Susun persamaan garis $QR$ melalui $Q(1, 2)$: $y - 2 = \\dfrac{4}{3}(x - 1) \\iff 3y - 6 = 4x - 4 \\iff 4x - 3y + 2 = 0$.',
          'Terapkan rumus jarak titik $P(9, 1)$ ke garis $4x - 3y + 2 = 0$:',
          '$d = \\dfrac{|4(9) - 3(1) + 2|}{\\sqrt{4^2 + (-3)^2}} = \\dfrac{|36 - 3 + 2|}{\\sqrt{16 + 9}} = \\dfrac{35}{5} = 7$.',
        ],
        kesimpulan: 'Jarak terdekat titik $P$ ke sisi $\\overline{QR}$ adalah $7$ satuan (Pilihan **C**).',
        analisisOpsi: [
          'A ($5$): Salah menghitung penyebut akar Pythagoras atau mengira selisih koordinat.',
          'B ($6$): Merupakan jarak horizontal $x_R - x_Q = 6$, bukan jarak $P$ ke $QR$.',
          'D ($\\sqrt{65}$): Panjang sisi miring $PQ = \\sqrt{(9-1)^2 + (1-2)^2} = \\sqrt{65}$.',
          'E ($\\sqrt{85}$): Panjang sisi miring $PR = \\sqrt{(9-7)^2 + (1-10)^2} = \\sqrt{85}$.',
        ],
      },
      kilat: {
        strategiUtama: 'Hitung luas dulu dengan metode determinan (shoelace) lalu bagi dengan panjang $QR = 10$ (tripel Pythagoras $6, 8, 10$)!',
        langkahCepat: [
          'Vektor $\\vec{QR} = (6, 8) \\implies |QR| = 10$.',
          'Vektor $\\vec{QP} = (8, -1)$. Determinan 2D (luas jajar genjang): $|6(-1) - 8(8)| = |-6 - 64| = 70$.',
          'Jarak tegak lurus = $\\dfrac{\\text{luas jajar genjang}}{\\text{alas}} = \\dfrac{70}{10} = 7$!',
        ],
        jebakan: 'Karena sisi $QR$ miring, jarak titik $P$ ke $QR$ **bukan** selisih koordinat $y$ maupun panjang sisi $PQ$ atau $PR$.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 9. Cari persamaan garis Q R dengan gradien 8 per 6 yaitu 4 per 3 melalui titik 1 koma 2, diperoleh 4 x minus 3 y ditambah 2 sama dengan nol. Dengan rumus jarak titik P 9 koma 1 ke garis tersebut, pembilang adalah nilai mutlak dari 36 minus 3 ditambah 2 yaitu 35, dan penyebut adalah akar dari 16 ditambah 9 yaitu 5. Maka jarak terdekat adalah 35 dibagi 5 sama dengan 7. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 9. Pakai trik determinan vektor! Vektor Q R adalah 6 koma 8 sehingga panjangnya langsung 10. Vektor Q P adalah 8 koma minus 1. Nilai mutlak perkalian silang yaitu 6 kali minus 1 dikurangi 8 kali 8 adalah 70. Bagi 10 langsung dapat jarak tegak lurus yaitu 7. Jawaban C.',
    },
  },
  {
    id: 'q-10',
    number: 10,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Geometri & Koordinat',
    difficultyLabel: 'Sedang-Tinggi',
    prompt: 'Luas daerah segitiga $PQR$ sama dengan ...',
    options: [
      { id: 'A', label: '$25$', speechText: 'A. 25' },
      { id: 'B', label: '$30$', speechText: 'B. 30' },
      { id: 'C', label: '$35$', speechText: 'C. 35' },
      { id: 'D', label: '$40$', speechText: 'D. 40' },
      { id: 'E', label: '$70$', speechText: 'E. 70' },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 10. Luas daerah segitiga P Q R tersebut sama dengan berapa satuan luas?',
    irt: { a: 1.1, b: -0.1, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Segitiga $PQR$ dengan $Q(1, 2)$, $R(7, 10)$, $P(9, 1)$, dan jarak $P$ ke garis $QR$ adalah $d = 7$.',
        ditanyakan: 'Luas daerah segitiga $PQR$.',
        konsep: 'Rumus luas segitiga $L = \\dfrac{1}{2} \\times \\text{alas} \\times \\text{tinggi}$ serta verifikasi dengan metode koordinat (Shoelace).',
        langkah: [
          'Hitung panjang alas $\\overline{QR}$: $QR = \\sqrt{(7 - 1)^2 + (10 - 2)^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.',
          'Substitusikan alas $QR = 10$ dan tinggi segitiga $d = 7$: $L = \\dfrac{1}{2} \\times 10 \\times 7 = 35$.',
          'Verifikasi menggunakan rumus Shoelace: $L = \\dfrac{1}{2}\\big|1(10 - 1) + 7(1 - 2) + 9(2 - 10)\\big| = \\dfrac{1}{2}|9 - 7 - 72| = \\dfrac{1}{2}(70) = 35$.',
        ],
        kesimpulan: 'Luas daerah segitiga $PQR$ adalah $35$ satuan luas (Pilihan **C**).',
        analisisOpsi: [
          'A ($25$): Salah menghitung panjang $QR$ atau tinggi segitiga.',
          'B ($30$): Mengira segitiga siku-siku dengan alas $6$ dan tinggi $10$ atau sebaliknya.',
          'D ($40$): Salah menghitung jarak $P$ ke $QR$ menjadi $8$.',
          'E ($70$): Lupa mengalikan dengan faktor $\\dfrac{1}{2}$ pada rumus luas segitiga.',
        ],
      },
      kilat: {
        strategiUtama: 'Langsung gunakan metode *bounding box* persegi panjang $[1,9] \\times [1,10]$ atau determinan setengah perkalian silang.',
        langkahCepat: [
          'Kotak pembungkus $x \\in [1, 9]$ (lebar $8$) dan $y \\in [1, 10]$ (tinggi $9$) memiliki luas $72$.',
          'Kurangi 3 segitiga siku-siku di sudut luar: $\\frac{1}{2}(6\\cdot 8) + \\frac{1}{2}(2\\cdot 9) + \\frac{1}{2}(8\\cdot 1) = 24 + 9 + 4 = 37$.',
          'Luas $\\triangle PQR = 72 - 37 = 35$.',
        ],
        jebakan: 'Pilihan E ($70$) adalah jebakan klasik bagi peserta yang lupa membagi dua hasil perkalian alas dan tinggi.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 10. Panjang sisi alas Q R adalah akar dari 6 kuadrat ditambah 8 kuadrat yaitu 10. Dengan tinggi segitiga yang sudah diperoleh yaitu 7, maka luas segitiga P Q R sama dengan setengah dikali 10 dikali 7 sama dengan 35 satuan luas. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 10. Bungkus segitiga dengan persegi panjang 8 kali 9 yang luasnya 72. Kurangi tiga segitiga siku-siku di sudut luar yang total luasnya 24 ditambah 9 ditambah 4 yaitu 37. Maka 72 dikurangi 37 langsung dapat 35. Jawaban C.',
    },
  },
  {
    id: 'q-11',
    number: 11,
    type: 'multiple_choice',
    typeLabel: 'Pilihan Ganda',
    domain: 'Geometri & Koordinat',
    difficultyLabel: 'Sedang-Tinggi',
    prompt: 'Jika $t$ adalah tinggi prisma tegak segitiga tersebut dan $d$ adalah jarak titik $P$ ke sisi $\\overline{QR}$, maka nilai $t$ dan perbandingan $t : d$ berturut-turut adalah ...',
    options: [
      { id: 'A', label: '$3$ dan $3 : 7$', speechText: 'A. 3 dan 3 banding 7' },
      { id: 'B', label: '$6$ dan $6 : 7$', speechText: 'B. 6 dan 6 banding 7' },
      { id: 'C', label: '$6$ dan $7 : 6$', speechText: 'C. 6 dan 7 banding 6' },
      { id: 'D', label: '$7$ dan $1 : 1$', speechText: 'D. 7 dan 1 banding 1' },
      { id: 'E', label: '$12$ dan $12 : 7$', speechText: 'E. 12 dan 12 banding 7' },
    ],
    correctAnswer: 'B',
    speechText:
      'Soal nomor 11. Jika t adalah tinggi prisma tegak segitiga tersebut dan d adalah jarak titik P ke sisi Q R, maka nilai t dan perbandingan t banding d berturut-turut adalah berapa?',
    irt: { a: 1.15, b: 0.05, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Volume prisma $V = 210$, luas alas $L_{\\triangle PQR} = 35$, dan jarak $d = 7$.',
        ditanyakan: 'Nilai tinggi prisma $t$ dan rasio $t : d$.',
        konsep: 'Volume prisma tegak: $V = L_{\\text{alas}} \\times t$.',
        langkah: [
          'Substitusikan $V = 210$ dan $L_{\\text{alas}} = 35$: $210 = 35 \\times t$.',
          'Hitung tinggi prisma: $t = \\dfrac{210}{35} = 6$ satuan.',
          'Bentuk perbandingan $t : d = 6 : 7$ (sudah paling sederhana karena $\\text{FPB}(6, 7) = 1$).',
        ],
        kesimpulan: 'Nilai $t = 6$ dan perbandingan $t : d = 6 : 7$ (Pilihan **B**).',
        analisisOpsi: [
          'A ($3$ dan $3 : 7$): Salah memakai rumus volume limas $V = \\frac{1}{3} L_a t$ terbalik atau lupa faktor $2$ saat membagi.',
          'C ($6$ dan $7 : 6$): Jebakan urutan perbandingan terbalik ($d : t$, bukan $t : d$).',
          'D ($7$ dan $1 : 1$): Salah menghitung luas alas menjadi $30$ sehingga $210/30 = 7$.',
          'E ($12$ dan $12 : 7$): Kesalahan saat mengalikan $2$ karena salah rumus volume.',
        ],
      },
      kilat: {
        strategiUtama: 'Langsung bagi $210$ dengan $35$ ($35 \\times 2 = 70$, $210 = 3 \\times 70 \\implies 3 \\times 2 = 6$) dan cek urutan $t : d$.',
        langkahCepat: [
          '$210 / 35 = (210 / 70) \\times 2 = 3 \\times 2 = 6$.',
          'Cek urutan: $t$ dulu ($6$), baru $d$ ($7$) → $6 : 7$ (**B**).',
        ],
        jebakan: 'Perhatikan urutan perbandingan yang diminta! Opsi C membalik rasio menjadi $7 : 6$.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 11. Volume prisma sama dengan luas alas dikali tinggi. Jadi 210 sama dengan 35 dikali t, sehingga tinggi prisma t sama dengan 210 dibagi 35 yaitu 6. Dengan d sama dengan 7, perbandingan t banding d adalah 6 banding 7. Jawaban B.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 11. Dua ratus sepuluh dibagi 35 sama dengan 6. Pastikan urutan perbandingannya t dulu lalu d, sehingga menjadi 6 banding 7. Jangan terkecoh opsi C yang terbalik. Jawaban B.',
    },
  },

  // ===================== SOAL 12 (PGK 1-4) =====================
  {
    id: 'q-12',
    number: 12,
    type: 'complex_mc',
    typeLabel: 'Pilihan Ganda Kompleks',
    domain: 'Bilangan & Teori Bilangan',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Diketahui dua bilangan bulat positif $M = 30^2 - 12^2$ dan $N = 21^2 + 189$. Di antara pilihan berikut, bilangan yang merupakan **faktor persekutuan** dari $M$ dan $N$ adalah ...',
    statements: [
      { index: '(1)', content: '$18$', speech: 'Pernyataan 1: 18' },
      { index: '(2)', content: '$21$', speech: 'Pernyataan 2: 21' },
      { index: '(3)', content: '$42$', speech: 'Pernyataan 3: 42' },
      { index: '(4)', content: '$28$', speech: 'Pernyataan 4: 28' },
    ],
    options: [
      { id: 'A', label: '(1), (2), dan (3) SAJA yang benar', speechText: 'A. pernyataan 1, 2, dan 3 saja yang benar' },
      { id: 'B', label: '(1) dan (3) SAJA yang benar', speechText: 'B. pernyataan 1 dan 3 saja yang benar' },
      { id: 'C', label: '(2) dan (4) SAJA yang benar', speechText: 'C. pernyataan 2 dan 4 saja yang benar' },
      { id: 'D', label: 'HANYA (4) yang benar', speechText: 'D. hanya pernyataan 4 yang benar' },
      { id: 'E', label: 'SEMUA pilihan benar', speechText: 'E. semua pilihan benar' },
    ],
    correctAnswer: 'A',
    speechText:
      'Soal nomor 12. Pilihan ganda kompleks. Diketahui M sama dengan 30 kuadrat dikurangi 12 kuadrat, dan N sama dengan 21 kuadrat ditambah 189. Di antara pilihan 1 yaitu 18, 2 yaitu 21, 3 yaitu 42, dan 4 yaitu 28, manakah yang merupakan faktor persekutuan dari M dan N?',
    irt: { a: 1.45, b: 0.7, c: 0.2 },
    solution: {
      formal: {
        diketahui: '$M = 30^2 - 12^2$ dan $N = 21^2 + 189$.',
        ditanyakan: 'Bilangan pada (1)–(4) yang membagi habis **sekaligus** $M$ dan $N$.',
        konsep: 'Faktorisasi aljabar ($a^2 - b^2 = (a-b)(a+b)$), sifat distributif, dan faktorisasi prima untuk mencari FPB.',
        langkah: [
          'Faktorkan $M$: $M = (30 - 12)(30 + 12) = 18 \\times 42 = (2 \\times 3^2)(2 \\times 3 \\times 7) = 2^2 \\times 3^3 \\times 7 = 756$.',
          'Faktorkan $N$: perhatikan $189 = 21 \\times 9$, maka $N = 21(21 + 9) = 21 \\times 30 = (3 \\times 7)(2 \\times 3 \\times 5) = 2 \\times 3^2 \\times 5 \\times 7 = 630$.',
          'Tentukan FPB$(M, N)$ dengan mengambil faktor prima bersama berpangkat terkecil: $\\text{FPB}(M, N) = 2^1 \\times 3^2 \\times 7^1 = 126$.',
          'Uji setiap pernyataan terhadap faktor dari $126 = 2 \\times 3^2 \\times 7$:',
          '• (1) $18 = 2 \\times 3^2$ → membagi $126$ ($126/18 = 7$) (**BENAR**).',
          '• (2) $21 = 3 \\times 7$ → membagi $126$ ($126/21 = 6$) (**BENAR**).',
          '• (3) $42 = 2 \\times 3 \\times 7$ → membagi $126$ ($126/42 = 3$) (**BENAR**).',
          '• (4) $28 = 2^2 \\times 7$ → **tidak** membagi $126$ karena pangkat faktor $2$ pada $N$ hanya $2^1$ ($630 / 28 = 22{,}5$) (**SALAH**).',
        ],
        kesimpulan: 'Pernyataan yang benar adalah (1), (2), dan (3) SAJA (Pilihan **A**).',
      },
      kilat: {
        strategiUtama: 'Jangan kuadratkan $30^2$ atau $21^2$! Langsung faktorkan lalu cek pembagi paling mencurigakan: **(4) $28$** (butuh faktor $4$).',
        langkahCepat: [
          '$M = 18 \\times 42$ → langsung terlihat mengandung faktor $18$ dan $42$, serta $21$ (karena $42 = 2 \\times 21$).',
          '$N = 21 \\times 30$ → hanya genap pangkat satu ($30 = 2 \\times 15$, sedangkan $21$ ganjil), sehingga **mustahil habis dibagi $4$**!',
          'Karena $28$ kelipatan $4$, pernyataan (4) langsung gugur. Sisa opsi A atau B.',
          'Cek $N = 21 \\times 30$ habis dibagi $18$? Ya ($21$ punya $3$, $30$ punya $6$). Habis dibagi $21$? Jelas! Habis dibagi $42$? Ya ($21 \\times 2$). Jadi **(1), (2), dan (3)** benar (**A**).',
        ],
        jebakan: 'Bilangan $28$ memang membagi habis $M$ ($756 / 28 = 27$), tetapi gagal membagi $N$ ($630 / 28 = 22{,}5$). Faktor persekutuan wajib membagi **keduanya**!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 12. Faktorkan M menjadi 30 minus 12 dikali 30 ditambah 12 yaitu 18 kali 42, dengan faktorisasi prima 2 kuadrat kali 3 pangkat 3 kali 7. Faktorkan N menjadi 21 kali 21 ditambah 9 yaitu 21 kali 30, dengan faktorisasi prima 2 kali 3 kuadrat kali 5 kali 7. Maka FPB dari M dan N adalah 2 kali 3 kuadrat kali 7 sama dengan 126. Dari keempat pilihan, 18, 21, dan 42 membagi habis 126. Sedangkan 28 membutuhkan faktor 2 kuadrat, padahal N hanya memiliki satu faktor 2. Jadi pernyataan 1, 2, dan 3 saja yang benar. Jawaban A.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 12. M adalah 18 kali 42 dan N adalah 21 kali 30. Lihat sekilas bahwa N tidak habis dibagi 4 karena 21 ganjil dan 30 cuma punya satu faktor 2. Jadi 28 pasti gagal. Sedangkan 18, 21, dan 42 semuanya jelas membagi keduanya. Langsung pilih A.',
    },
  },

  // ===================== SOAL 13 (PGK 1-4) =====================
  {
    id: 'q-13',
    number: 13,
    type: 'complex_mc',
    typeLabel: 'Pilihan Ganda Kompleks',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Suatu fungsi $f$ memenuhi pertidaksamaan $$x^2 + 3x + 2 < f(x) < 3^x + 2^x$$ untuk setiap $x \\ge 2$. Di antara bilangan berikut, nilai yang **TIDAK MUNGKIN** sama dengan $2f(3) - 5$ adalah ...',
    statements: [
      { index: '(1)', content: '$36$', speech: 'Pernyataan 1: 36' },
      { index: '(2)', content: '$35$', speech: 'Pernyataan 2: 35' },
      { index: '(3)', content: '$64$', speech: 'Pernyataan 3: 64' },
      { index: '(4)', content: '$65$', speech: 'Pernyataan 4: 65' },
    ],
    options: [
      { id: 'A', label: '(1), (2), dan (3) SAJA yang benar', speechText: 'A. pernyataan 1, 2, dan 3 saja yang benar' },
      { id: 'B', label: '(1) dan (3) SAJA yang benar', speechText: 'B. pernyataan 1 dan 3 saja yang benar' },
      { id: 'C', label: '(2) dan (4) SAJA yang benar', speechText: 'C. pernyataan 2 dan 4 saja yang benar' },
      { id: 'D', label: 'HANYA (4) yang benar', speechText: 'D. hanya pernyataan 4 yang benar' },
      { id: 'E', label: 'SEMUA pilihan benar', speechText: 'E. semua pilihan benar' },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 13. Pilihan ganda kompleks. Fungsi f memenuhi x kuadrat ditambah 3 x ditambah 2 kurang dari f x, kurang dari 3 pangkat x ditambah 2 pangkat x untuk setiap x lebih dari atau sama dengan 2. Di antara bilangan 36, 35, 64, dan 65, manakah nilai yang tidak mungkin sama dengan 2 kali f dari 3 dikurangi 5?',
    irt: { a: 1.5, b: 0.9, c: 0.2 },
    solution: {
      formal: {
        diketahui: '$x^2 + 3x + 2 < f(x) < 3^x + 2^x$ untuk setiap $x \\ge 2$.',
        ditanyakan: 'Nilai-nilai yang **tidak mungkin** bagi $2f(3) - 5$.',
        konsep: 'Substitusi domain ke pertidaksamaan ketat ($<$) serta sifat transformasi linear pada interval.',
        langkah: [
          'Substitusikan $x = 3$ (sah karena $3 \\ge 2$):',
          '• Batas bawah: $3^2 + 3(3) + 2 = 9 + 9 + 2 = 20$.',
          '• Batas atas: $3^3 + 2^3 = 27 + 8 = 35$.',
          'Diperoleh interval ketat untuk $f(3)$: $20 < f(3) < 35$.',
          'Kalikan seluruh ruas dengan $2$ (tanda tidak berubah karena $2 > 0$): $40 < 2f(3) < 70$.',
          'Kurangkan seluruh ruas dengan $5$: $35 < 2f(3) - 5 < 65$.',
          'Karena pertidaksamaannya **ketat** (tidak memakai $\\le$), titik ujung $35$ dan $65$ **tidak termasuk** dalam interval yang mungkin.',
          'Uji opsi: (1) $36$ mungkin; (2) $35$ **tidak mungkin**; (3) $64$ mungkin; (4) $65$ **tidak mungkin**.',
        ],
        kesimpulan: 'Nilai yang tidak mungkin adalah (2) dan (4) SAJA (Pilihan **C**).',
      },
      kilat: {
        strategiUtama: 'Langsung transformasi dua angka ujung batasnya dengan $y = 2u - 5$, lalu tandai kedua titik ujungnya sebagai **TIDAK MUNGKIN**.',
        langkahCepat: [
          '$x = 3$: bawah $= 20$, atas $= 35$.',
          'Transformasi $2u - 5$: bawah $= 2(20)-5 = 35$, atas $= 2(35)-5 = 65$.',
          'Karena tandanya "$<$" (bukan "$\\le$"), maka angka **tepat** $35$ dan $65$ tidak boleh dipilih → **(2) dan (4)** (**C**).',
        ],
        jebakan: 'Jangan terbalik memilih (1) dan (3)! Pertanyaan meminta nilai yang **TIDAK MUNGKIN**, dan perhatikan tanda ketidaksamaan ketat "$<$".',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 13. Substitusikan x sama dengan 3 ke kedua batas. Batas bawah menjadi 9 ditambah 9 ditambah 2 sama dengan 20. Batas atas menjadi 27 ditambah 8 sama dengan 35. Jadi 20 kurang dari f dari 3 kurang dari 35. Kalikan 2 lalu kurangi 5, diperoleh 35 kurang dari 2 f dari 3 minus 5 kurang dari 65. Karena tanda pertidaksamaan tidak memuat sama dengan, nilai tepat 35 dan 65 tidak mungkin tercapai. Jadi pernyataan 2 dan 4 saja yang benar. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 13. Di x sama dengan 3, batasnya 20 dan 35. Kalikan 2 lalu kurang 5 jadi 35 dan 65. Karena tandanya kurang dari ketat tanpa sama dengan, tepat dua titik ujungnya yaitu 35 dan 65 tidak mungkin terjadi. Pilih pernyataan 2 dan 4 yaitu C.',
    },
  },

  // ===================== SOAL 14 (PGK 1-4) =====================
  {
    id: 'q-14',
    number: 14,
    type: 'complex_mc',
    typeLabel: 'Pilihan Ganda Kompleks',
    domain: 'Trigonometri',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Jika $0^\\circ < \\alpha < 90^\\circ$ dan $\\cos(\\alpha) = \\dfrac{8}{17}$, di antara pernyataan berikut yang **benar** adalah ...',
    statements: [
      { index: '(1)', content: '$\\dfrac{1}{\\sin(\\alpha)} + \\cot(\\alpha) = \\dfrac{5}{3}$', speech: 'Pernyataan 1: satu per sinus alfa ditambah kotangen alfa sama dengan 5 per 3' },
      { index: '(2)', content: '$\\tan(90^\\circ - \\alpha) = \\dfrac{8}{15}$', speech: 'Pernyataan 2: tangen 90 derajat minus alfa sama dengan 8 per 15' },
      { index: '(3)', content: '$\\sin(\\alpha) - \\cos(\\alpha) > \\dfrac{1}{3}$', speech: 'Pernyataan 3: sinus alfa dikurangi kosinus alfa lebih dari 1 per 3' },
      { index: '(4)', content: '$\\sec(\\alpha) - \\tan(\\alpha) = \\dfrac{1}{4}$', speech: 'Pernyataan 4: sekan alfa dikurangi tangen alfa sama dengan 1 per 4' },
    ],
    options: [
      { id: 'A', label: '(1), (2), dan (3) SAJA yang benar', speechText: 'A. pernyataan 1, 2, dan 3 saja yang benar' },
      { id: 'B', label: '(1) dan (3) SAJA yang benar', speechText: 'B. pernyataan 1 dan 3 saja yang benar' },
      { id: 'C', label: '(2) dan (4) SAJA yang benar', speechText: 'C. pernyataan 2 dan 4 saja yang benar' },
      { id: 'D', label: 'HANYA (4) yang benar', speechText: 'D. hanya pernyataan 4 yang benar' },
      { id: 'E', label: 'SEMUA pilihan benar', speechText: 'E. semua pilihan benar' },
    ],
    correctAnswer: 'E',
    speechText:
      'Soal nomor 14. Pilihan ganda kompleks. Jika alfa di antara nol dan 90 derajat dan kosinus alfa sama dengan 8 per 17, tentukan pernyataan yang benar. Satu: satu per sinus alfa ditambah kotangen alfa sama dengan 5 per 3. Dua: tangen 90 derajat minus alfa sama dengan 8 per 15. Tiga: sinus alfa minus kosinus alfa lebih dari 1 per 3. Empat: sekan alfa minus tangen alfa sama dengan 1 per 4.',
    irt: { a: 1.4, b: 0.75, c: 0.2 },
    solution: {
      formal: {
        diketahui: '$0^\\circ < \\alpha < 90^\\circ$ (kuadran I, semua rasio bernilai positif) dan $\\cos(\\alpha) = \\dfrac{8}{17}$.',
        ditanyakan: 'Pernyataan yang benar dari (1), (2), (3), dan (4).',
        konsep: 'Tripel Pythagoras $(8, 15, 17)$, definisi rasio kebalikan ($\\sec, \\csc, \\cot$), dan sudut komplemen $(90^\\circ - \\alpha)$.',
        langkah: [
          'Pada segitiga siku-siku: samping $= 8$, miring $= 17$, maka depan $= \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$.',
          'Didapat $\\sin\\alpha = \\frac{15}{17}$, $\\cos\\alpha = \\frac{8}{17}$, $\\tan\\alpha = \\frac{15}{8}$, $\\cot\\alpha = \\frac{8}{15}$, $\\sec\\alpha = \\frac{17}{8}$.',
          'Uji (1): $\\dfrac{1}{\\sin\\alpha} + \\cot\\alpha = \\dfrac{17}{15} + \\dfrac{8}{15} = \\dfrac{25}{15} = \\dfrac{5}{3}$ (**BENAR**).',
          'Uji (2): $\\tan(90^\\circ - \\alpha) = \\cot(\\alpha) = \\dfrac{8}{15}$ (**BENAR**).',
          'Uji (3): $\\sin\\alpha - \\cos\\alpha = \\dfrac{15}{17} - \\dfrac{8}{17} = \\dfrac{7}{17}$. Bandingkan dengan $\\dfrac{1}{3}$ lewat kali silang: $7 \\times 3 = 21 > 17 \\times 1 = 17$, sehingga $\\dfrac{7}{17} > \\dfrac{1}{3}$ (**BENAR**).',
          'Uji (4): $\\sec\\alpha - \\tan\\alpha = \\dfrac{17}{8} - \\dfrac{15}{8} = \\dfrac{2}{8} = \\dfrac{1}{4}$ (**BENAR**).',
        ],
        kesimpulan: 'Keempat pernyataan bernilai benar (Pilihan **E**: SEMUA pilihan benar).',
      },
      kilat: {
        strategiUtama: 'Kenali tripel Pythagoras populer $(8, 15, 17)$ dan gunakan struktur opsi SNBT: cek (4) dan (2) dulu untuk mempercepat eliminasi.',
        langkahCepat: [
          'Tripel $(8, 15, 17)$ langsung memberi sisi depan $= 15$.',
          'Cek (1): $(17+8)/15 = 25/15 = 5/3$ ✓. Cek (4): $(17-15)/8 = 2/8 = 1/4$ ✓.',
          'Karena (1) dan (4) sama-sama benar, satu-satunya opsi yang memuat keduanya adalah **E (SEMUA pilihan benar)**!',
        ],
        jebakan: 'Pada pola opsi SNBT klasik `(1,2,3) | (1,3) | (2,4) | (4) | SEMUA`, jika (1) benar dan (4) juga benar, kamu bisa langsung mengunci **E** setelah cek cepat!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 14. Dengan tripel Pythagoras 8, 15, 17, nilai sinus alfa adalah 15 per 17. Pernyataan 1: 17 per 15 ditambah 8 per 15 sama dengan 25 per 15 yaitu 5 per 3, benar. Pernyataan 2: tangen 90 derajat minus alfa sama dengan kotangen alfa yaitu 8 per 15, benar. Pernyataan 3: 15 per 17 minus 8 per 17 sama dengan 7 per 17, lebih besar dari 1 per 3 karena 21 lebih besar dari 17, benar. Pernyataan 4: 17 per 8 minus 15 per 8 sama dengan 2 per 8 yaitu 1 per 4, benar. Semua pilihan benar, jawaban E.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 14. Pakai tripel 8, 15, 17. Cek pernyataan 1: 17 tambah 8 per 15 sama dengan 5 per 3, benar. Cek pernyataan 4: 17 kurang 15 per 8 sama dengan 1 per 4, benar. Dalam format opsi SNBT, begitu pernyataan 1 dan 4 sama-sama benar, otomatis jawabannya E yaitu semua pilihan benar.',
    },
  },

  // ===================== SOAL 15 (PERBANDINGAN P vs Q) =====================
  {
    id: 'q-15',
    number: 15,
    type: 'comparison_pq',
    typeLabel: 'Perbandingan P dan Q',
    domain: 'Geometri & Koordinat',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Segi empat $EFGH$ merupakan persegi panjang dengan $EF = 6$ cm dan $FG = 8$ cm. Persegi panjang $EFGH$ memiliki keliling $K_1$. Titik $A$ terletak pada sisi $\\overline{FG}$ ($A \\neq F$) sehingga keliling daerah segitiga $AEF$ adalah $K_2$.\n\nBerdasarkan informasi yang diberikan, manakah hubungan antara kuantitas $P$ dan $Q$ berikut yang benar?',
    pqTable: {
      pLatex: '\\dfrac{K_1}{K_2}',
      qLatex: '\\dfrac{8}{7}',
      pSpeech: 'P adalah K 1 dibagi K 2',
      qSpeech: 'Q adalah 8 per 7',
    },
    options: [
      { id: 'A', label: '$P > Q$', speechText: 'A. P lebih dari Q' },
      { id: 'B', label: '$P < Q$', speechText: 'B. P kurang dari Q' },
      { id: 'C', label: '$P = Q$', speechText: 'C. P sama dengan Q' },
      {
        id: 'D',
        label: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.',
        speechText: 'D. Informasi yang diberikan belum cukup menjawab pertanyaan ini',
      },
    ],
    correctAnswer: 'A',
    speechText:
      'Soal nomor 15. Perbandingan kuantitas P dan Q. Segi empat E F G H adalah persegi panjang dengan panjang E F 6 sentimeter dan F G 8 sentimeter, memiliki keliling K 1. Titik A terletak pada sisi F G tidak berimpit dengan F, sehingga keliling segitiga A E F adalah K 2. Bandingkan kuantitas P yaitu K 1 dibagi K 2, dengan kuantitas Q yaitu 8 per 7.',
    irt: { a: 1.55, b: 1.05, c: 0.25 },
    solution: {
      formal: {
        diketahui: 'Persegi panjang $EFGH$: $EF = 6$ cm, $FG = 8$ cm. Titik $A \\in \\overline{FG}$ dengan $FA = x$ ($0 < x \\le 8$).',
        ditanyakan: 'Hubungan antara $P = \\dfrac{K_1}{K_2}$ dan $Q = \\dfrac{8}{7}$.',
        konsep: 'Keliling bangun datar, teorema Pythagoras, dan analisis **nilai ekstrem** fungsi monoton untuk menentukan batas bawah rasio.',
        langkah: [
          'Hitung keliling persegi panjang: $K_1 = 2(EF + FG) = 2(6 + 8) = 28$ cm.',
          'Karena $\\angle AFE = 90^\\circ$, sisi miring $AE = \\sqrt{6^2 + x^2} = \\sqrt{36 + x^2}$.',
          'Maka keliling segitiga $AEF$: $K_2(x) = 6 + x + \\sqrt{36 + x^2}$.',
          'Karena $x$ dan $\\sqrt{36 + x^2}$ keduanya bertambah besar saat $x$ meningkat, maka $K_2$ mencapai nilai **maksimum** saat $x = 8$ (yakni titik $A$ berimpit dengan titik $G$).',
          'Nilai maksimum $K_2(8) = 6 + 8 + \\sqrt{36 + 64} = 14 + 10 = 24$ cm. Sementara batas bawah saat $x \\to 0^+$ adalah $12$ cm.',
          'Diperoleh interval $12 < K_2 \\le 24$. Karena $K_2$ berada di **penyebut**, nilai **minimum** dari $P = \\dfrac{28}{K_2}$ terjadi saat $K_2$ maksimum: $P_{\\min} = \\dfrac{28}{24} = \\dfrac{7}{6}$.',
          'Bandingkan $P_{\\min}$ dengan $Q$: $\\dfrac{7}{6} = \\dfrac{49}{42}$ sedangkan $Q = \\dfrac{8}{7} = \\dfrac{48}{42}$.',
          'Karena $P \\ge \\dfrac{7}{6} > \\dfrac{8}{7} = Q$, maka untuk **semua** posisi titik $A$ yang mungkin, berlaku pasti $P > Q$.',
        ],
        kesimpulan: 'Kuantitas $P$ selalu lebih besar dari kuantitas $Q$ (Pilihan **A**).',
        analisisOpsi: [
          'B ($P < Q$): Salah membalik arah pertidaksamaan atau salah menghitung $K_2$.',
          'C ($P = Q$): Tidak pernah tercapai karena minimum $P$ adalah $49/42 > 48/42$.',
          'D (Belum cukup): Jebakan paling populer! Banyak siswa mengira karena letak titik $A$ tidak tetap, maka hasilnya pasti tidak bisa ditentukan.',
        ],
      },
      kilat: {
        strategiUtama: 'Untuk membuat pecahan $\\frac{K_1}{K_2}$ **sekecil mungkin**, buatlah penyebut $K_2$ **sebesar mungkin** dengan menggeser titik $A$ tepat ke ujung $G$!',
        langkahCepat: [
          '$K_1 = 2(6+8) = 28$.',
          'Geser $A$ mentok ke $G$: segitiga siku-siku tripel $(6, 8, 10) \\implies K_{2,\\max} = 24$.',
          '$P_{\\min} = 28/24 = 7/6$. Kali silang lawan $Q = 8/7$: $7\\times 7 = 49 > 6\\times 8 = 48$ → bahkan saat paling kecil saja $P$ tetap menang (**A**)!',
        ],
        jebakan: 'Jangan pernah langsung pilih D hanya karena ada kata "titik $A$ terletak pada sisi" tanpa menguji kondisi ekstremnya!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 15. Keliling persegi panjang K 1 adalah 2 kali 6 tambah 8 yaitu 28. Misalkan panjang F A sama dengan x di antara 0 sampai 8. Keliling segitiga K 2 akan mencapai nilai maksimum saat A tepat berada di titik G, yaitu segitiga siku-siku 6, 8, 10 dengan keliling 24. Karena K 2 ada di penyebut, nilai minimum P adalah 28 dibagi 24 sama dengan 7 per 6. Bandingkan 7 per 6 dengan 8 per 7 melalui kali silang: 49 lebih besar dari 48. Artinya nilai terkecil P pun masih lebih besar dari Q. Jadi pasti P lebih dari Q. Jawaban A.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 15. Supaya P sekecil mungkin, bikin K 2 sebesar mungkin dengan menggeser A mentok ke titik G. Dapat segitiga 6, 8, 10 dengan keliling 24. K 1 adalah 28, jadi P minimal adalah 28 per 24 yaitu 7 per 6. Kali silang lawan 8 per 7 menghasilkan 49 lawan 48. P selalu menang! Jawaban A.',
    },
  },

  // ===================== SOAL 16 (PERBANDINGAN P vs Q) =====================
  {
    id: 'q-16',
    number: 16,
    type: 'comparison_pq',
    typeLabel: 'Perbandingan P dan Q',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Sangat Tinggi (HOTS)',
    prompt:
      'Untuk setiap bilangan bulat $k, m, n, x, y,$ dan $z$ didefinisikan operator khusus:\n$$\\begin{bmatrix} k & m \\\\ z & n \\\\ y & x \\end{bmatrix}^{\\star} = (k - z + y) \\times (m + n - x)$$\nDiketahui $e$ merupakan suatu **bilangan genap positif**. Berdasarkan informasi yang diberikan, manakah hubungan kuantitas $P$ dan $Q$ berikut yang benar?',
    pqTable: {
      pLatex: '\\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\\\ e & e \\end{bmatrix}^{\\star}',
      qLatex: '9',
      pSpeech: 'P adalah operator khusus dengan baris pertama 4 dan 1, baris kedua 2 dan 3, baris ketiga e dan e',
      qSpeech: 'Q adalah 9',
    },
    options: [
      { id: 'A', label: '$P > Q$', speechText: 'A. P lebih dari Q' },
      { id: 'B', label: '$P < Q$', speechText: 'B. P kurang dari Q' },
      { id: 'C', label: '$P = Q$', speechText: 'C. P sama dengan Q' },
      {
        id: 'D',
        label: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.',
        speechText: 'D. Informasi yang diberikan belum cukup menjawab pertanyaan ini',
      },
    ],
    correctAnswer: 'B',
    speechText:
      'Soal nomor 16. Perbandingan kuantitas P dan Q. Didefinisikan operator matriks 3 kali 2 dengan elemen baris pertama k dan m, baris kedua z dan n, baris ketiga y dan x, hasilnya adalah k minus z ditambah y, dikalikan dengan m ditambah n minus x. Diketahui e adalah bilangan genap positif. Bandingkan P dengan elemen 4, 1, lalu 2, 3, lalu e, e, terhadap Q yaitu 9.',
    irt: { a: 1.65, b: 1.35, c: 0.25 },
    solution: {
      formal: {
        diketahui: 'Operator $(k - z + y)(m + n - x)$ dengan $(k,m,z,n,y,x) = (4,1,2,3,e,e)$ dan $e \\in \\{2, 4, 6, 8, \\dots\\}$.',
        ditanyakan: 'Hubungan antara $P$ dan $Q = 9$.',
        konsep: 'Substitusi operator kustom, melengkapkan kuadrat sempurna untuk mencari nilai maksimum parabola, serta sifat bilangan genap positif.',
        langkah: [
          'Substitusikan elemen ke rumus: $P = (4 - 2 + e)(1 + 3 - e) = (e + 2)(4 - e)$.',
          'Jabarkan: $P = -e^2 + 2e + 8$.',
          'Ubah ke bentuk kuadrat sempurna (puncak parabola): $P = 9 - (e^2 - 2e + 1) = 9 - (e - 1)^2$.',
          'Karena kuadrat selalu non-negatif, nilai puncak mutlak $P = 9$ hanya terjadi ketika $e - 1 = 0 \\iff e = 1$.',
          'Namun syarat soal menyatakan $e$ adalah **bilangan genap positif** ($e \\ge 2$ dan $e \\neq 1$).',
          'Untuk semua bilangan genap positif $e \\ge 2$, berlaku $(e - 1) \\ge 1 \\implies (e - 1)^2 \\ge 1 \\implies P \\le 9 - 1 = 8 < 9 = Q$.',
        ],
        kesimpulan: 'Untuk setiap bilangan genap positif $e$, nilai $P$ selalu kurang dari $Q$ (Pilihan **B**).',
        analisisOpsi: [
          'A ($P > Q$): Mustahil karena nilai maksimum parabola di seluruh bilangan real saja hanya $9$.',
          'C ($P = Q$): Hanya terjadi bila $e = 1$, melanggar syarat "$e$ bilangan genap positif"!',
          'D (Belum cukup): Jebakan klasik jika tidak memeriksa bentuk puncak parabola dan langsung mengira nilai $P$ bisa lebih besar atau lebih kecil dari $9$.',
        ],
      },
      kilat: {
        strategiUtama: 'Cari jumlah dua faktornya! Jumlah $(e+2)$ dan $(4-e)$ adalah konstan yaitu $6$, maka hasil kali terbesarnya selalu $\\frac{6}{2} \\times \\frac{6}{2} = 9$!',
        langkahCepat: [
          '$P = (e + 2)(4 - e)$. Cek jumlah dua faktor: $(e+2) + (4-e) = 6$.',
          'Berdasarkan AM-GM, hasil kali mencapai **puncak $3 \\times 3 = 9$** hanya jika kedua faktor sama ($e+2 = 4-e \\implies e = 1$).',
          'Karena $e$ **genap positif**, $e = 1$ dilarang! Maka $P$ pasti selalu **$< 9 = Q$** (**B**).',
        ],
        jebakan: 'Cukup uji $e = 2 \\implies P = 8$, $e = 4 \\implies P = 0$, $e = 6 \\implies P = -16$, semua kurang dari $9$! Hati-hati jangan melewatkan fakta bahwa $e=1$ (ganjil) tidak valid.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 16. Substitusikan elemen ke definisi operator menjadi e ditambah 2 dikali 4 minus e, yang sama dengan minus e kuadrat ditambah 2 e ditambah 8. Lengkapi kuadrat menjadi 9 dikurangi kuadrat dari e minus 1. Puncak nilai 9 hanya tercapai jika e sama dengan 1. Padahal e adalah bilangan genap positif sehingga e minimal 2. Jadi kuadrat dari e minus 1 selalu minimal 1, sehingga P selalu kurang dari atau sama dengan 8, pasti lebih kecil dari Q yang bernilai 9. Jawaban B.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 16. P adalah e ditambah 2 dikali 4 minus e. Perhatikan jumlah dua faktornya selalu konstan yaitu 6. Maka hasil kali maksimal hanya mungkin 3 kali 3 sama dengan 9 saat e sama dengan 1. Karena e wajib genap positif, e tidak boleh 1, sehingga nilai P selalu kurang dari 9. Langsung pilih B.',
    },
  },

  // ===================== SOAL 17 (PERBANDINGAN P vs Q) =====================
  {
    id: 'q-17',
    number: 17,
    type: 'comparison_pq',
    typeLabel: 'Perbandingan P dan Q',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Sistem persamaan linear dalam variabel $u, v,$ dan $w$:\n$$\\begin{cases} u - 3v + 2w = 7 \\\\ 2u + v - w = 6 \\\\ u + 5v - 3w = 0 \\end{cases}$$\nmempunyai solusi $u = a$, $v = b$, dan $w = c$. Berdasarkan informasi yang diberikan, manakah hubungan kuantitas $P$ dan $Q$ berikut yang benar?',
    pqTable: {
      pLatex: '3a - 2b + c',
      qLatex: '13',
      pSpeech: 'P adalah 3 a minus 2 b ditambah c',
      qSpeech: 'Q adalah 13',
    },
    options: [
      { id: 'A', label: '$P > Q$', speechText: 'A. P lebih dari Q' },
      { id: 'B', label: '$P < Q$', speechText: 'B. P kurang dari Q' },
      { id: 'C', label: '$P = Q$', speechText: 'C. P sama dengan Q' },
      {
        id: 'D',
        label: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.',
        speechText: 'D. Informasi yang diberikan belum cukup menjawab pertanyaan ini',
      },
    ],
    correctAnswer: 'C',
    speechText:
      'Soal nomor 17. Perbandingan kuantitas P dan Q. Diberikan sistem persamaan linear tiga variabel: persamaan satu u minus 3 v ditambah 2 w sama dengan 7. Persamaan dua: 2 u ditambah v minus w sama dengan 6. Persamaan tiga: u ditambah 5 v minus 3 w sama dengan nol. Dengan solusi u sama dengan a, v sama dengan b, w sama dengan c, bandingkan P yaitu 3 a minus 2 b ditambah c dengan Q yaitu 13.',
    irt: { a: 1.35, b: 0.4, c: 0.25 },
    solution: {
      formal: {
        diketahui: 'Pers. (1): $u - 3v + 2w = 7$; Pers. (2): $2u + v - w = 6$; Pers. (3): $u + 5v - 3w = 0$.',
        ditanyakan: 'Hubungan antara $P = 3a - 2b + c$ dan $Q = 13$.',
        konsep: 'Eliminasi Gauss/SPLTV dan sifat konsistensi solusi (kombinasi linear persamaan).',
        langkah: [
          'Eliminasi $u$ dari (2) dan (1): $(2) - 2\\times(1) \\implies 7v - 5w = -8$ ... (4).',
          'Eliminasi $u$ dari (3) dan (1): $(3) - (1) \\implies 8v - 5w = -7$ ... (5).',
          'Kurangkan (5) dengan (4): $(8v - 5w) - (7v - 5w) = -7 - (-8) \\implies v = 1$.',
          'Substitusi $v = 1$ ke (4): $7(1) - 5w = -8 \\implies 5w = 15 \\implies w = 3$.',
          'Substitusi ke (1): $u - 3(1) + 2(3) = 7 \\implies u + 3 = 7 \\implies u = 4$.',
          'Maka solusi uniknya adalah $(a, b, c) = (4, 1, 3)$.',
          'Hitung $P = 3(4) - 2(1) + 3 = 12 - 2 + 3 = 13$. Karena $Q = 13$, maka $P = Q$.',
        ],
        kesimpulan: 'Kuantitas $P$ sama dengan kuantitas $Q$ (Pilihan **C**).',
      },
      kilat: {
        strategiUtama: 'Selalu cek **penjumlahan atau pengurangan langsung** dua persamaan sebelum melakukan eliminasi penuh!',
        langkahCepat: [
          'Jumlahkan saja Persamaan (1) + Persamaan (2):',
          '$(u + 2u) + (-3v + v) + (2w - w) = 7 + 6$',
          '$3u - 2v + w = 13$!',
          'Karena ekspresi tersebut **identik persis** dengan $P = 3a - 2b + c$, langsung didapat $P = 13 = Q$ (**C**) dalam 5 detik!',
        ],
        jebakan: 'Peserta yang langsung mencari $a, b, c$ satu per satu akan membuang 1–2 menit berharga. Biasakan memeriksa kombinasi koefisien terlebih dahulu.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 17. Melalui eliminasi variabel u diperoleh 7 v minus 5 w sama dengan minus 8, dan 8 v minus 5 w sama dengan minus 7. Selisihnya langsung memberi v sama dengan 1. Substitusi balik menghasilkan w sama dengan 3 dan u sama dengan 4. Maka P sama dengan 3 kali 4 minus 2 kali 1 ditambah 3 sama dengan 13. Karena Q juga 13, maka P sama dengan Q. Jawaban C.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 17. Tidak perlu mencari a, b, dan c satu per satu! Cukup jumlahkan persamaan 1 dan persamaan 2: u tambah 2 u adalah 3 u, minus 3 v tambah v adalah minus 2 v, 2 w minus w adalah w, dan 7 tambah 6 adalah 13. Langsung sama persis dengan P! Jadi P sama dengan Q. Jawaban C.',
    },
  },

  // ===================== SOAL 18 (ISIAN SINGKAT) =====================
  {
    id: 'q-18',
    number: 18,
    type: 'short_answer',
    typeLabel: 'Isian Singkat',
    domain: 'Statistika & Data',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Tujuh bilangan bulat positif yaitu $3, 5, 8, 9, 12, 15, x$ memiliki rata-rata $R = 8\\dfrac{4}{7}$ dan median $M$. Selanjutnya ditambahkan satu bilangan bulat positif $y$ sehingga rata-rata kedelapan bilangan tersebut turun menjadi **bilangan bulat terbesar yang kurang dari $R$**, dan median delapan bilangan ternyata tetap bernilai $M$. Jika $$M + R + y = \\frac{N}{7}$$ maka nilai $N$ sama dengan ... *(isi dengan bilangan cacah)*',
    shortAnswerHint: 'Masukkan angka bulat positif / bilangan cacah (tanpa spasi atau tanda titik).',
    correctAnswer: '144',
    speechText:
      'Soal nomor 18. Isian singkat. Tujuh bilangan bulat positif yaitu 3, 5, 8, 9, 12, 15, dan x memiliki rata-rata R sama dengan 8 empat per tujuh dan median M. Selanjutnya ditambahkan satu bilangan bulat positif y sehingga rata-rata kedelapan bilangan tersebut turun menjadi bilangan bulat terbesar yang kurang dari R, dan median delapan bilangan tetap bernilai M. Jika M ditambah R ditambah y sama dengan N per 7, berapakah nilai N? Isi dengan bilangan cacah.',
    irt: { a: 1.5, b: 0.95, c: 0.0 },
    solution: {
      formal: {
        diketahui: '7 bilangan: $3, 5, 8, 9, 12, 15, x$ dengan $R = 8\\dfrac{4}{7} = \\dfrac{60}{7}$. Ditambah $y$ menjadi 8 data dengan rata-rata baru $= \\lfloor R \\rfloor$ dan median tetap $= M$.',
        ditanyakan: 'Nilai bilangan cacah $N$ pada $M + R + y = \\dfrac{N}{7}$.',
        konsep: 'Hubungan jumlah data dengan rata-rata ($\\sum x_i = n \\cdot \\bar{x}$), fungsi lantai (bilangan bulat terbesar $\\le R$), dan definisi median untuk $n$ ganjil maupun genap.',
        langkah: [
          'Jumlah 6 data awal: $3 + 5 + 8 + 9 + 12 + 15 = 52$.',
          'Jumlah 7 data total: $7 \\times R = 7 \\times \\dfrac{60}{7} = 60$, sehingga $x = 60 - 52 = 8$.',
          'Urutkan ketujuh data: $3, 5, 8, 8, 9, 12, 15$. Median (data ke-4) adalah $M = 8$.',
          'Bilangan bulat terbesar yang kurang dari $R = 8\\dfrac{4}{7} \\approx 8{,}57$ adalah $8$.',
          'Agar rata-rata 8 data sama dengan $8$, jumlah 8 data haruslah $8 \\times 8 = 64$.',
          'Maka nilai $y = 64 - 60 = 4$.',
          'Cek konsistensi median 8 data ($3, 4, 5, 8, 8, 9, 12, 15$): median $= \\dfrac{x_4 + x_5}{2} = \\dfrac{8 + 8}{2} = 8 = M$ (valid!).',
          'Hitung $M + R + y = 8 + \\dfrac{60}{7} + 4 = 12 + \\dfrac{60}{7} = \\dfrac{84 + 60}{7} = \\dfrac{144}{7}$, sehingga $N = 144$.',
        ],
        kesimpulan: 'Nilai $N$ adalah **$144$**.',
      },
      kilat: {
        strategiUtama: 'Gunakan sifat selisih jumlah langsung tanpa pecahan desimal!',
        langkahCepat: [
          '$\\sum_7 = 60$, dikurangi jumlah 6 data ($52$) → $x = 8$, maka langsung terlihat $M = 8$.',
          'Rata-rata baru $= 8 \\implies \\sum_8 = 64 \\implies y = 64 - 60 = 4$.',
          'Karena ditanya $N = 7(M + R + y)$, kalikan saja $7$: $N = 7M + 7R + 7y = 7(8) + 60 + 7(4) = 56 + 60 + 28 = 144$!',
        ],
        jebakan: 'Jangan bingung dengan pecahan $7R$: karena $7R$ memang jumlah ketujuh data ($60$), kamu tidak perlu membagi dengan $7$ lalu mengalikannya lagi!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 18. Jumlah enam data awal adalah 52. Karena rata-rata tujuh data adalah 60 per 7, jumlah ketujuh data adalah 60, sehingga x sama dengan 8. Data terurut menjadi 3, 5, 8, 8, 9, 12, 15 dengan median M sama dengan 8. Bilangan bulat terbesar yang kurang dari 8 empat per tujuh adalah 8. Jumlah delapan data menjadi 8 kali 8 yaitu 64, sehingga y sama dengan 64 minus 60 yaitu 4. Median delapan data tetap 8. Akhirnya M ditambah R ditambah y sama dengan 12 ditambah 60 per 7 yaitu 144 per 7. Jadi nilai N sama dengan 144.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 18. Jumlah 7 data sudah jelas 60, kurangi 52 dapat x sama dengan 8, median M juga 8. Rata-rata baru turun ke 8 sehingga jumlah baru 64, maka y sama dengan 4. Langsung kalikan persamaan dengan 7: N sama dengan 7 M ditambah 7 R ditambah 7 y, yaitu 56 ditambah 60 ditambah 28, hasilnya 144.',
    },
  },

  // ===================== SOAL 19 (KECUKUPAN DATA) =====================
  {
    id: 'q-19',
    number: 19,
    type: 'data_sufficiency',
    typeLabel: 'Kecukupan Data',
    domain: 'Barisan & Deret',
    difficultyLabel: 'Tinggi (HOTS)',
    prompt:
      'Barisan aritmetika $u_1, u_2, u_3, \\dots$ memiliki beda $-4$.\n\nApakah $u_1 + u_2 + u_3 + \\dots + u_{151} > 302$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
    statements: [
      { index: '(1)', content: '$u_{35} < 166$', speech: 'Pernyataan 1: u 35 kurang dari 166' },
      { index: '(2)', content: '$u_{35} > 162$', speech: 'Pernyataan 2: u 35 lebih dari 162' },
    ],
    options: [
      {
        id: 'A',
        label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
        speechText: 'A. Pernyataan 1 saja cukup, tetapi pernyataan 2 saja tidak cukup',
      },
      {
        id: 'B',
        label: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
        speechText: 'B. Pernyataan 2 saja cukup, tetapi pernyataan 1 saja tidak cukup',
      },
      {
        id: 'C',
        label: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.',
        speechText: 'C. Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup',
      },
      {
        id: 'D',
        label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
        speechText: 'D. Pernyataan 1 saja cukup dan pernyataan 2 saja cukup',
      },
      {
        id: 'E',
        label: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
        speechText: 'E. Pernyataan 1 dan 2 tidak cukup',
      },
    ],
    correctAnswer: 'A',
    speechText:
      'Soal nomor 19. Kecukupan data. Barisan aritmetika u 1, u 2, u 3, dan seterusnya memiliki beda minus 4. Pertanyaannya: apakah jumlah u 1 sampai u 151 lebih besar dari 302? Pernyataan satu: u 35 kurang dari 166. Pernyataan dua: u 35 lebih dari 162.',
    irt: { a: 1.6, b: 1.25, c: 0.2 },
    solution: {
      formal: {
        diketahui: 'Barisan aritmetika dengan beda $b = -4$ dan banyak suku $n = 151$ (ganjil).',
        ditanyakan: 'Apakah $S_{151} > 302$?',
        konsep: 'Sifat suku tengah deret aritmetika untuk $n$ ganjil: $S_n = n \\times u_{(n+1)/2}$, serta rumus selisih suku $u_p - u_q = (p - q)b$.',
        langkah: [
          'Karena $n = 151$, indeks suku tengahnya adalah $\\dfrac{151 + 1}{2} = 76$, sehingga $S_{151} = 151 \\times u_{76}$.',
          'Sederhanakan pertanyaan: $151 \\times u_{76} > 302 \\iff u_{76} > 2$.',
          'Nyatakan $u_{76}$ dalam $u_{35}$: $u_{76} = u_{35} + (76 - 35)(-4) = u_{35} + 41(-4) = u_{35} - 164$.',
          'Substitusikan ke pertanyaan: $u_{35} - 164 > 2 \\iff u_{35} > 166$.',
          '**Evaluasi (1):** $u_{35} < 166$. Artinya $u_{35}$ **tidak mungkin** lebih dari $166$, sehingga jawaban atas pertanyaan adalah **TIDAK (PASTI)**. Maka pernyataan (1) **CUKUP**.',
          '**Evaluasi (2):** $u_{35} > 162$. Uji dua contoh: jika $u_{35} = 165$ → $u_{76} = 1$ → $S_{151} = 151$ (jawab: TIDAK). Jika $u_{35} = 170$ → $u_{76} = 6$ → $S_{151} = 906$ (jawab: YA). Karena menghasilkan dua jawaban berbeda, pernyataan (2) **TIDAK CUKUP**.',
        ],
        kesimpulan: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup (Pilihan **A**).',
      },
      kilat: {
        strategiUtama: 'Jangan pakai rumus $S_n = \\frac{n}{2}(2a + (n-1)b)$! Lihat angka $302 = 2 \\times 151$, langsung tahu pertanyaan cuma menanyakan apakah **suku tengah $u_{76} > 2$**!',
        langkahCepat: [
          'Pertanyaan: $u_{76} > 2$?',
          'Mundur dari $u_{76}$ ke $u_{35}$ sejauh $41$ langkah dengan $b = -4$ → nilainya **naik** $41 \\times 4 = 164$.',
          'Maka $u_{76} > 2 \\iff u_{35} > 166$.',
          'Pernyataan (1) $u_{35} < 166$ langsung memastikan jawabannya **TIDAK** (cukup!). Pernyataan (2) $u_{35} > 162$ melintasi ambang $166$ (tidak cukup!). Pilih **A**.',
        ],
        jebakan: 'Ingat prinsip emas Kecukupan Data: **menjawab "TIDAK secara pasti" itu statusnya CUKUP!** Banyak peserta gugur karena mengira pernyataan (1) tidak cukup gara-gara tandanya berlawanan arah.',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 19. Karena ada 151 suku, suku tengahnya adalah u 76. Jadi jumlah deret sama dengan 151 dikali u 76. Pertanyaan berubah menjadi apakah u 76 lebih dari 2. Karena beda minus 4, u 76 sama dengan u 35 ditambah 41 kali minus 4 yaitu u 35 minus 164. Maka pertanyaannya setara dengan apakah u 35 lebih dari 166. Pernyataan 1 menyatakan u 35 kurang dari 166, sehingga jawaban pasti TIDAK, artinya pernyataan 1 cukup. Pernyataan 2 yaitu u 35 lebih dari 162 bisa memberi nilai 165 yang menjawab tidak, atau 170 yang menjawab ya, sehingga tidak cukup. Jawaban A.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 19. Trik suku tengah: 302 dibagi 151 adalah 2, jadi soal cuma tanya apakah u 76 lebih dari 2. Mundur 41 langkah dengan beda minus 4 berarti batasnya naik 164 menjadi 166. Pernyataan 1 di bawah 166 menjamin jawaban TIDAK secara pasti, jadi cukup! Pernyataan 2 di atas 162 masih melintasi 166, jadi tidak cukup. Jawaban A.',
    },
  },

  // ===================== SOAL 20 (KECUKUPAN DATA) =====================
  {
    id: 'q-20',
    number: 20,
    type: 'data_sufficiency',
    typeLabel: 'Kecukupan Data',
    domain: 'Aljabar & Fungsi',
    difficultyLabel: 'Sangat Tinggi (HOTS)',
    prompt:
      'Fungsi $g$ dan $h$ dengan variabel real didefinisikan sebagai berikut:\n$$g(x) = (x - 2)^2 + a \\quad \\text{dan} \\quad h(x) = 4x + b$$\nUntuk **bilangan bulat** $a$ dan $b$ tertentu, apakah terdapat bilangan real $c$ sehingga $g(c) = h(c)$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
    statements: [
      { index: '(1)', content: '$a \\le 6$ dan $b \\ge -6$', speech: 'Pernyataan 1: a kurang dari atau sama dengan 6 dan b lebih dari atau sama dengan minus 6' },
      { index: '(2)', content: '$a > 4$ dan $b < -8$', speech: 'Pernyataan 2: a lebih dari 4 dan b kurang dari minus 8' },
    ],
    options: [
      {
        id: 'A',
        label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
        speechText: 'A. Pernyataan 1 saja cukup, tetapi pernyataan 2 saja tidak cukup',
      },
      {
        id: 'B',
        label: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
        speechText: 'B. Pernyataan 2 saja cukup, tetapi pernyataan 1 saja tidak cukup',
      },
      {
        id: 'C',
        label: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.',
        speechText: 'C. Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup',
      },
      {
        id: 'D',
        label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
        speechText: 'D. Pernyataan 1 saja cukup dan pernyataan 2 saja cukup',
      },
      {
        id: 'E',
        label: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
        speechText: 'E. Pernyataan 1 dan 2 tidak cukup',
      },
    ],
    correctAnswer: 'D',
    speechText:
      'Soal nomor 20. Kecukupan data. Fungsi g dari x sama dengan kuadrat dari x minus 2 ditambah a, dan h dari x sama dengan 4 x ditambah b. Untuk bilangan bulat a dan b tertentu, apakah terdapat bilangan real c sehingga g dari c sama dengan h dari c? Pernyataan satu: a kurang dari atau sama dengan 6 dan b lebih dari atau sama dengan minus 6. Pernyataan dua: a lebih dari 4 dan b kurang dari minus 8.',
    irt: { a: 1.7, b: 1.5, c: 0.2 },
    solution: {
      formal: {
        diketahui: '$g(x) = (x - 2)^2 + a$, $h(x) = 4x + b$, dengan $a, b \\in \\mathbb{Z}$ (bilangan bulat).',
        ditanyakan: 'Apakah persamaan $g(c) = h(c)$ memiliki minimal satu solusi real $c$?',
        konsep: 'Syarat persamaan kuadrat memiliki akar real adalah diskriminan $D = B^2 - 4AC \\ge 0$, dan sifat bilangan bulat ($a > 4 \\implies a \\ge 5$).',
        langkah: [
          'Susun persamaan: $(x - 2)^2 + a = 4x + b \\iff x^2 - 4x + 4 + a - 4x - b = 0 \\iff x^2 - 8x + (4 + a - b) = 0$.',
          'Hitung diskriminan: $D = (-8)^2 - 4(1)(4 + a - b) = 64 - 16 - 4(a - b) = 48 - 4(a - b)$.',
          'Syarat terdapat bilangan real $c$: $D \\ge 0 \\iff 48 - 4(a - b) \\ge 0 \\iff a - b \\le 12$.',
          '**Evaluasi (1):** $a \\le 6$ dan $b \\ge -6 \\implies -b \\le 6$. Jumlahkan kedua pertidaksamaan searah: $a - b \\le 6 + 6 = 12$. Maka $D \\ge 0$ selalu berlaku → jawaban pasti **YA** (**CUKUP**).',
          '**Evaluasi (2):** Karena $a, b$ **bilangan bulat**, maka $a > 4 \\implies a \\ge 5$ dan $b < -8 \\implies b \\le -9 \\implies -b \\ge 9$. Jumlahkan: $a - b \\ge 5 + 9 = 14 > 12$. Maka $D \\le 48 - 56 = -8 < 0$ selalu berlaku → jawaban pasti **TIDAK** (**CUKUP**).',
        ],
        kesimpulan: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup (Pilihan **D**).',
      },
      kilat: {
        strategiUtama: 'Gunakan trik batas selisih $a - b \\le 12$ dan **perhatikan tajam kata "bilangan bulat"** pada pernyataan (2)!',
        langkahCepat: [
          'Ringkas $g(x) - h(x) = x^2 - 8x + 4 + (a - b) = (x - 4)^2 + (a - b - 12)$.',
          'Agar menyentuh sumbu-$x$, wajib nilai minimum $a - b - 12 \\le 0 \\iff a - b \\le 12$.',
          'Cek (1): nilai **maks** $(a - b) = 6 - (-6) = 12 \\le 12$ → selalu **YA** (CUKUP).',
          'Cek (2): nilai **min** $(a - b) = 5 - (-9) = 14 > 12$ (karena bulat!) → selalu **TIDAK** (CUKUP).',
          'Keduanya cukup sendiri-sendiri → **D**!',
        ],
        jebakan: 'Jebakan super tajam: jika peserta lupa bahwa $a$ dan $b$ **bilangan bulat**, di pernyataan (2) mereka mengira $a - b > 4 - (-8) = 12$ masih bisa $12{,}5$? Eh, bahkan jika real pun $a - b > 12$ tetap menjamin $D < 0$! Semakin mantap, tetapi membuktikan batas $14$ untuk bilangan bulat makin meyakinkan!',
      },
      formalSpeech:
        'Pembahasan formal soal nomor 20. Samakan g dan h sehingga menjadi x kuadrat minus 8 x ditambah 4 ditambah a minus b sama dengan nol. Syarat ada bilangan real c adalah diskriminan lebih dari atau sama dengan nol, yaitu 48 minus 4 kali a minus b lebih dari atau sama dengan nol, yang disederhanakan menjadi a minus b kurang dari atau sama dengan 12. Pernyataan 1 memberi a kurang dari atau sama dengan 6 dan minus b kurang dari atau sama dengan 6, sehingga a minus b kurang dari atau sama dengan 12, menjamin jawaban YA, cukup. Pernyataan 2 karena bilangan bulat memberi a minimal 5 dan b maksimal minus 9, sehingga a minus b minimal 14 yang lebih dari 12, menjamin jawaban TIDAK, juga cukup. Maka jawaban D.',
      kilatSpeech:
        'Pembahasan kilat soal nomor 20. Ubah g dikurangi h menjadi kuadrat dari x minus 4 ditambah a minus b minus 12. Supaya ada solusi real, a minus b harus kurang dari atau sama dengan 12. Pada pernyataan 1, batas maksimal a minus b tepat 12, pasti YA. Pada pernyataan 2, batas minimal a minus b adalah 5 dikurangi minus 9 yaitu 14, pasti TIDAK. Kedua pernyataan cukup secara mandiri, jadi jawabannya D.',
    },
  },
];

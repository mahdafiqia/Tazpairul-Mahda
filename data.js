// Basis pengetahuan: gejala, aturan (IF ... THEN ...), dan diagnosis akhir.
const GEJALA = {
  "Daya & baterai":[
    ["G01","Baterai cepat habis"],["G02","Ponsel cepat panas"],["G08","Tidak bisa mengisi daya"],
    ["G22","Pengisian daya sangat lambat"],["G16","Baterai menggembung"],["G20","Port charger longgar atau kotor"]],
  "Layar & sentuhan":[
    ["G03","Layar sentuh tidak responsif"],["G04","Layar retak atau muncul garis"]],
  "Kinerja & sistem":[
    ["G05","Ponsel lambat atau patah-patah"],["G06","Memori penyimpanan hampir penuh"],["G07","Aplikasi sering berhenti sendiri"],
    ["G09","Ponsel restart sendiri"],["G14","Macet di logo saat dinyalakan"],["G15","Ponsel mati total"],
    ["G19","Banyak iklan atau pop-up muncul sendiri"],["G21","Pembaruan sistem gagal atau sudah lama tidak diperbarui"]],
  "Jaringan, suara & kamera":[
    ["G10","Tidak ada sinyal seluler"],["G11","Wi-Fi sering terputus"],["G12","Suara speaker pecah atau mati"],
    ["G13","Mikrofon tidak berfungsi"],["G17","Kamera blur atau gagal dibuka"],["G18","Pernah terkena air"]]
};

const FAKTA_ANTARA = {
  I1:"Penyimpanan penuh", I2:"Perangkat lunak bermasalah", I3:"Konsumsi daya berlebih",
  I4:"Suhu kerja berlebih", I5:"Jalur pengisian bermasalah", I6:"Indikasi aplikasi berbahaya"
};

const DIAGNOSIS = {
  D01:{n:"Memori penyimpanan penuh",s:"sedang",d:"Ruang penyimpanan yang hampir habis membuat sistem sulit bekerja.",t:["Hapus foto, video, dan berkas besar atau pindahkan ke cloud.","Hapus aplikasi yang jarang dipakai.","Bersihkan cache aplikasi dari pengaturan."]},
  D02:{n:"Sistem operasi usang atau bermasalah",s:"sedang",d:"Bug pada sistem atau aplikasi yang tidak diperbarui memicu aplikasi berhenti dan lag.",t:["Perbarui sistem operasi dan semua aplikasi.","Mulai ulang ponsel.","Jika berlanjut, cadangkan data lalu reset pabrik."]},
  D03:{n:"Baterai rusak dan menggembung",s:"tinggi",d:"Baterai menggembung berisiko terbakar atau meledak.",t:["Segera hentikan pemakaian dan jangan mengisi daya.","Jauhkan dari panas dan benda mudah terbakar.","Ganti baterai di pusat servis resmi."]},
  D04:{n:"Baterai aus",s:"sedang",d:"Kapasitas baterai menurun sehingga cepat habis dan lambat terisi.",t:["Periksa kesehatan baterai di menu pengaturan.","Gunakan charger bawaan atau yang bersertifikat.","Ganti baterai bila kapasitas di bawah sekitar 80%."]},
  D05:{n:"Overheating (panas berlebih)",s:"tinggi",d:"Ponsel panas dan restart sendiri sebagai proteksi suhu.",t:["Hentikan pemakaian dan lepas casing.","Tutup aplikasi berat dan jauhkan dari sinar matahari.","Jika sering terjadi, periksakan ke servis."]},
  D06:{n:"Port charger kotor atau rusak",s:"sedang",d:"Kotoran atau konektor longgar menghambat arus pengisian.",t:["Matikan ponsel, bersihkan port dengan tusuk gigi kayu atau sikat halus.","Coba kabel dan adaptor lain.","Bila masih gagal, ganti port charger di servis."]},
  D07:{n:"Kerusakan fisik layar atau touchscreen",s:"tinggi",d:"Layar retak atau bergaris disertai sentuhan tidak berfungsi menandakan kerusakan perangkat keras.",t:["Pasang pelindung sementara agar pecahan tidak melukai.","Cadangkan data bila masih bisa.","Ganti layar di pusat servis."]},
  D08:{n:"Touchscreen error karena perangkat lunak",s:"rendah",d:"Sentuhan tidak responsif tanpa kerusakan fisik, bersama gangguan sistem.",t:["Bersihkan layar dan lepas pelindung layar.","Mulai ulang atau masuk safe mode.","Perbarui sistem, lalu reset pabrik bila perlu."]},
  D09:{n:"Malware atau adware",s:"tinggi",d:"Iklan muncul sendiri dan baterai boros menunjukkan aplikasi berbahaya.",t:["Hapus aplikasi yang tidak dikenal, terutama dari luar toko resmi.","Jalankan pemindaian keamanan.","Ganti kata sandi akun penting; reset pabrik bila perlu."]},
  D10:{n:"Bootloop akibat sistem korup",s:"tinggi",d:"Gagal pembaruan dapat merusak sistem sehingga macet di logo.",t:["Coba masuk recovery mode dan pilih wipe cache.","Flash ulang firmware resmi.","Bawa ke servis bila gagal."]},
  D11:{n:"Kerusakan akibat cairan",s:"tinggi",d:"Cairan merusak komponen di papan sirkuit dan dapat memicu korsleting.",t:["Matikan dan jangan dinyalakan atau diisi daya.","Lepas casing dan kartu SIM, keringkan di tempat sejuk.","Segera bawa ke servis untuk dibersihkan."]},
  D12:{n:"Gangguan sinyal atau kartu SIM",s:"sedang",d:"Sinyal hilang bisa karena SIM, pengaturan jaringan, atau modul antena.",t:["Lepas dan pasang ulang kartu SIM, coba di ponsel lain.","Reset pengaturan jaringan.","Bila SIM normal, periksakan modul sinyal."]},
  D13:{n:"Masalah koneksi Wi-Fi",s:"rendah",d:"Koneksi Wi-Fi sering terputus.",t:["Lupakan lalu hubungkan ulang jaringan Wi-Fi.","Restart router dan ponsel.","Reset pengaturan jaringan."]},
  D14:{n:"Speaker bermasalah",s:"sedang",d:"Suara pecah atau mati.",t:["Bersihkan lubang speaker dari debu.","Periksa volume dan mode senyap.","Servis bila berlanjut."]},
  D15:{n:"Mikrofon bermasalah",s:"sedang",d:"Mikrofon tidak menangkap suara.",t:["Periksa izin mikrofon aplikasi dan bersihkan lubangnya.","Lepas casing yang menutupi mikrofon.","Servis bila berlanjut."]},
  D16:{n:"Gangguan kamera",s:"sedang",d:"Kamera gagal dibuka atau hasil blur.",t:["Bersihkan lensa dan hapus data aplikasi kamera.","Mulai ulang ponsel.","Servis bila modul kamera rusak."]}
};

// Format: [id, [premis...], kesimpulan]
const ATURAN = [
  ["R01",["G05","G06"],"I1"],["R02",["G05","G07"],"I2"],["R03",["G01","G02"],"I3"],
  ["R04",["G09","G02"],"I4"],["R05",["G08","G20"],"I5"],["R06",["G19","G01"],"I6"],
  ["R07",["I1"],"D01"],["R08",["I2","G21"],"D02"],["R09",["G16"],"D03"],
  ["R10",["I3","G22"],"D04"],["R11",["I4"],"D05"],["R12",["I5"],"D06"],
  ["R13",["G03","G04"],"D07"],["R14",["G03","I2"],"D08"],["R15",["I6"],"D09"],
  ["R16",["G14","G21"],"D10"],["R17",["G15","G18"],"D11"],["R18",["G10"],"D12"],
  ["R19",["G11"],"D13"],["R20",["G12"],"D14"],["R21",["G13"],"D15"],["R22",["G17"],"D16"]
];

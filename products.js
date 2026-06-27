const products = [
  {
    id: 1,
    name: "Gamis Anak Aisyah Syar'i (Set Hijab)",
    category: "anak",
    price: 135000,
    image: "assets/images/kid-outfit.png",
    sizes: ["S", "M", "L", "XL"],
    material: "Katun Madinah Premium (Set Hijab Khimar)",
    description: "Setelan gamis anak lengkap dengan kerudung khimar instan siap pakai. Terbuat dari katun Madinah pilihan yang sangat lembut, adem, menyerap keringat dengan baik, dan tidak menerawang. Desain potongan yang longgar memudahkan anak untuk bergerak aktif dan beribadah secara nyaman.",
    sizeChart: "S (1-2 thn, LD 30cm, Pj 65cm), M (3-4 thn, LD 33cm, Pj 75cm), L (5-6 thn, LD 36cm, Pj 85cm), XL (7-8 thn, LD 39cm, Pj 95cm)"
  },
  {
    id: 2,
    name: "Mukena Anak Rayon Flower (Free Pouch)",
    category: "anak",
    price: 120000,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
    sizes: ["S", "M", "L"],
    material: "Rayon Viscose Grade A",
    description: "Mukena anak bermotif bunga pastel yang manis dilengkapi dengan hiasan renda pom-pom rajut di sekeliling mukena. Bahannya jatuh, super dingin, dan sangat lembut di kulit anak untuk mendukung kekhusyukan belajar ibadah salat. Dilengkapi tas pouch kain serbaguna.",
    sizeChart: "S (2-3 thn, Pj Atasan 70cm, Pj Bawahan 70cm), M (4-5 thn, Pj Atasan 80cm, Pj Bawahan 80cm), L (6-7 thn, Pj Atasan 90cm, Pj Bawahan 90cm)"
  },
  {
    id: 3,
    name: "Setelan Tunik Anak Sabrina Kulot",
    category: "anak",
    price: 140000,
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80",
    sizes: ["M", "L", "XL"],
    material: "Linen Crinkle Premium",
    description: "Kombinasi setelan baju tunik panjang bermotif polos elegan dengan celana kulot longgar berpinggang karet penuh. Berbahan linen crinkle premium bertekstur khas kusut estetik yang tidak perlu disetrika, sejuk, tebal, dan sangat nyaman dipakai seharian penuh.",
    sizeChart: "M (3-4 thn, LD 34cm, Pj Celana 60cm), L (5-6 thn, LD 37cm, Pj Celana 70cm), XL (7-8 thn, LD 40cm, Pj Celana 80cm)"
  },
  {
    id: 4,
    name: "Tunik Crinkle Remaja Salma",
    category: "remaja",
    price: 165000,
    image: "assets/images/teen-outfit.png",
    sizes: ["S", "M", "L"],
    material: "Airflow Crinkle Breathable",
    description: "Tunik remaja berpotongan longgar yang trendi untuk gaya kasual syar'i sehari-hari. Dilengkapi kancing depan penuh (busui friendly), kerah kemeja, serta karet kerutan di pergelangan tangan (wudhu friendly). Bahan airflow crinkle bertekstur lembut, jatuh, dingin, dan tidak jiplak badan.",
    sizeChart: "S (LD 90cm, Pj Tunik 90cm), M (LD 96cm, Pj Tunik 92cm), L (LD 102cm, Pj Tunik 95cm)"
  },
  {
    id: 5,
    name: "Gamis Remaja Najwa Daily Floral",
    category: "remaja",
    price: 185000,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    sizes: ["S", "M", "L"],
    material: "Rayon Viscose Premium",
    description: "Gamis harian remaja bermotif bunga-bunga estetik dengan detail potongan ruffle bertingkat di bagian bawah rok. Bahannya sangat jatuh, dingin ketika dipakai di bawah terik matahari, dan memiliki saku samping kanan. Look modest hijabers ootd yang kekinian.",
    sizeChart: "S (LD 90cm, Pj Dress 132cm), M (LD 95cm, Pj Dress 135cm), L (LD 100cm, Pj Dress 138cm)"
  },
  {
    id: 6,
    name: "Hijab Instant Pashmina Inner Ninja",
    category: "remaja",
    price: 65000,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
    sizes: ["All Size"],
    material: "Ceruty Baby Doll & Spandex (Ciput)",
    description: "Solusi hijab anti ribet dan tetap menutup dada dengan syar'i untuk remaja putri. Pashmina ceruty premium bertekstur pasir lembut yang sudah dijahit menyatu dengan inner (ciput) ninja model ninja/leher tertutup dari bahan kaos katun spandex elastis yang tidak bikin pusing.",
    sizeChart: "All Size (Pashmina 175cm x 75cm, menutup dada dan punggung secara fleksibel)"
  },
  {
    id: 7,
    name: "Abaya Premium Madinah Jetblack Arab",
    category: "dewasa",
    price: 295000,
    image: "assets/images/adult-outfit.png",
    sizes: ["M", "L", "XL", "XXL"],
    material: "Original Jetblack Arab Premium",
    description: "Abaya hitam pekat premium polos berpotongan longgar (*loose cut*) lurus yang elegan dan anggun. Diperindah dengan detail aplikasi renda giper eksklusif dan kancing jepret di pergelangan tangan (wudhu friendly). Bahan tebal, tidak menerawang, tidak menjiplak lekuk tubuh, dan adem.",
    sizeChart: "M (LD 100cm, Pj Abaya 138cm), L (LD 105cm, Pj Abaya 140cm), XL (LD 110cm, Pj Abaya 142cm), XXL (LD 120cm, Pj Abaya 145cm)"
  },
  {
    id: 8,
    name: "Gamis Silk Luxury Humaira",
    category: "dewasa",
    price: 325000,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
    sizes: ["M", "L", "XL"],
    material: "Satin Silk Maxmara Luxury",
    description: "Gamis pesta muslimah premium dengan kesan sangat anggun dan berkilau mewah. Model tangan manset kancing wudhu friendly, kerah sanghai dengan kancing depan (busui friendly), serta dilengkapi tali pinggang serut lepas-pasang yang mempercantik penampilan formal Anda.",
    sizeChart: "M (LD 98cm, Pj Gamis 138cm), L (LD 104cm, Pj Gamis 140cm), XL (LD 110cm, Pj Gamis 142cm)"
  },
  {
    id: 9,
    name: "Mukena Silk Premium Vadiya Velvet",
    category: "dewasa",
    price: 310000,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    sizes: ["All Size Jumbo"],
    material: "Silk Velvet Premium & Renda Giper",
    description: "Mukena dewasa premium bermotif polos berkelas dengan detail aplikasi renda giper bermotif mewah melingkari atasan dan wajah. Bertekstur selembut sutra dengan kilau doff elegan, dingin dipakai, tidak licin, serta dilengkapi pouch premium dan sajadah muka gratis.",
    sizeChart: "Atasan depan 125cm, belakang 135cm. Rok panjang 118cm, lebar keliling 150cm (Muat hingga berat badan 90kg)"
  }
];

// Export to be used in browser environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}

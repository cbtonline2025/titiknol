/* ============================================================
   DATA KEDAI — ubah isi file ini saja untuk mengganti info.
   Jaga tanda kutip "..." dan koma di akhir baris.
   ============================================================ */
const DATA = {
  whatsapp: "6287732894397",            // format 62..., tanpa + / spasi / strip
  telepon: "+62 877-3289-4397",
  email: "",        // isi hanya jika alamat email sudah benar-benar aktif
  jam: "Setiap hari: 07.00 – 21.00 WIB",
  alamat: "Jl. Puring - Gombong, Kalibuntu, Mangli, Kec. Kuwarasan, Kabupaten Kebumen, Jawa Tengah 54366 (area perempatan Mangli / utara Masjid Addin).",
  peta: "-7.6606512,109.5090059",     // titik kedai di Google Maps
  petaUrl: "https://maps.google.com/maps?cid=3961888695353536400",

  instagram: "titiknolcoffee.kuwarasan",
  instagramPusat: "titiknolcoffee.id",

  menu: [
    {
      nama: "Es Kopi Susu Titik Nol (Kopi Latte)",
      harga: 7000,
      label: "Best Seller",
      deskripsi: "Perpaduan espresso mantap dan susu creamy yang dingin menyegarkan.",
      gambar: "img/kopi-susu.jpg",
    },
    {
      nama: "Kopi Gula Aren",
      harga: 12000,
      label: "Favorit",
      deskripsi: "Manis legit gula aren asli berpadu sempurna dengan kopi susu dingin.",
      gambar: "img/gula-aren.jpg",
    },
  ],

  // Isi HANYA dengan ulasan asli pelanggan (seizin mereka). Bagian ini tersembunyi selama kosong.
  // Contoh format: { nama: "Nama pelanggan", teks: "Isi ulasan asli" },
  ulasan: [],

  varianLain: ["Kopi Sea Salt Cream", "Kopi Butterscotch", "Kopi Milo", "Moccacino", "Kopi Pistachio", "Kopi Pandan", "Kopi Caramel", "Vanilla Latte", "Americano", "Lemonade", "Lemontea"],
};

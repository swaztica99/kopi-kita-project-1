import Navbar from '@/app/components/Navbar';
import styles from './page.module.css';
import Link from 'next/link';

const bestSellers = [
  { id: 1, name: "Espresso Dolce", price: "Rp 35.000", desc: "Perpaduan espresso premium dengan sentuhan karamel manis.", image: "/espresso-dolce.jpg" },
  { id: 2, name: "Velvet Latte", price: "Rp 42.000", desc: "Tekstur susu yang halus bertemu dengan biji kopi arabika pilihan.", image: "/velvet-latte.jpg" },
  { id: 3, name: "Midnight Brew", price: "Rp 38.000", desc: "Kopi hitam dingin yang diproses selama 12 jam.", image: "/midnight-brew.jpg" }
];

const galleryImages = [
  { id: 1, src: "/mainhall.jpg", title: "Main Hall" },
  { id: 2, src: "/outdoor.jpg", title: "Outdoor Terrace" },
  { id: 3, src: "/brewingbar.jpg", title: "Brewing Bar" },
  { id: 4, src: "/cozycorner.jpg", title: "Cozy Corner" },
  { id: 5, src: "/private.jpg", title: "Private Room" },
  { id: 6, src: "/rooftop.jpg", title: "Rooftop View" },
];

const locations = [
  {
    id: 1,
    name: "Kafe Kita - Pusat Kota",
    address: "Jl. Sudirman No. 123, Jakarta Selatan, 12190",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kafe+Kita+Sudirman",
    image: "/location1.jpg"
  },
  {
    id: 2,
    name: "Kafe Kita - Rooftop Garden",
    address: "Jl. Senopati No. 45, Jakarta Selatan, 12120",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kafe+Kita+Senopati",
    image: "/location2.jpg"
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        {/* Tambahkan div ini jika ingin ada teks tambahan atau 
            memastikan alignment judul dari Navbar sinkron */}
        <div className={styles.heroContent}>
          {/* Judul "Kafe Kita" biasanya datang dari komponen Navbar 
              berdasarkan kode sebelumnya, jadi pastikan logoWrapper 
              di Navbar.module.css juga menggunakan z-index yang benar */}
        </div>
      </section>

      {/* Best Seller Section */}
      <section className={styles.contentSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Best Sellers</h2>
          <div className={styles.sectionDivider}></div>
          <p className={styles.sectionSubtitle}>Temukan teman terbaik Anda</p>
        </div>

        <div className={styles.menuGrid}>
          {bestSellers.map((item) => (
            <div key={item.id} className={styles.menuCard}>
              <div className={styles.imagePlaceholder}>
                <img src={item.image} alt={item.name} className={styles.menuImage} />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.menuName}>{item.name}</h3>
                <p className={styles.menuPrice}>{item.price}</p>
                <p className={styles.menuDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.moreMenuContainer}>
          <Link href="/menu" className={styles.moreMenuButton}>More Menu</Link>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={styles.gallerySection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Space</h2>
        </div>
        <div className={styles.galleryGrid}>
          {galleryImages.map((img) => (
            <div key={img.id} className={styles.galleryItem}>
              <img src={img.src} alt={img.title} className={styles.galleryImg} />
              <div className={styles.galleryOverlay}>
                <span>{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className={styles.locationSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Visit Us</h2>
        </div>
        <div className={styles.locationGrid}>
          {locations.map((loc) => (
            <a
              key={loc.id}
              href={loc.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.locationCard}
            >
              <div className={styles.locationImageWrapper}>
                <img src={loc.image} alt={loc.name} className={styles.locationImg} />
              </div>

              <div className={styles.locationInfo}>
                <h3 className={styles.locationName}>{loc.name}</h3>
                <p className={styles.locationAddress}>{loc.address}</p>
                <span className={styles.visitLabel}>Visit Location →</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
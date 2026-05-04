// app/menu/page.tsx
import Navbar from '@/app/components/Navbar';
import styles from '../page.module.css';

const menuCategories = [
    {
        category: "Coffee Selection",
        items: [
            { name: "Espresso Dolce", price: "Rp 35.000", desc: "Espresso premium dengan sentuhan karamel manis.", image: "/espresso-dolce.jpg" },
            { name: "Velvet Latte", price: "Rp 42.000", desc: "Tekstur susu halus dengan biji kopi arabika pilihan.", image: "/velvet-latte.jpg" },
            { name: "Midnight Brew", price: "Rp 38.000", desc: "Cold brew pekat yang diproses selama 12 jam.", image: "/midnight-brew.jpg" },
            { name: "Capuccino Classic", price: "Rp 35.000", desc: "Keseimbangan sempurna espresso, susu, dan foam.", image: "/capuccino-classic.jpg" }
        ]
    },
    {
        category: "Non-Coffee & Refreshment",
        items: [
            { name: "Matcha Zen", price: "Rp 40.000", desc: "Teh hijau Jepang autentik dengan susu segar.", image: "/matcha-zen.jpg" },
            { name: "Tropical Blossom", price: "Rp 38.000", desc: "Perpaduan teh bunga telang dengan sari jeruk segar.", image: "/tropical-blossom.jpg" },
            { name: "Choco Lava Drink", price: "Rp 45.000", desc: "Cokelat hitam leleh dengan topping whipped cream.", image: "/choco-lava.jpg" }
        ]
    },
    {
        category: "Main Course & Snacks",
        items: [
            { name: "KopiKita Platter", price: "Rp 55.000", desc: "Mix platter kentang goreng, sosis, dan chicken wings.", image: "/kopikita-platter.jpg" },
            { name: "Pasta Aglio Olio", price: "Rp 48.000", desc: "Pasta klasik dengan tumisan bawang putih dan chili flakes.", image: "/pasta.jpg" },
            { name: "Croissant Almond", price: "Rp 32.000", desc: "Pastry renyah dengan isian krim almond manis.", image: "/croissant.jpg" }
        ]
    }
];

export default function MenuPage() {
    return (
        <main>
            <Navbar />

            <section className={styles.heroSection}>
                <div className={styles.heroOverlay}>
                    {/* Judul "Our Menu" otomatis muncul via Navbar */}
                </div>
            </section>

            <section className={styles.contentSection}>
                {menuCategories.map((cat, index) => (
                    <div key={index} style={{ marginBottom: '6rem' }}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>{cat.category}</h2>
                            <div className={styles.sectionDivider}></div>
                        </div>

                        <div className={styles.menuGrid}>
                            {cat.items.map((item, idx) => (
                                <div key={idx} className={styles.menuCard}>
                                    {/* Bagian Gambar */}
                                    <div className={styles.imagePlaceholder}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className={styles.menuImage}
                                        />
                                    </div>

                                    {/* Bagian Teks */}
                                    <div className={styles.cardContent}>
                                        <h3 className={styles.menuName}>{item.name}</h3>
                                        <p className={styles.menuPrice}>{item.price}</p>
                                        <p className={styles.menuDesc}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </section>
        </main>
    );
}
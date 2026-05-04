// app/about/page.tsx
import Navbar from '@/app/components/Navbar';
import styles from '../page.module.css'; // Menggunakan CSS yang sama agar konsisten

export default function About() {
    return (
        <main>
            <Navbar />

            {/* Hero Section untuk About */}
            <section className={styles.heroSection}>
                <div className={styles.heroOverlay}>
                    {/* Judul di sini akan otomatis diatur oleh logic Navbar Anda 
              tapi untuk memastikan teks "Cerita Kami" muncul besar di Hero: */}
                    <div className={styles.heroContent}>
                        {/* Logika isScrolled pada Navbar akan menangani transisi teks ini */}
                    </div>
                </div>
            </section>

            {/* Konten Cerita */}
            <section className={styles.contentSection}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Cerita Kami</h2>
                    <div className={styles.sectionDivider}></div>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto', color: '#fff', lineHeight: '1.8', textAlign: 'center' }}>
                    <p>
                        Kafe Kita bermula dari sebuah garasi kecil di tahun 2020. Berawal dari kecintaan kami terhadap biji kopi nusantara,
                        kami berkomitmen untuk menyajikan rasa yang autentik kepada setiap penikmat kopi.
                    </p>
                    <br />
                    <p>
                        Setiap cangkir yang kami sajikan bukan sekadar minuman, melainkan sebuah cerita tentang dedikasi petani lokal
                        dan ketelitian barista kami dalam meracik rasa yang sempurna.
                    </p>
                </div>
            </section>
        </main>
    );
}
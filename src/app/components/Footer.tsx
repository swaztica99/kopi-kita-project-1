// app/components/Footer.tsx
import Link from 'next/link';
import styles from './Footer.module.css';
import { FaInstagram, FaTwitter, FaFacebook, FaTiktok } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Kolom 1: Branding */}
                <div className={styles.column}>
                    <h2 className={styles.logo}>Kafe Kita</h2>
                    <p className={styles.description}>
                        Menyajikan kebahagiaan dalam setiap cangkir sejak 2020. Tempat terbaik untuk cerita dan inspirasi Anda.
                    </p>
                </div>

                {/* Kolom 2: Navigasi Cepat */}
                <div className={styles.column}>
                    <h3 className={styles.heading}>Links</h3>
                    <ul className={styles.links}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/menu">Menu</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Kolom 3: Media Sosial */}
                <div className={styles.column}>
                    <h3 className={styles.heading}>Follow Us</h3>
                    <div className={styles.socialGrid}>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <FaInstagram />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <FaTwitter />
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <FaFacebook />
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                            <FaTiktok />
                        </a>
                    </div>
                </div>
            </div>

            <div className={styles.bottomBar}>
                <p>&copy; {new Date().getFullYear()} Kafe Kita. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
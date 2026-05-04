'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    const pageTitle = pathname === '/about' ? 'Cerita Kami' : pathname === '/menu' ? 'Our Menu' : 'Kafe Kita';

    // URL WhatsApp untuk reservasi
    const whatsappUrl = `https://wa.me/6281809811311?text=${encodeURIComponent("Halo Kafe Kita, saya ingin reservasi meja.")}`;

    return (
        <nav className={`${styles.nav} ${isScrolled ? styles.navScrolled : ''}`}>
            {/* Overlay Menu Mobile */}
            <ul className={`${styles.navLinks} ${isMenuOpen ? styles.menuActive : ''}`}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/menu">Menu</Link></li>
                <li><Link href="https://wa.me/6281809811311">Contact</Link></li>

                {/* Tombol Book a Table - KHUSUS MOBILE (muncul di dalam hamburger) */}
                <li className={styles.mobileOnly}>
                    <Link href={whatsappUrl} target="_blank" className={styles.mobileCta}>
                        Book a Table
                    </Link>
                </li>
            </ul>

            {/* Judul Utama */}
            <div className={`${styles.logoWrapper} ${isScrolled ? styles.isScrolled : styles.isHero}`}>
                <h1 className={styles.mainTitle}>{pageTitle}</h1>
            </div>

            <div className={styles.rightSection}>
                {/* Tombol Book a Table - KHUSUS DESKTOP (di luar hamburger) */}
                <Link href={whatsappUrl} target="_blank" className={styles.cta_button}>
                    Book a Table
                </Link>

                {/* Hamburger Button */}
                <button
                    className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerActive : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
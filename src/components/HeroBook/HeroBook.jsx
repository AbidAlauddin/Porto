// src/components/HeroBook/HeroBook.jsx
import React, { useState, useEffect, useRef } from 'react';
import './HeroBook.css';

const HeroBook = () => {
  // State untuk menyimpan seberapa jauh kita telah scroll (dari 0.0 sampai 1.0)
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Ref untuk mengambil elemen container agar kita tahu tingginya
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Jika komponen belum dimuat, jangan lakukan apa-apa
      if (!sectionRef.current) return;

      // Ambil posisi scroll window saat ini
      const currentScrollY = window.scrollY;
      
      // Ambil tinggi total dari area hero section
      const sectionHeight = sectionRef.current.offsetHeight;
      
      // Tentukan seberapa cepat buku terbuka.
      // Kita ingin buku terbuka penuh sebelum section ini benar-benar lewat.
      // Jadi kita bagi dengan 70% dari tinggi section (sectionHeight * 0.7).
      let progress = currentScrollY / (sectionHeight * 0.7);

      // Batasi nilai progress: minimal 0, maksimal 1.
      // Math.min(progress, 1) memastikan nilainya tidak lebih dari 1.
      progress = Math.min(progress, 1);
      progress = Math.max(progress, 0);

      setScrollProgress(progress);
    };

    // Pasang event listener saat komponen muncul
    window.addEventListener('scroll', handleScroll);
    
    // Jalankan sekali di awal untuk inisialisasi posisi
    handleScroll(); 

    // Bersihkan event listener saat komponen hilang (unmount) untuk mencegah memory leak
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Array kosong [] artinya useEffect hanya jalan sekali saat mount

  // --- Perhitungan Sudut Rotasi ---
  // Saat progress 0 (belum scroll), kita ingin sudutnya sekitar -80deg (hampir tertutup ke atas).
  // Saat progress 1 (full scroll), kita ingin sudutnya 0deg (terbuka datar).
  // Rumusnya: (1 - progress) * sudut_awal
  const rotationAngle = (1 - scrollProgress) * -85;

  // Gaya dinamis yang akan ditempelkan ke halaman bawah
  const pageBottomStyle = {
    transform: `rotateX(${rotationAngle}deg)`,
  };

  return (
    // Kita pasang ref di sini
    <div className="hero-container" ref={sectionRef}>
      <div className="book-wrapper">
        <div className="book-3d">
          
          {/* Halaman Atas (Statik) */}
          <div className="page page-top">
            <div className="page-content">
              <h1>My Portfolio</h1>
              <p>Scroll down to open the book...</p>
              {/* Tambahkan konten/gambar Anda di sini */}
            </div>
          </div>

          {/* Halaman Bawah (Bergerak) */}
          <div className="page page-bottom" style={pageBottomStyle}>
            <div className="page-content content-bottom">
              <h2>Things I Believe In</h2>
              <div className="scraps-container">
                 <span className="scrap">Clarity</span>
                 <span className="scrap">Empowerment</span>
              </div>
               {/* Tambahkan konten/gambar Anda di sini */}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroBook;
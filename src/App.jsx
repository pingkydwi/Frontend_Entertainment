  import React, { useState, useEffect } from 'react';
  import { Menu, Search, Trash2, Music, Film, Newspaper, Home, Clock, Bookmark, ChevronLeft, ChevronRight, Play, Pause, TrendingUp, Heart, SkipForward, SkipBack, Volume2, Shuffle, Repeat, Crown, CheckCircle } from 'lucide-react';
  import './index.css';

  // ---- Dummy Data ----
  const filmData = [
    {
      id: 1,
      tag: 'Drama',
      title: 'Miracle in Cell No.7',
      desc: 'Kisah haru seorang ayah dengan keterbelakangan mental yang harus berpisah dengan putrinya karena tuduhan kejahatan.',
      time: '2j 25m',
      img: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80',
    },
    {
      id: 2,
      tag: 'Thriller',
      title: 'Ipar adalah Maut',
      desc: 'Konflik rumah tangga yang memuncak akibat kehadiran pihak ketiga dari lingkungan keluarga terdekat.',
      time: '1j 58m',
      img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80',
    },
    {
      id: 3,
      tag: 'Horor',
      title: 'Danur',
      desc: 'Seorang gadis indigo bersahabat dengan hantu-hantu kecil yang membantunya menghadapi roh jahat.',
      time: '1j 30m',
      img: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&q=80',
    },
    {
      id: 4,
      tag: 'Komedi',
      title: 'Agak Laen',
      desc: 'Empat petugas rumah hantu yang kikuk tak sengaja menyebabkan seorang pengunjung meninggal, memicu kejadian mistis yang kocak.',
      time: '1j 50m',
      img: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&q=80',
    },
    {
      id: 5,
      tag: 'Aksi',
      title: 'The Raid',
      desc: 'Pasukan elit harus bertahan hidup dan bertarung mati-matian setelah terjebak di markas gembong narkoba yang mematikan.',
      time: '1j 41m',
      img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80',
    },
    {
      id: 6,
      tag: 'Drama',
      title: 'Laskar Pelangi',
      desc: 'Perjuangan sekelompok anak-anak dari Belitung untuk meraih pendidikan di tengah keterbatasan fasilitas desa mereka.',
      time: '2j 5m',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
    },
  ];

  const musikData = {
    featured: [
      { id: 1, title: 'NYAMAN', artist: 'Andmesh Kamaleng', genre: 'Pop', duration: '4:22', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80', color: '#7c4a85' },
      { id: 2, title: 'Tak Lagi Sama', artist: 'Rizky Febian', genre: 'Pop', duration: '3:15', img: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?w=400&q=80', color: '#1e6b6b' },
      { id: 3, title: 'Berdua Bersama', artist: 'Rizky Febian ft. Mikha', genre: 'Pop', duration: '3:45', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80', color: '#8b4513' },
    ],
    genres: ['Semua', 'Pop', 'R&B', 'Hip-Hop', 'Rock', 'Jazz', 'Dangdut'],
    tracks: [
      { id: 1, title: 'NYAMAN', artist: 'Andmesh Kamaleng', album: 'NYAMAN', genre: 'Pop', duration: '4:22', plays: '12.4 Jt', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&q=80' },
      { id: 2, title: 'Tak Lagi Sama', artist: 'Rizky Febian', album: 'Tak Lagi Sama', genre: 'Pop', duration: '3:15', plays: '9.1 Jt', img: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?w=100&q=80' },
      { id: 3, title: 'That Should Be Me', artist: 'Justin Bieber', album: 'My Worlds', genre: 'Pop', duration: '3:57', plays: '41.2 Jt', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&q=80' },
      { id: 4, title: 'Satu', artist: 'Dewa 19', album: 'Bintang Lima', genre: 'Rock', duration: '5:00', plays: '7.8 Jt', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80' },
      { id: 5, title: 'Hati-Hati di Jalan', artist: 'Tulus', album: 'Manusia', genre: 'Pop', duration: '4:08', plays: '18.9 Jt', img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=100&q=80' },
      { id: 6, title: 'Complicated', artist: 'Avril Lavigne', album: 'Let Go', genre: 'Rock', duration: '4:04', plays: '55.3 Jt', img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=100&q=80' },
      { id: 7, title: 'Budi Doremi - 123456', artist: 'Budi Doremi', album: '123456', genre: 'Pop', duration: '3:52', plays: '6.2 Jt', img: 'https://images.unsplash.com/photo-1468164016595-6108e4c60c8b?w=100&q=80' },
      { id: 8, title: 'Menari Dengan Bayangan', artist: 'Sheila on 7', album: 'Berlayar', genre: 'Pop', duration: '4:30', plays: '3.7 Jt', img: 'https://images.unsplash.com/photo-1484876065684-a6cf5fc33cf4?w=100&q=80' },
      { id: 9, title: 'Jangan Pernah', artist: "D'Masiv", album: 'Memeluk Dunia', genre: 'Rock', duration: '4:15', plays: '5.1 Jt', img: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=100&q=80' },
      { id: 10, title: 'Stay', artist: 'The Kid LAROI & J. Bieber', album: 'F*ck Love 3', genre: 'Pop', duration: '2:21', plays: '112 Jt', img: 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=100&q=80' },
    ],
  };

  const newTracks = musikData.tracks.slice(0, 4).map(t => ({ ...t, time: t.duration }));

  const newsData = [
    {
      id: 1,
      tag: 'Global',
      desc: 'Lagi, Giliran Sekretaris Angkatan Laut AS yang Dipecat Pentagon',
      time: '2 jam lalu',
      img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80',
    },
    {
      id: 2,
      tag: 'Bola',
      desc: 'Fadly Alberto Ungkap Alasan Menyerang Kungfu Pemain Dewa United',
      time: '4 jam lalu',
      img: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=400&q=80',
    },
    {
      id: 3,
      tag: 'Bola',
      desc: 'Man City Hanya Menang 1-0 Lawan Burnley, Pep: Kenapa Harus Frustasi?',
      time: '6 jam lalu',
      img: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400&q=80',
    },
    {
      id: 4,
      tag: 'Regional',
      desc: 'Kronologi Driver Ojol di Antapani Diduga dilecehkan Remaja, Nyaris Diamuk Massa',
      time: '8 jam lalu',
      img: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=400&q=80',
    },
    {
      id: 5,
      tag: 'Teknologi',
      desc: 'OpenAI Luncurkan GPT-5 dengan Kemampuan Penalaran Lebih Canggih',
      time: '10 jam lalu',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    },
    {
      id: 6,
      tag: 'Hiburan',
      desc: 'Konser Coldplay di Jakarta Resmi Terjual Habis dalam 10 Menit',
      time: '12 jam lalu',
      img: 'https://images.unsplash.com/photo-1540039155732-d674140d4e20?w=400&q=80',
    },
    {
      id: 7,
      tag: 'Global',
      desc: 'Uni Eropa Sepakati Regulasi AI Paling Ketat di Dunia',
      time: '14 jam lalu',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
    },
    {
      id: 8,
      tag: 'Regional',
      desc: 'Banjir Rob Kembali Melanda Pesisir Utara Jakarta, Ribuan Warga Terdampak',
      time: '1 hari lalu',
      img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80',
    },
  ];

  const heroSlides = [
    {
      img: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?w=800&q=80',
      tag: 'Musik',
      title: 'About You',
      sub: 'The 1975',
      badge: 'Trending Now',
      color: '#a0744a',
    },
    {
      img: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80',
      tag: 'Explore',
      title: 'Dunia Digital',
      sub: 'Konten Pilihan Minggu Ini',
      badge: 'Rekomendasi',
      color: '#6b5040',
    },
    {
      img: 'https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=800&q=80',
      tag: 'Film',
      title: 'Toy Story 3',
      sub: 'Disney • Pixar Animation Studios',
      badge: 'Populer',
      color: '#4a3827',
    },
  ];

  // Nama hari dalam seminggu (Minggu=0 ... Sabtu=6)
  const HARI_NAMA = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  // Data film per hari (7 set, masing-masing 4 film)
  const filmPerHari = [
    // Minggu
    [filmData[0], filmData[1], filmData[2], filmData[3]],
    // Senin
    [filmData[1], filmData[2], filmData[3], filmData[4]],
    // Selasa
    [filmData[2], filmData[3], filmData[4], filmData[5]],
    // Rabu
    [filmData[3], filmData[4], filmData[5], filmData[0]],
    // Kamis
    [filmData[4], filmData[5], filmData[0], filmData[1]],
    // Jumat
    [filmData[5], filmData[0], filmData[1], filmData[2]],
    // Sabtu
    [filmData[0], filmData[2], filmData[4], filmData[1]],
  ];

  // Data musik per hari (7 set, masing-masing 4 lagu)
  const musikPerHari = [
    // Minggu
    [musikData.tracks[0], musikData.tracks[1], musikData.tracks[2], musikData.tracks[3]],
    // Senin
    [musikData.tracks[1], musikData.tracks[2], musikData.tracks[3], musikData.tracks[4]],
    // Selasa
    [musikData.tracks[2], musikData.tracks[3], musikData.tracks[4], musikData.tracks[5]],
    // Rabu
    [musikData.tracks[3], musikData.tracks[4], musikData.tracks[5], musikData.tracks[6]],
    // Kamis
    [musikData.tracks[4], musikData.tracks[5], musikData.tracks[6], musikData.tracks[7]],
    // Jumat
    [musikData.tracks[5], musikData.tracks[6], musikData.tracks[7], musikData.tracks[8]],
    // Sabtu
    [musikData.tracks[6], musikData.tracks[7], musikData.tracks[8], musikData.tracks[9]],
  ];

  // Data berita per hari (7 set, masing-masing 4 berita)
  const beritaPerHari = [
    // Minggu
    [newsData[0], newsData[1], newsData[2], newsData[3]],
    // Senin
    [newsData[1], newsData[2], newsData[3], newsData[4]],
    // Selasa
    [newsData[2], newsData[3], newsData[4], newsData[5]],
    // Rabu
    [newsData[3], newsData[4], newsData[5], newsData[6]],
    // Kamis
    [newsData[4], newsData[5], newsData[6], newsData[7]],
    // Jumat
    [newsData[5], newsData[6], newsData[7], newsData[0]],
    // Sabtu
    [newsData[6], newsData[7], newsData[0], newsData[1]],
  ];

  // ---- Sidebar ----
  const Sidebar = ({ isOpen, activeTab, setActiveTab, onClose }) => {
    const menuItems = [
      { name: 'Home', icon: <Home size={17} /> },
      { name: 'Berita', icon: <Newspaper size={17} /> },
      { name: 'Film', icon: <Film size={17} /> },
      { name: 'Musik', icon: <Music size={17} /> },
      { name: 'History', icon: <Clock size={17} /> },
      { name: 'Bookmark', icon: <Bookmark size={17} /> },
      { name: 'Premium', icon: <Crown size={17} /> },
    ];

    return (
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo-badge">AE</div>
            <div className="sidebar-title">Menu</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map(({ name, icon }) => (
            <div
              key={name}
              className={`nav-item ${activeTab === name ? 'active' : ''}`}
              onClick={() => { setActiveTab(name); onClose(); }}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{name}</span>
            </div>
          ))}
        </nav>
      </div>
    );
  };

  // ---- Header ----
  const Header = ({ toggleSidebar, isHistory, activeTab, setActiveTab }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const contentArea = document.querySelector('.content-area');
      if (!contentArea) return;
      const onScroll = () => {
        setScrolled(contentArea.scrollTop > 10);
      };
      contentArea.addEventListener('scroll', onScroll);
      return () => contentArea.removeEventListener('scroll', onScroll);
    }, []);

    const isHome = activeTab === 'Home';
    const headerClass = `top-header ${!isHome || scrolled ? 'scrolled' : ''}`;

    return (
      <header className={headerClass}>
        <div className="header-left">
          <button className="menu-btn" onClick={toggleSidebar} aria-label="Toggle menu">
            <Menu size={20} />
          </button>
          <div className="logo-badge">AE</div>
          <span className="header-brand-name">ArtEntertain</span>
        </div>
        {isHistory ? (
          <div className="header-right">
            <div className="user-chip">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
                alt="avatar"
                className="user-avatar"
              />
              <div className="user-info">
                <span className="name">Hallo</span>
                <span className="sub">Valeria Noelle</span>
              </div>
            </div>
            <button className="btn btn-solid" style={{ marginLeft: 10 }}>Logout</button>
          </div>
        ) : (
          <div className="header-right">
            <button className="btn btn-outline" onClick={() => setActiveTab('SignUp')}>Sign Up</button>
            <button className="btn btn-solid" onClick={() => setActiveTab('Login')}>Login</button>
          </div>
        )}
      </header>
    );
  };

  // ---- Hero Section ----
  const HeroSection = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      const t = setInterval(() => setCurrent(p => (p + 1) % heroSlides.length), 4500);
      return () => clearInterval(t);
    }, []);

    const prev = () => setCurrent(p => (p - 1 + heroSlides.length) % heroSlides.length);
    const next = () => setCurrent(p => (p + 1) % heroSlides.length);
    const slide = heroSlides[current];

    return (
      <div className="hero-section">
        {/* Background images */}
        {heroSlides.map((s, i) => (
          <div key={i} className={`hero-bg ${i === current ? 'active' : ''}`}>
            <img src={s.img} alt={s.title} />
          </div>
        ))}
        <div className="hero-overlay" />

        {/* Content */}
        <div className="hero-content">
          <div className="hero-badge">{slide.badge}</div>
          <div className="hero-tag">{slide.tag}</div>
          <h1 className="hero-title">{slide.title}</h1>
          <p className="hero-sub">{slide.sub}</p>
          <div className="hero-actions">
            <button className="hero-cta-primary">
              <Play size={16} fill="white" /> Tonton Sekarang
            </button>
            <button className="hero-cta-secondary" onClick={() => document.getElementById('rekomendasi-hari-ini')?.scrollIntoView({ behavior: 'smooth' })}>Explore Semua</button>
          </div>
        </div>

        {/* Nav arrows */}
        <button className="hero-arrow left" onClick={prev} aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <button className="hero-arrow right" onClick={next} aria-label="Next">
          <ChevronRight size={20} />
        </button>



      </div>
    );
  };

  // ---- Pricing Section ----
  const PricingSection = () => (
    <div className="pricing-section">
      <div className="pricing-header">
        <h2 className="pricing-title">Pilih Paket Anda</h2>
        <p className="pricing-sub">Nikmati ribuan konten tanpa batas sesuai kebutuhan Anda</p>
      </div>
      <div className="pricing-grid">
        {/* Free */}
        <div className="pricing-card">
          <div className="pricing-plan-name">Free</div>
          <ul className="pricing-features">
            <li>✓ Iklan normal</li>
            <li>✓ Kualitas SD</li>
            <li>✓ Akses terbatas</li>
          </ul>
          <button className="pricing-btn outline">Pakai Gratis</button>
        </div>

        {/* Premium — highlighted */}
        <div className="pricing-card featured">
          <div className="pricing-popular-badge">POPULER</div>
          <div className="pricing-plan-name">Premium</div>
          <ul className="pricing-features">
            <li>✓ Tanpa iklan</li>
            <li>✓ Kualitas HD</li>
            <li>✓ Akses penuh film &amp; musik</li>
            <li>✓ 1 perangkat</li>
          </ul>
          <button className="pricing-btn solid">Pilih Premium</button>
        </div>

        {/* Premium+ */}
        <div className="pricing-card">
          <div className="pricing-plan-name">Premium+</div>
          <ul className="pricing-features">
            <li>✓ Tanpa iklan</li>
            <li>✓ Kualitas 4K</li>
            <li>✓ Akses penuh + 4 unduhan/hari</li>
            <li>✓ 4 perangkat aktif</li>
            <li>✓ Download luring</li>
          </ul>
          <button className="pricing-btn outline">Pilih Premium+</button>
        </div>
      </div>
    </div>
  );

  // helper: icon per content type
  const typeIcon = (type) => {
    if (type === 'Film') return <Film size={10} />;
    if (type === 'Musik') return <Music size={10} />;
    return <Newspaper size={10} />;
  };



  // ---- Featured Categories Section ----
  const FeaturedCategories = ({ setActiveTab }) => {
    const categories = [
      { id: 1, title: 'Film Bioskop', subtitle: 'Sedang Tayang', icon: <Film size={24} />, color: 'linear-gradient(135deg, #c8956c, #8b5e3c)', tab: 'Film' },
      { id: 2, title: 'Musik Populer', subtitle: 'Top 50 Global', icon: <Music size={24} />, color: 'linear-gradient(135deg, #7c4a85, #4a2b50)', tab: 'Musik' },
      { id: 3, title: 'Berita Terkini', subtitle: 'Kabar Dunia', icon: <Newspaper size={24} />, color: 'linear-gradient(135deg, #4b6b5d, #2d4239)', tab: 'Berita' },
      { id: 4, title: 'Riwayat', subtitle: 'Aktivitas Kamu', icon: <Clock size={24} />, color: 'linear-gradient(135deg, #a05a5a, #6b3c3c)', tab: 'History' },
    ];

    return (
      <div className="quick-categories-section">
        <div className="qc-grid">
          {categories.map(cat => (
            <div 
              key={cat.id} 
              className="qc-card" 
              style={{ background: cat.color }}
              onClick={() => setActiveTab(cat.tab)}
            >
              <div className="qc-icon-wrap">{cat.icon}</div>
              <div className="qc-info">
                <div className="qc-title">{cat.title}</div>
                <div className="qc-sub">{cat.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ---- Leaderboard Section (Rekomendasi Hari Ini) ----
  const LeaderboardSection = ({ setActiveTab, onFilmClick }) => {
    const todayIdx = new Date().getDay(); // 0=Minggu ... 6=Sabtu
    const namaHari = HARI_NAMA[todayIdx];
    const todayFilms = filmPerHari[todayIdx];

    return (
      <div id="rekomendasi-hari-ini" className="leaderboard-section">
        <div className="section-header-row">
          <div>
            <div className="section-title">
              <TrendingUp size={20} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'var(--accent)' }} />
              Rekomendasi Hari Ini
            </div>
            <div className="section-subtitle">
              Film pilihan khusus untuk hari ini
            </div>
          </div>
          <span className="view-all" onClick={() => setActiveTab('Film')}>View All</span>
        </div>

        <div className="leaderboard-grid">

          {/* Film cards */}
          {todayFilms.map((item, idx) => (
            <div key={item.id} className="lb-card" onClick={() => onFilmClick(item)}>
              <img src={item.img} alt={item.title} />
              <div className="lb-card-overlay" />
              <span className="lb-rank">{idx + 1}</span>
              <span className="lb-title">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ---- Footer ----
  const Footer = ({ setActiveTab }) => (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="logo-badge" style={{ width: 28, height: 28, fontSize: 11 }}>AE</div>
          <span className="footer-brand-name">ArtEntertain</span>
        </div>
        <nav className="footer-links">
          <span onClick={() => {}}>Tentang Kami</span>
          <span onClick={() => {}}>Kebijakan Privasi</span>
          <span onClick={() => {}}>Syarat &amp; Ketentuan</span>
          <span onClick={() => {}}>Bantuan</span>
        </nav>
        <div className="footer-copy">&copy; 2024 ArtEntertain. All rights reserved.</div>
      </div>
    </footer>
  );

  // ---- Jadwal Mingguan ----
  const JadwalMingguan = ({ setActiveTab }) => {
    const scrollRef = React.useRef(null);
    const todayIdx = new Date().getDay();
    // Order: Senin to Minggu (1, 2, 3, 4, 5, 6, 0)
    const order = [1, 2, 3, 4, 5, 6, 0];
    const abbr = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    const scroll = (direction) => {
      if (scrollRef.current) {
        const { scrollLeft, clientWidth } = scrollRef.current;
        const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
        scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
      }
    };

    const getTypeAndItem = (dayIdx) => {
      if (dayIdx % 3 === 0) {
        return { type: 'Berita', item: beritaPerHari[dayIdx][0], tab: 'Berita' };
      } else if (dayIdx % 3 === 1) {
        return { type: 'Film', item: filmPerHari[dayIdx][0], tab: 'Film' };
      } else {
        return { type: 'Musik', item: musikPerHari[dayIdx][0], tab: 'Musik' };
      }
    };

    return (
      <div className="jadwal-section">
        <div className="section-header-row">
          <div>
            <div className="section-title">Jadwal Rilis</div>
            <div className="section-subtitle">Jadwal tayang konten terbaru minggu ini</div>
          </div>
        </div>
        
        <div className="jadwal-wrapper">
          <button className="jadwal-nav-btn left" onClick={() => scroll('left')}>
            <ChevronLeft size={20} />
          </button>
          
          <div className="jadwal-grid" ref={scrollRef}>
            {order.map(dayIdx => {
              const isToday = dayIdx === todayIdx;
              const { type, item, tab } = getTypeAndItem(dayIdx);
              
              return (
                <div key={dayIdx} className={`jadwal-card ${isToday ? 'today' : ''}`} onClick={() => setActiveTab(tab)}>
                  <div className="jadwal-day-header" style={{ justifyContent: 'center', gap: '6px', padding: '10px 8px' }}>
                    <span className="jadwal-day-abbr">{abbr[dayIdx]}</span>
                    {isToday && <span className="jadwal-today-pill">HARI INI</span>}
                  </div>
                  
                  <div className="jadwal-thumb-wrap square">
                    <img src={item.img} alt={item.title || item.desc} className="jadwal-thumb" />
                  </div>
                  
                  <div className="jadwal-info">
                    <div className="jadwal-content-title">{item.title || item.desc}</div>
                    <div className="jadwal-content-sub">{type === 'Musik' ? item.artist : (type === 'Film' ? item.tag : 'Berita Terkini')}</div>
                  </div>
                  
                  <div className={`jadwal-type-badge ${type.toLowerCase()}`}>{type}</div>
                </div>
              );
            })}
          </div>

          <button className="jadwal-nav-btn right" onClick={() => scroll('right')}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  };

  // ---- Home Page ----
  const HomePageContent = ({ setActiveTab, bookmarks, toggleBookmark, openNewsDetail, openFilmDetail }) => {
    const todayIdx = new Date().getDay();
    const namaHari = HARI_NAMA[todayIdx];
    const todayTracks = musikPerHari[todayIdx].map(t => ({ ...t, time: t.duration }));
    const todayNews   = beritaPerHari[todayIdx];

    return (
      <>
        <HeroSection />

        <JadwalMingguan setActiveTab={setActiveTab} />

        <LeaderboardSection setActiveTab={setActiveTab} onFilmClick={(film) => openFilmDetail('Home', film)} />

        {/* New Tracks — daily */}
        <div className="section">
          <div className="section-header-row">
            <div>
              <div className="section-title">New Tracks</div>
              <div className="section-subtitle">
                Lagu populer hari ini
              </div>
            </div>
            <span className="view-all" onClick={() => setActiveTab('Musik')}>View All</span>
          </div>
          <div className="tracks-table-header">
            <span>#</span>
            <span>TITLE</span>
            <span>ARTIST</span>
            <span>ALBUM</span>
            <span style={{ textAlign: 'right' }}>TIME</span>
          </div>
          {todayTracks.map((track, idx) => (
            <div key={track.id} className="track-row">
              <span className="track-num">{idx + 1}</span>
              <div className="track-title-cell">
                <img src={track.img} alt={track.title} className="track-thumb" />
                <span className="track-name">{track.title}</span>
              </div>
              <span className="track-meta">{track.artist}</span>
              <span className="track-meta">{track.album}</span>
              <div className="track-actions">
                <span className="track-time">{track.time}</span>
                <span style={{ fontSize: 16, cursor: 'pointer' }}>♡</span>
                <span style={{ fontSize: 16, cursor: 'pointer' }}>⋯</span>
              </div>
            </div>
          ))}
        </div>

        {/* Berita Terkini — daily */}
        <div className="section" style={{ background: 'var(--bg-2)', paddingBottom: 40, paddingTop: 32 }}>
          <div className="section-header-row">
            <div>
              <div className="section-title">Berita Terkini</div>
              <div className="section-subtitle">
                Kabar terbaru hari ini
              </div>
            </div>
            <span className="view-all" onClick={() => setActiveTab('Berita')}>View All</span>
          </div>
          <div className="news-list">
            {todayNews.map((news) => (
              <div key={news.id} className="news-item" onClick={() => openNewsDetail('Home', news)}>
                <img src={news.img} alt={news.desc} className="news-thumb" />
                <div className="news-body">
                  <div className="news-tag">{news.tag}</div>
                  <div className="news-title">{news.desc}</div>
                  <div className="news-meta">{news.time}</div>
                </div>
                <button 
                  className="bookmark-btn"
                  onClick={(e) => { e.stopPropagation(); toggleBookmark(`news-${news.id}`); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
                >
                  <Bookmark size={18} color="var(--accent)" fill={bookmarks.has(`news-${news.id}`) ? 'var(--accent)' : 'none'} />
                </button>
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </>
    );
  };

  // ---- Berita Page ----
  const BeritaPage = ({ bookmarks, toggleBookmark, openNewsDetail }) => {
    const categories = ['Semua', 'Global', 'Bola', 'Regional', 'Teknologi', 'Hiburan'];
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4; // Show 4 per page to demonstrate pagination with small dummy data

    const filtered = newsData.filter((n) => {
      const matchCat = activeCategory === 'Semua' || n.tag === activeCategory;
      const matchSearch = n.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => {
      setCurrentPage(1); // Reset page on filter or search
    }, [activeCategory, searchQuery]);

    return (
      <div className="berita-page">
        {/* Top Bar: Search & Category */}
        <div className="page-top-controls">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari berita..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="berita-cat-bar" style={{ padding: '0', borderBottom: 'none', marginTop: '16px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`berita-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="content-grid">
          {paginated.length > 0 ? paginated.map((news) => (
            <div key={news.id} className="grid-card" onClick={() => openNewsDetail('Berita', news)}>
              <img src={news.img} alt={news.desc} className="grid-thumb" />
              <div className="grid-body">
                <div className="news-tag">{news.tag}</div>
                <div className="grid-title">{news.desc}</div>
                <div className="news-meta">{news.time}</div>
              </div>
              <button 
                className="bookmark-btn"
                onClick={(e) => { e.stopPropagation(); toggleBookmark(`news-${news.id}`); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, alignSelf: 'center' }}
              >
                <Bookmark size={18} color="var(--accent)" fill={bookmarks.has(`news-${news.id}`) ? 'var(--accent)' : 'none'} />
              </button>
            </div>
          )) : (
            <div className="empty-state">Data tidak ditemukan.</div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
              <ChevronLeft size={16} /> Sebelumnya
            </button>
            <div className="page-numbers">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button 
                  key={i} 
                  className={currentPage === i + 1 ? 'active' : ''}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
              Berikutnya <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    );
  };

  // ---- News Detail Page ----
  const NewsDetailPage = ({ news, onBack }) => {
    if (!news) {
      return (
        <div className="news-detail-page">
          <div className="empty-state">Berita tidak ditemukan.</div>
        </div>
      );
    }

    return (
      <div className="news-detail-page">
        <div className="news-detail-topbar">
          <button className="news-detail-back" onClick={onBack}>
            <ChevronLeft size={20} />
          </button>

          <div className="news-detail-user-chip">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
              alt="avatar"
            />
            <div className="news-detail-user-info">
              <span className="news-detail-user-greet">Hallo</span>
              <span className="news-detail-user-name">Valeria Noelle Serenité Claire</span>
            </div>
          </div>
        </div>

        <h1 className="news-detail-page-title">{news.desc}</h1>

        <div className="news-detail-main">
          <div className="news-detail-main-left">
            <img src={news.img} alt={news.desc} />
          </div>
          <div className="news-detail-main-right">
            <div className="news-detail-header">
              <div className="news-detail-tag">{news.tag}</div>
              <div className="news-detail-meta">{news.time} • {news.tag}</div>
            </div>
            <p className="news-detail-desc">
              JAKARTA, Kepala Badan Nasional Pencarian dan Pertolongan (Basarnas) Marskal Madya TNI Mohammad Syafii memastikan semua korban yang sempat terjebak di dalam gerbong dalam kecelakaan KA Argo Bromo Anggrek dengan KRL di Stasiun Bekasi Timur, Bekasi, Jawa Barat, berhasil dievakuasi dalam kondisi selamat.
            </p>
            <p className="news-detail-desc">
              Evakuasi berlangsung cepat dan terorganisir. Tim gabungan berkoordinasi dengan pihak stasiun serta unit medis untuk memastikan tidak ada korban tertinggal di lokasi kejadian.
            </p>
          </div>
        </div>

        <blockquote className="news-detail-quote">
          “Tiga (warga) hidup sudah berhasil kami evakuasi,” kata Mohammad Syafii di Stasiun Bekasi Timur, Selasa (28/4/2026).
        </blockquote>

        <p className="news-detail-desc">
          Syafii menjelaskan, meski tiga korban yang terjebak telah dievakuasi, petugas masih akan melakukan penyisiran menyeluruh di seluruh rangkaian kereta untuk memastikan tidak ada korban lain yang tertinggal.
        </p>
        <p className="news-detail-desc">
          Proses evakuasi ini menunjukkan kesiapan dan respons cepat tim SAR dalam menghadapi keadaan darurat di transportasi massal.
        </p>
      </div>
    );
  };

  // ---- Film Page ----
  const FilmPage = ({ openFilmDetail }) => {
    const categories = ['Semua', 'Drama', 'Thriller', 'Horor', 'Komedi', 'Aksi'];
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4; // Use 4 for pagination demo

    const filtered = filmData.filter((f) => {
      const matchCat = activeCategory === 'Semua' || f.tag === activeCategory;
      const matchSearch = f.title.toLowerCase().includes(searchQuery.toLowerCase()) || f.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => {
      setCurrentPage(1); // Reset page on filter or search
    }, [activeCategory, searchQuery]);

    return (
      <div className="berita-page">
        {/* Top Bar: Search & Category */}
        <div className="page-top-controls">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari film..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="berita-cat-bar" style={{ padding: '0', borderBottom: 'none', marginTop: '16px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`berita-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Film Grid */}
        <div className="content-grid">
          {paginated.length > 0 ? paginated.map((film) => (
            <div key={film.id} className="grid-card" onClick={() => openFilmDetail('Film', film)}>
              <img src={film.img} alt={film.title} className="grid-thumb film-thumb-large" />
              <div className="grid-body">
                <div className="grid-title" style={{ fontSize: '18px' }}>{film.title}</div>
                <div className="news-tag" style={{ marginTop: '4px' }}>{film.tag} • {film.time}</div>
                <div className="news-meta film-desc-large">{film.desc}</div>
              </div>
            </div>
          )) : (
            <div className="empty-state">Data tidak ditemukan.</div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
              <ChevronLeft size={16} /> Sebelumnya
            </button>
            <div className="page-numbers">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button 
                  key={i} 
                  className={currentPage === i + 1 ? 'active' : ''}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
              Berikutnya <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    );
  };

  // ---- Film Detail Page ----
  const FilmDetailPage = ({ film, onBack, bookmarks, toggleBookmark }) => {
    if (!film) {
      return (
        <div className="film-detail-page">
          <div className="empty-state">Film tidak ditemukan.</div>
        </div>
      );
    }

    return (
      <div className="film-detail-page">
        <div className="film-detail-topbar">
          <button className="film-detail-back" onClick={onBack}>
            <ChevronLeft size={20} />
          </button>
          <div className="film-detail-user-chip">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
              alt="avatar"
            />
            <div className="film-detail-user-info">
              <span className="film-detail-user-greet">Hallo</span>
              <span className="film-detail-user-name">Valeria Noelle Serenité Claire</span>
            </div>
          </div>
        </div>

        <div className="film-detail-cover">
          <img src={film.img} alt={film.title} />
        </div>

        <div className="film-detail-card">
          <div className="film-detail-card-head">
            <div>
              <h1 className="film-detail-title">{film.title}</h1>
              <div className="film-detail-sub">{film.tag} • {film.time}</div>
            </div>
            <button
              className="film-detail-bookmark"
              onClick={() => toggleBookmark(`film-${film.id}`)}
            >
              <Bookmark size={24} color="var(--accent)" fill={bookmarks.has(`film-${film.id}`) ? 'var(--accent)' : 'none'} />
            </button>
          </div>
          <p className="film-detail-desc">
            {film.desc}
          </p>
        </div>
      </div>
    );
  };

  // ---- Music Page ----
  const MusicPage = ({ openMusicDetail }) => {
    const [activeGenre, setActiveGenre] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [nowPlaying, setNowPlaying] = useState(musikData.tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [likedIds, setLikedIds] = useState(new Set());
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const filtered = musikData.tracks.filter((t) => {
      const matchGenre = activeGenre === 'Semua' || t.genre === activeGenre;
      const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase())
        || t.artist.toLowerCase().includes(searchQuery.toLowerCase());
      return matchGenre && matchSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => setCurrentPage(1), [activeGenre, searchQuery]);

    const toggleLike = (id) => {
      setLikedIds(prev => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
      });
    };

    const playTrack = (track) => { setNowPlaying(track); setIsPlaying(true); };

    return (
      <div className="musik-page">

        {/* Controls */}
        <div className="musik-controls-bar">
          <div className="musik-search-box">
            <Search size={14} className="musik-search-icon" />
            <input
              type="text"
              placeholder="Cari lagu atau artis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="musik-genre-pills">
            {musikData.genres.map(g => (
              <button key={g} className={`musik-genre-btn ${activeGenre === g ? 'active' : ''}`} onClick={() => setActiveGenre(g)}>{g}</button>
            ))}
          </div>
        </div>

        {/* Track List */}
        <div className="musik-tracklist">
          <div className="musik-tracklist-header">
            <span>#</span><span>JUDUL</span><span>ALBUM</span><span>PUTAR</span><span style={{ textAlign: 'right' }}>DURASI</span>
          </div>
          {paginated.map((track, idx) => {
            const isActive = nowPlaying?.id === track.id;
            return (
              <div key={track.id} className={`musik-track-row ${isActive ? 'active' : ''}`} onClick={() => openMusicDetail('Musik', track)}>
                <div className="musik-track-num">
                  {isActive && isPlaying ? <span className="musik-eq">♫</span> : (currentPage - 1) * itemsPerPage + idx + 1}
                </div>
                <div className="musik-track-title-cell">
                  <img src={track.img} alt={track.title} className="musik-track-thumb" />
                  <div>
                    <div className={`musik-track-name ${isActive ? 'playing' : ''}`}>{track.title}</div>
                    <div className="musik-track-artist">{track.artist}</div>
                  </div>
                </div>
                <div className="musik-track-album">{track.album}</div>
                <div className="musik-track-plays">{track.plays}</div>
                <div className="musik-track-right">
                  <button className={`musik-like-btn ${likedIds.has(track.id) ? 'liked' : ''}`} onClick={(e) => { e.stopPropagation(); toggleLike(track.id); }}>
                    <Heart size={15} fill={likedIds.has(track.id) ? 'var(--accent)' : 'none'} />
                  </button>
                  <span className="musik-duration">{track.duration}</span>
                </div>
              </div>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="pagination musik-pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}><ChevronLeft size={16} /> Sebelumnya</button>
            <div className="page-numbers">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} className={currentPage === i + 1 ? 'active' : ''} onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
              ))}
            </div>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Berikutnya <ChevronRight size={16} /></button>
          </div>
        )}

        {/* Now Playing Bar */}
        {nowPlaying && (
          <div className="musik-now-playing">
            <div className="musik-np-info">
              <img src={nowPlaying.img} alt={nowPlaying.title} className="musik-np-thumb" />
              <div>
                <div className="musik-np-title">{nowPlaying.title}</div>
                <div className="musik-np-artist">{nowPlaying.artist}</div>
              </div>
              <button className={`musik-like-btn ${likedIds.has(nowPlaying.id) ? 'liked' : ''}`} onClick={() => toggleLike(nowPlaying.id)} style={{ marginLeft: 12 }}>
                <Heart size={16} fill={likedIds.has(nowPlaying.id) ? 'var(--accent)' : 'none'} />
              </button>
            </div>
            <div className="musik-np-controls">
              <button className="musik-ctrl-btn"><Shuffle size={16} /></button>
              <button className="musik-ctrl-btn"><SkipBack size={18} /></button>
              <button className="musik-ctrl-play" onClick={() => setIsPlaying(p => !p)}>
                {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
              </button>
              <button className="musik-ctrl-btn"><SkipForward size={18} /></button>
              <button className="musik-ctrl-btn"><Repeat size={16} /></button>
            </div>
            <div className="musik-np-volume">
              <Volume2 size={16} style={{ color: 'rgba(255,255,255,0.5)' }} />
              <div className="musik-vol-bar"><div className="musik-vol-fill" /></div>
            </div>
          </div>
        )}
      </div>
    );
  };

    // ---- Music Detail Page ----
  const MusicDetailPage = ({ track, onBack }) => {
    if (!track) {
      return (
        <div className="music-detail-page">
          <div className="empty-state">Lagu tidak ditemukan.</div>
        </div>
      );
    }

    return (
      <div className="music-detail-page">
        <div className="music-detail-topbar">
          <button className="music-detail-back" onClick={onBack}>
            <ChevronLeft size={20} />
          </button>
          <div className="music-detail-user-chip">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
              alt="avatar"
            />
            <div className="music-detail-user-info">
              <span className="music-detail-user-greet">Hallo</span>
              <span className="music-detail-user-name">Valeria Noelle Serenité Claire</span>
            </div>
          </div>
        </div>

        <div className="music-detail-cover">
          <img src={track.img} alt={track.title} />
        </div>

        <div className="music-detail-track-info">
          <h1>{track.title}</h1>
          <p>{track.artist}</p>
        </div>

        <div className="music-detail-progress">
          <div className="music-detail-progress-bar">
            <div className="music-detail-progress-fill" />
          </div>
          <div className="music-detail-progress-time">
            <span>00:25</span>
            <span>-{track.duration}</span>
          </div>
        </div>

        <div className="music-detail-controls">
          <button className="music-detail-ctrl-btn"><SkipBack size={22} /></button>
          <button className="music-detail-play-btn"><Pause size={24} /></button>
          <button className="music-detail-ctrl-btn"><SkipForward size={22} /></button>
        </div>
      </div>
    );
  };

  // ---- History Page ----
  const HistoryPage = () => {
    const [activeHistTab, setActiveHistTab] = useState('Berita');

    return (
      <div className="history-page">
        <h1 className="page-heading">History</h1>
        <p className="page-sub">Riwayat tontonan dan aktivitas kamu</p>

        <div className="history-topbar">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Cari di history..." />
          </div>
          <button className="btn-danger">
            <Trash2 size={14} />
            Hapus semua
          </button>
        </div>

        <div className="tab-bar">
          {['Berita', 'Film', 'Musik'].map((t) => (
            <button
              key={t}
              className={`tab ${activeHistTab === t ? 'active' : ''}`}
              onClick={() => setActiveHistTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="history-news-list">
          {newsData.map((news) => (
            <div key={news.id} className="history-news-item">
              <img src={news.img} alt={news.desc} className="history-news-thumb" />
              <div className="history-news-title">{news.desc}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ---- Premium Page ----
  const PremiumPage = () => {
    return (
      <div className="premium-page">
        <div className="premium-hero">
          <div className="premium-crown">
            <Crown size={60} color="var(--accent)" />
          </div>
          <h1 className="premium-title">AE Premium</h1>
          <p className="premium-subtitle">Tingkatkan pengalaman hiburan Anda ke level tertinggi tanpa batas</p>
        </div>

        <div className="premium-card">
          <div className="premium-card-header">
            <div className="premium-price-tag">
              <span className="currency">Rp</span>
              <span className="amount">75.000</span>
              <span className="period">/tahun</span>
            </div>
            <h2 className="premium-plan-title">Paket Full Access</h2>
            <p className="premium-plan-desc">Akses seluruh fitur Daily Entertainment</p>
          </div>
          
          <div className="premium-features-list">
            <div className="premium-feature">
              <CheckCircle size={20} className="feature-icon" />
              <span>Akses seluruh Berita Premium & Eksklusif</span>
            </div>
            <div className="premium-feature">
              <CheckCircle size={20} className="feature-icon" />
              <span>Streaming Film kualitas 4K Ultra HD</span>
            </div>
            <div className="premium-feature">
              <CheckCircle size={20} className="feature-icon" />
              <span>Musik High-Fidelity (Lossless Audio)</span>
            </div>
            <div className="premium-feature">
              <CheckCircle size={20} className="feature-icon" />
              <span>Bebas Iklan di semua platform</span>
            </div>
            <div className="premium-feature">
              <CheckCircle size={20} className="feature-icon" />
              <span>Download konten untuk diputar offline</span>
            </div>
          </div>

          <button className="premium-buy-btn">Berlangganan Sekarang</button>
          <p className="premium-terms">Metode pembayaran tersedia: E-Wallet, Transfer Bank, Kartu Kredit.</p>
        </div>
      </div>
    );
  };

  // ---- Placeholder Page ----
  const PlaceholderPage = ({ name }) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '60vh',
        gap: '12px',
        color: 'var(--text-muted)',
      }}
    >
      <div style={{ fontSize: 48 }}>🚧</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 14 }}>Halaman ini sedang dalam pengembangan</div>
    </div>
  );

  // ---- Auth Page ----
  const AuthPage = ({ initialMode, setActiveTab }) => {
    const [mode, setMode] = useState(initialMode);
    
    useEffect(() => {
      setMode(initialMode);
    }, [initialMode]);

    return (
      <div className="auth-page">
        <div className="auth-left">
          <h1 className="auth-hero-title">
            All your<br/>
            <span>entertainment</span>,<br/>
            in one piece
          </h1>
          <p className="auth-hero-sub">
            {mode === 'login' 
              ? 'Nonton film, dengerin musik, baca berita seru, semua ada disini!' 
              : 'Buat akun sekarang dan nikmati film, musik, berita seru, dan banyak lagi setiap hari.'}
          </p>
        </div>
        <div className="auth-right">
          <div className="auth-card">
            {mode === 'login' ? (
              <>
                <div className="auth-logo-placeholder">
                  <div className="auth-logo-text">DE</div>
                  <div className="auth-logo-sub">DAILY ENTERTAINMENT</div>
                </div>
                <h2 className="auth-title">Welcome Back 👋</h2>
                <p className="auth-subtitle">Lanjut untuk melihat menikmati hiburan favoritmu</p>
                
                <div className="auth-form">
                  <div className="auth-input-group">
                    <label>Email atau Username</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">✉</span>
                      <input type="text" placeholder="Masukkan Email atau Username" />
                    </div>
                  </div>
                  <div className="auth-input-group">
                    <label>Password</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">🔒</span>
                      <input type="password" placeholder="Masukkan Password" />
                    </div>
                  </div>
                  
                  <div className="auth-form-row">
                    <label className="auth-checkbox">
                      <input type="checkbox" />
                      <span>Remember me</span>
                    </label>
                    <span className="auth-forgot">Forgot Password?</span>
                  </div>
                  
                  <button className="auth-submit-btn">Login</button>
                </div>
                
                <div className="auth-divider">
                  <span>or continue with</span>
                </div>
                
                <div className="auth-socials">
                  <button className="auth-social-btn">
                    <span style={{color: '#EA4335', fontSize: 18, fontWeight: 'bold'}}>G</span> Google
                  </button>
                  <button className="auth-social-btn">
                    <span style={{fontSize: 18}}>🍎</span> Apple
                  </button>
                </div>
                
                <p className="auth-switch">Belum punya akun? <span onClick={() => setMode('signup')}>Sign Up</span></p>
              </>
            ) : (
              <>
                <h2 className="auth-title">Create your Account</h2>
                <p className="auth-subtitle">Daftar sekarang untuk mulai menikmati hiburan favoritmu!</p>
                
                <div className="auth-form">
                  <div className="auth-input-group">
                    <label>Username</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">👤</span>
                      <input type="text" placeholder="Masukkan Username" />
                    </div>
                  </div>
                  <div className="auth-input-group">
                    <label>Email</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">✉</span>
                      <input type="email" placeholder="Masukkan Email" />
                    </div>
                  </div>
                  <div className="auth-input-group">
                    <label>Password</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">🔒</span>
                      <input type="password" placeholder="Buat Password" />
                    </div>
                  </div>
                  <div className="auth-input-group">
                    <label>Konfirmasi Password</label>
                    <div className="auth-input-wrapper">
                      <span className="auth-icon">🔒</span>
                      <input type="password" placeholder="Konfirmasi Password" />
                    </div>
                  </div>
                  
                  <div className="auth-form-row">
                    <label className="auth-checkbox">
                      <input type="checkbox" />
                      <span>Saya setuju dengan <strong>Terms of Service</strong> dan <strong>Privacy Policy</strong></span>
                    </label>
                  </div>
                  
                  <button className="auth-submit-btn">Sign Up</button>
                </div>
                
                <div className="auth-divider">
                  <span>or sign up with</span>
                </div>
                
                <div className="auth-socials">
                  <button className="auth-social-btn">
                    <span style={{color: '#EA4335', fontSize: 18, fontWeight: 'bold'}}>G</span> Google
                  </button>
                  <button className="auth-social-btn">
                    <span style={{fontSize: 18}}>🍎</span> Apple
                  </button>
                </div>
                
                <p className="auth-switch">Sudah punya akun? <span onClick={() => setMode('login')}>Login</span></p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ---- Bookmark Page ----
  const BookmarkPage = ({ bookmarks, toggleBookmark }) => {
    const [activeTab, setActiveTab] = useState('Berita');

    const savedNews = newsData.filter(n => bookmarks.has(`news-${n.id}`));
    // const savedFilms = filmData.filter(f => bookmarks.has(`film-${f.id}`)); // can add film/music later

    return (
      <div className="history-page">
        <h1 className="page-heading">Bookmarks</h1>
        <p className="page-sub">Konten favorit yang telah kamu simpan</p>

        <div className="tab-bar" style={{ marginTop: 24 }}>
          {['Berita', 'Film', 'Musik'].map((t) => (
            <button
              key={t}
              className={`tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="history-news-list">
          {activeTab === 'Berita' && savedNews.length === 0 && (
            <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>Belum ada berita yang disimpan.</div>
          )}
          {activeTab === 'Berita' && savedNews.map((news) => (
            <div key={news.id} className="history-news-item">
              <img src={news.img} alt={news.desc} className="history-news-thumb" />
              <div className="history-news-title">{news.desc}</div>
              <button 
                style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto' }}
                onClick={() => toggleBookmark(`news-${news.id}`)}
              >
                <Bookmark size={20} fill="var(--accent)" color="var(--accent)" />
              </button>
            </div>
          ))}
          {activeTab !== 'Berita' && (
            <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>Belum ada {activeTab.toLowerCase()} yang disimpan.</div>
          )}
        </div>
      </div>
    );
  };

  // ---- App Root ----
  function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Home');
    const [bookmarks, setBookmarks] = useState(new Set());
    const [selectedNews, setSelectedNews] = useState(null);
    const [selectedFilm, setSelectedFilm] = useState(null);
    const [selectedTrack, setSelectedTrack] = useState(null);
    const [previousTab, setPreviousTab] = useState('Home');

    const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
    const closeSidebar = () => setIsSidebarOpen(false);

    const openNewsDetail = (fromTab, news) => {
      setPreviousTab(fromTab);
      setSelectedNews(news);
      setSelectedFilm(null);
      setActiveTab('NewsDetail');
    };

    const openFilmDetail = (fromTab, film) => {
      setPreviousTab(fromTab);
      setSelectedFilm(film);
      setSelectedTrack(null);
      setSelectedNews(null);
      setActiveTab('FilmDetail');
    };

    const openMusicDetail = (fromTab, track) => {
      setPreviousTab(fromTab);
      setSelectedTrack(track);
      setSelectedFilm(null);
      setSelectedNews(null);
      setActiveTab('MusicDetail');
    };

    const toggleBookmark = (id) => {
      setBookmarks(prev => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
      });
    };

    const isDetailPage = activeTab === 'NewsDetail' || activeTab === 'FilmDetail' || activeTab === 'MusicDetail';

    const renderContent = () => {
      switch (activeTab) {
        case 'Home': return <HomePageContent setActiveTab={setActiveTab} bookmarks={bookmarks} toggleBookmark={toggleBookmark} openNewsDetail={openNewsDetail} openFilmDetail={openFilmDetail} />;
        case 'Berita': return <BeritaPage bookmarks={bookmarks} toggleBookmark={toggleBookmark} openNewsDetail={openNewsDetail} />;
        case 'NewsDetail': return (
          <NewsDetailPage
            news={selectedNews}
            onBack={() => setActiveTab(previousTab)}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
          />
        );
        case 'FilmDetail': return (
          <FilmDetailPage
            film={selectedFilm}
            onBack={() => setActiveTab(previousTab)}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
          />
        );
        case 'MusicDetail': return (
          <MusicDetailPage
            track={selectedTrack}
            onBack={() => setActiveTab(previousTab)}
          />
        );
        case 'Film': return <FilmPage openFilmDetail={openFilmDetail} />;
        case 'Musik': return <MusicPage openMusicDetail={openMusicDetail} />;
        case 'History': return <HistoryPage />;
        case 'Bookmark':
          return <BookmarkPage bookmarks={bookmarks} toggleBookmark={toggleBookmark} />;
        case 'Premium':
          return <PremiumPage />;
        case 'Login': return <AuthPage initialMode="login" setActiveTab={setActiveTab} />;
        case 'SignUp': return <AuthPage initialMode="signup" setActiveTab={setActiveTab} />;
        default: return <PlaceholderPage name={activeTab} />;
      }
    };

    return (
      <div className="app-container">
        <div
          className={`overlay ${isSidebarOpen ? 'visible' : ''}`}
          onClick={closeSidebar}
        />
        <Sidebar
          isOpen={isSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onClose={closeSidebar}
        />
        <div className={`main-wrapper ${isSidebarOpen ? 'shifted' : ''}`}>
          {!isDetailPage && (
            <Header toggleSidebar={toggleSidebar} isHistory={activeTab === 'History'} activeTab={activeTab} setActiveTab={setActiveTab} />
          )}
          <div className={`content-area ${activeTab !== 'Home' || isDetailPage ? 'with-padding' : ''}`}>
            {renderContent()}
          </div>
        </div>
      </div>
    );
  }

  export default App;

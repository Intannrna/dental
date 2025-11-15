'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar({ userName = "" }) {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleNavigate = (path: string) => {
    setShowDropdown(false);
    setShowNotifications(false);
    router.push(path);
  };

  /* === NOTIFIKASI KHUSUS PERAWAT === */
  const notifications = [
    {
      title: "Pasien Masuk Antrian",
      message: "Pasien Siti Aminah baru saja mengambil nomor antrian",
      time: "3 menit yang lalu",
    },
    {
      title: "Perlu Persiapan Alat",
      message: "Ruangan 2 membutuhkan peralatan steril tambahan",
      time: "20 menit yang lalu",
    },
    {
      title: "Ruangan Siap",
      message: "Ruangan 1 sudah selesai disterilkan",
      time: "1 jam yang lalu",
    },
  ];

  return (
    <>
      {/* CDN */}
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css"
        rel="stylesheet"
      />

      <style>{`
        .navbar-pink {
          background: linear-gradient(90deg, #ec4899 0%, #f43f5e 100%);
          padding: 0.75rem 2rem;
          box-shadow: 0 2px 8px rgba(236, 72, 153, 0.3);
          z-index: 999;
        }

        .navbar-brand-custom {
          color: white !important;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .search-box {
          background: rgba(255, 255, 255, 0.95);
          border: none;
          border-radius: 25px;
          padding: 0.5rem 1.5rem;
          width: 370px;
          font-size: 0.9rem;
        }

        .btn-icon {
          background: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          transform: scale(1.05);
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }

        /* DROPDOWN NOTIF */
        .notif-dropdown {
          position: absolute;
          right: 0;
          top: 100%;
          margin-top: 0.75rem;
          background: white;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
          width: 350px;
          z-index: 1000;
          max-height: 400px;
          overflow-y: auto;
          animation: fadeIn 0.15s ease-in-out;
        }

        .notif-item:hover {
          background: #fdf2f8;
        }

        /* PROFILE MENU */
        .dropdown-custom {
          position: absolute;
          right: 0;
          top: 100%;
          margin-top: 0.5rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
          overflow: hidden;
          min-width: 190px;
          z-index: 1000;
          animation: fadeIn 0.15s ease-in-out;
        }

        .dropdown-custom a {
          padding: 12px 16px;
          display: flex;
          gap: 10px;
          align-items: center;
          font-size: 0.95rem;
          cursor: pointer;
          color: #444;
          text-decoration: none;
          transition: background 0.2s;
        }

        .dropdown-custom a:hover {
          background: #fdf2f8;
          color: #ec4899 !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <nav className="navbar-pink">
        <div className="d-flex justify-content-between align-items-center w-100">

          {/* === LOGO — arahkan ke Dashboard Perawat === */}
          <div
            className="d-flex align-items-center gap-3"
            style={{ cursor: "pointer" }}
            onClick={() => handleNavigate('/dashboard/perawat/main')}
          >
            <div className="bg-white p-2 rounded-3">
              <i className="bi bi-heart-pulse-fill text-danger fs-4"></i>
            </div>
            <div>
              <div className="navbar-brand-custom">RoxyDental</div>
              <small className="text-white opacity-75">Panel Perawat</small>
            </div>
          </div>

          {/* === SEARCH + BUTTONS === */}
          <div className="d-flex align-items-center gap-3">

            {/* Search Bar */}
            <div className="d-none d-md-block">
              <input
                type="search"
                className="search-box"
                placeholder="Cari pasien..."
              />
            </div>

            {/* Notifikasi */}
            <div className="position-relative">
              <button
                className="btn-icon"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <i className="bi bi-bell-fill text-danger"></i>
              </button>

              {showNotifications && (
                <div className="notif-dropdown">
                  <div className="p-3 fw-bold border-bottom">
                    Notifikasi Perawat
                  </div>

                  {notifications.map((n, idx) => (
                    <div key={idx} className="notif-item p-3 border-bottom">
                      <div className="fw-semibold text-danger">{n.title}</div>
                      <div className="small">{n.message}</div>
                      <div className="text-muted small mt-1">{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown Profile */}
            <div className="position-relative">
              <button
                className="btn btn-light rounded-pill px-3 py-2 d-flex align-items-center gap-2"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <i className="bi bi-person-circle"></i>
                <span className="d-none d-lg-inline">Halo, {userName}</span>
                <i className="bi bi-chevron-down small"></i>
              </button>

               {showDropdown && (
                <div className="dropdown-custom">
                  <a onClick={() => handleNavigate('/dashboard/perawat/main')}>
                    <i className="bi bi-house-door"></i> Dashboard
                  </a>
                  <a onClick={() => handleNavigate('/dashboard/perawat/profil')}>
                    <i className="bi bi-person"></i> Profil
                  </a>
                  <a onClick={() => handleNavigate('/dashboard/perawat/analisis')}>
                    <i className="bi bi-bar-chart-line"></i> Analisis
                  </a>
                  <a onClick={() => handleNavigate('/dashboard/perawat/prediksi')}>
                    <i className="bi bi-graph-up"></i> Prediksi
                  </a>
                  <a onClick={() => handleNavigate('/dashboard/perawat/pasien/antrian')}>
                    <i className="bi bi-people"></i> Data Pasien
                  </a>
                  <a onClick={() => handleNavigate('/dashboard/perawat/settings')}>
                    <i className="bi bi-sliders"></i> Pengaturan
                  </a>

                  <hr />

                  <a className="text-danger" onClick={() => handleNavigate('/login')}>
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </a>

                </div>
              )}
            </div>

          </div>
        </div>
      </nav>
    </>
  );
}

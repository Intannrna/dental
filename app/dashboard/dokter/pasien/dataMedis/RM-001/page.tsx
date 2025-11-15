'use client';

import Navbar from '@/app/components/Navbar';
import { useRouter } from 'next/navigation';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './rekammedis.css';

export default function DetailRekamMedis() {
  const router = useRouter();

  // Contoh data pasien
  const pasien = {
    id: 'RM-001',
    noId: '008-009977',
    nama: 'Adil Kasun Sweger',
    umur: '35 tahun',
    jenisKelamin: 'Laki-laki',
    tanggalLahir: '15 Mei 1990',
    alamat: 'Jl. Merdeka No. 123, Jakarta Selatan',
    telepon: '+62 812-3456-7890',
    email: 'adil.kasun@email.com',
    golDarah: 'A+',
    alergi: 'Penisilin, Kacang',
    cabang: 'Sozo Dental Tebet',
    dokter: 'dr. Sarah Aminah',
    tanggalKunjungan: '17 Juli 2025',
    tindakan: 'Scaling Class 1',
    diagnosis: 'Kalkulus supragingiva',
    keluhan: 'Pasien mengeluhkan adanya karang gigi dan gusi berdarah saat menyikat gigi',
    hasil: 'Terlihat kalkulus supragingiva pada regio anterior rahang bawah dan atas. Gingiva terlihat meradang dengan warna kemerahan.',
    rencana: 'Scaling dan pembersihan menyeluruh, edukasi kebersihan mulut',
    obat: [
      { nama: 'Chlorhexidine Mouthwash 0.2%', dosis: '2x sehari', durasi: '7 hari' },
      { nama: 'Asam Mefenamat 500mg', dosis: '3x1 tablet', durasi: '3 hari jika nyeri' }
    ],
    riwayat: [
      { tanggal: '17 Juli 2025', dokter: 'dr. Sarah Aminah', diagnosis: 'Kalkulus supragingiva', tindakan: 'Scaling Class 1' },
      { tanggal: '20 Januari 2025', dokter: 'dr. Sarah Aminah', diagnosis: 'Pemeriksaan rutin', tindakan: 'Konsultasi' },
      { tanggal: '15 Juli 2024', dokter: 'dr. Budi Santoso', diagnosis: 'Karies dentin', tindakan: 'Tambal Gigi' }
    ]
  };

  const downloadPDF = () => {
    const doc = new jsPDF('p', 'pt', 'a4');
    doc.setFontSize(16);
    doc.setTextColor('#d12f6f');
    doc.text('Detail Rekam Medis Pasien', 40, 40);

    const startY = 60;

    // Tabel Informasi Pasien
    autoTable(doc, {
      head: [['Label', 'Informasi']],
      body: [
        ['No. RM', pasien.id],
        ['No. ID', pasien.noId],
        ['Nama', pasien.nama],
        ['Umur', pasien.umur],
        ['Jenis Kelamin', pasien.jenisKelamin],
        ['Tanggal Lahir', pasien.tanggalLahir],
        ['Alamat', pasien.alamat],
        ['Telepon', pasien.telepon],
        ['Email', pasien.email],
        ['Gol. Darah', pasien.golDarah],
        ['Alergi', pasien.alergi],
      ],
      startY,
      theme: 'grid',
      headStyles: { fillColor: [209, 47, 111], textColor: 255 },
      bodyStyles: { fontSize: 10 }
    });

    let lastY = (doc as any).lastAutoTable.finalY + 20;

    // Informasi Kunjungan
    autoTable(doc, {
      head: [['Informasi Kunjungan']],
      body: [
        ['No. ID', pasien.noId],
        ['Tanggal Kunjungan', pasien.tanggalKunjungan],
        ['Dokter Pemeriksa', pasien.dokter],
        ['Cabang', pasien.cabang],
        ['Tindakan', pasien.tindakan],
        ['Diagnosis', pasien.diagnosis]
      ],
      startY: lastY,
      theme: 'grid',
      headStyles: { fillColor: [255, 105, 180], textColor: 255 },
      bodyStyles: { fontSize: 10 }
    });

    lastY = (doc as any).lastAutoTable.finalY + 20;

    // Detail Pemeriksaan
    doc.setFontSize(14);
    doc.setTextColor('#d12f6f');
    doc.text('Detail Pemeriksaan', 40, lastY);
    doc.setFontSize(11);
    doc.setTextColor(0);

    const wrapText = (text: string, y: number, margin = 14) => {
      const lines = doc.splitTextToSize(text, 480);
      doc.text(lines, 60, y);
      return y + lines.length * margin;
    }

    let yDetail = lastY + 20;

    // Keluhan Utama
    doc.setFont(undefined, 'bold');
    doc.text('Keluhan Utama:', 40, yDetail);
    doc.setFont(undefined, 'normal');
    yDetail = wrapText(pasien.keluhan, yDetail + 14) + 10;

    // Hasil Pemeriksaan Fisik
    doc.setFont(undefined, 'bold');
    doc.text('Hasil Pemeriksaan Fisik:', 40, yDetail);
    doc.setFont(undefined, 'normal');
    yDetail = wrapText(pasien.hasil, yDetail + 14) + 10;

    // Rencana Perawatan
    doc.setFont(undefined, 'bold');
    doc.text('Rencana Perawatan:', 40, yDetail);
    doc.setFont(undefined, 'normal');
    yDetail = wrapText(pasien.rencana, yDetail + 14) + 10;

    // Obat
    autoTable(doc, {
      head: [['Obat', 'Dosis', 'Durasi']],
      body: pasien.obat.map(o => [o.nama, o.dosis, o.durasi]),
      startY: yDetail,
      theme: 'grid',
      headStyles: { fillColor: [255, 182, 193], textColor: 0 },
      bodyStyles: { fontSize: 10 }
    });

    lastY = (doc as any).lastAutoTable.finalY + 20;

    // Riwayat Kunjungan
    autoTable(doc, {
      head: [['Tanggal', 'Dokter', 'Diagnosis', 'Tindakan']],
      body: pasien.riwayat.map(r => [r.tanggal, r.dokter, r.diagnosis, r.tindakan]),
      startY: lastY,
      theme: 'grid',
      headStyles: { fillColor: [255, 105, 180], textColor: 255 },
      bodyStyles: { fontSize: 10 }
    });

    doc.save(`RekamMedis_${pasien.id}.pdf`);
  };

  return (
    <div className="rekam-page">
      <Navbar />
      <div className="header-bar">
        <h2>Detail Rekam Medis Pasien</h2>
        <div className="header-actions">
         <button 
            onClick={() => router.push('/dashboard/dokter/pasien/rekam-medis')} 
            className="btn-back"
          >
            Kembali
          </button>

          <button onClick={downloadPDF} className="btn-download">Unduh PDF</button>
        </div>
      </div>

      <div className="container-rekam">
        <div className="left-column">
          <div className="card info-card">
            <h4 className="card-title">Informasi Pasien</h4>
            {Object.entries({
              'No. RM': pasien.id,
              'Nama': pasien.nama,
              'Umur': pasien.umur,
              'Jenis Kelamin': pasien.jenisKelamin,
              'Tanggal Lahir': pasien.tanggalLahir,
              'Alamat': pasien.alamat,
              'Telepon': pasien.telepon,
              'Email': pasien.email,
              'Golongan Darah': pasien.golDarah,
              'Alergi': pasien.alergi
            }).map(([label, value]) => (
              <div key={label} className="info-item">
                <span className="label">{label}</span>
                <span className="value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="right-column">
          <div className="card visit-card">
            <h4 className="card-title">Informasi Kunjungan</h4>
            <div className="row-info">
              {Object.entries({
                'No. ID': pasien.noId,
                'Tanggal Kunjungan': pasien.tanggalKunjungan,
                'Dokter Pemeriksa': pasien.dokter,
                'Cabang': pasien.cabang,
                'Tindakan': pasien.tindakan,
                'Diagnosis': pasien.diagnosis
              }).map(([label, value]) => (
                <div key={label}>
                  <p className="label">{label}</p>
                  <p className="value">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card detail-card">
            <h4 className="card-title">Detail Pemeriksaan</h4>
            <h5 className="sub">Keluhan Utama</h5>
            <p>{pasien.keluhan}</p>
            <h5 className="sub">Hasil Pemeriksaan Fisik</h5>
            <p>{pasien.hasil}</p>
            <h5 className="sub">Rencana Perawatan</h5>
            <p>{pasien.rencana}</p>
          </div>

          <div className="card obat-card">
            <h4 className="card-title">Obat yang Diberikan</h4>
            {pasien.obat.map((o, i) => (
              <div key={i} className="medicine">
                <strong>{o.nama}</strong>
                <p>Dosis: {o.dosis}</p>
                <p>Durasi: {o.durasi}</p>
              </div>
            ))}
          </div>

          <div className="card riwayat-card">
            <h4 className="card-title">Riwayat Kunjungan</h4>
            {pasien.riwayat.map((r, i) => (
              <div key={i} className="history-item">
                <p className="history-date">{r.tanggal}</p>
                <p>{r.dokter} • {r.diagnosis}</p>
                <p>Tindakan: {r.tindakan}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="footer">© 2025 RoxyDental. Platform untuk kesehatan gigi dan mulut.</footer>
    </div>
  );
}

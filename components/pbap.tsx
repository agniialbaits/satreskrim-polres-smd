import { div } from "framer-motion/client"

export default function PBAP() {
    return (
      <div>
        <section
          id="PBAP"
          className="w-full min-h-screen bg-gradient-to-b from-red-700 text-white  px-6"
        >
          <div className=" max-w-7xl mx-auto px-6 md:px-12">
            {/* Judul Utama */}
            <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-20 pt-30 text-center">
              PEMBUATAN BAP
            </h1>

            {/* Garis Atas */}
            <div className="border-t-3 border-white w-full my-15 mb-20"></div>

            {/* Subjudul */}
            <h2 className="text-3xl md:text-3xl font-bold mb-10">
              KEHILANGAN STNK
            </h2>

            {/* Deskripsi */}
            <p className="text-justify text-xl md:text-2xl leading-relaxed mb-15">
              Pelayanan BAP Kehilangan STNK merupakan layanan yang diberikan
              kepada masyarakat yang mengalami kehilangan Surat Tanda Nomor
              Kendaraan. Melalui layanan ini, kepolisian akan membuat Berita
              Acara Pemeriksaan (BAP) sebagai bukti resmi kehilangan yang sah.
              Dokumen tersebut menjadi syarat penting dalam proses penerbitan
              STNK pengganti, sehingga kepemilikan kendaraan tetap tercatat
              dengan legal dan masyarakat memperoleh kepastian hukum serta
              kemudahan dalam pengurusan administrasi.
            </p>

            {/* Persyaratan */}
            <h3 className="text-2xl md:text-3xl font-bold mb-10">
              Persyaratan
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed mb-0">
              1. Surat Keterangan Tanda Lapor Kehilangan BPKB Dari SPKT Polres Sumedang. <br />
              2. Cek Fisik Kendaraan Dari Samsat Sumedang.
              <br />
              3. Fotokopi BPKB (Apabila Tidak Ada Keterangan Penjaminan).
              <br /> 4. Fotokopi Kwitansi/Resi Pemasangan Iklan Dan Kliping
              Hasil Iklan.
              <br /> 5. Surat Keterangan Tilang Dari Minlantas POlres Sumedang.
              <br /> 6. Surat Keterangan Dari Minlaka Polres Sumedang.
            </p>

            {/* Garis Bawah */}
            <div className="border-t-3 border-white w-full my-15 mb-20"></div>
          </div>
        </section>

        <section id="hilang-bpkb">
          <div className=" max-w-7xl mx-auto px-6 md:px-12">
            {/* Subjudul */}
            <h2 className="text-3xl md:text-3xl font-bold mt-10 mb-10">
              KEHILANGAN BPKB
            </h2>

            {/* Deskripsi */}
            <p className="text-justify text-xl md:text-2xl leading-relaxed mb-15">
              Pelayanan BAP Kehilangan BPKB merupakan layanan yang diberikan
              kepada masyarakat yang mengalami kehilangan Buku Pemilik Kendaraan
              Bermotor (BPKB). Melalui layanan ini, pemohon akan dibuatkan
              Berita Acara Pemeriksaan (BAP) sebagai bukti resmi bahwa BPKB
              benar-benar hilang. Dokumen tersebut menjadi syarat utama dalam
              proses penerbitan BPKB pengganti di kepolisian. Dengan adanya
              pelayanan ini, masyarakat mendapatkan kepastian hukum serta
              kemudahan dalam mengurus kembali dokumen kepemilikan kendaraannya.
            </p>

            {/* Persyaratan */}
            <h3 className="text-2xl md:text-3xl font-bold mb-10">
              Persyaratan
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed mb-0">
              1. Surat Keterangan Tanda Lapor Kehilangan BPKB Dari SPKT Polres Sumedang. <br />{" "}
              2. Fotokopi BPKB (Jika Tidak Ada, Minta Ke Samsat Di Bagian
              Arsip).
              <br />
              3. Fotokopi STNK Pelapor/Pemilik Kendaraan.
              <br /> 4. Fotokopi KTP dan KK Pelapor/Pemilik Kendaraan.
              <br /> 5. Surat Pernyataan Hilang BPKB Dari Pemilik Kendaraan
              (Bermaterai Rp10.000).
              <br /> 6. Surat Pernyataan Hilang Faktur Dari Pemilik Kendaraan
              (Bermaterai Rp10.000).
              <br /> 7. Fotokopi Kwitansi/Resi Pemasangan Iklan Dan Kliping
              Hasil Iklan.
              <br /> 8. BAP Tidak Dapat Diwakilkan Dan Harus Datang Langsung Ke
              Kantor Satreskrim Polres Sumedang.
              <br /> 9. Apabila BPKB Hilang Diluar Wilayah Hukum Polres
              Sumedang, Maka Surat Keterangan Tanda Lapor Hilang Dan BAP Harus
              Berasal Dari Kepolisian Setempat.
            </p>

            {/* Garis Bawah */}
            <div className="border-t-3 border-white w-full my-15 mt-20 mb-20"></div>
          </div>
        </section>



        <section id="hilang-sertif">
          <div className=" max-w-7xl mx-auto px-6 md:px-12">
            {/* Subjudul */}
            <h2 className="text-3xl md:text-3xl font-bold mt-10 mb-10">
              KEHILANGAN SERTIFIKAT
            </h2>

            {/* Deskripsi */}
            <p className="text-justify text-xl md:text-2xl leading-relaxed mb-15">
              Pelayanan BAP Kehilangan Sertifikat diberikan kepada masyarakat
              yang mengalami kehilangan dokumen penting berupa sertifikat,
              seperti sertifikat tanah atau dokumen resmi lainnya. Melalui
              layanan ini, kepolisian akan membuat Berita Acara Pemeriksaan
              (BAP) sebagai bukti sah atas laporan kehilangan. Dokumen tersebut
              menjadi dasar hukum yang dibutuhkan untuk proses penerbitan
              sertifikat pengganti di instansi terkait. Dengan adanya pelayanan
              ini, masyarakat memperoleh kepastian hukum serta kemudahan dalam
              mengurus kembali dokumen kepemilikannya yang hilang.
            </p>

            {/* Persyaratan */}
            <h3 className="text-2xl md:text-3xl font-bold mb-10">
              Persyaratan
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed mb-0">
              1. Surat Keterangan Tanda Lapor Kehilangan Sertifikat Dari SPKT Polres Sumedang. <br />{" "}
              2. SKPT Dari BPN Sumedang.
              <br />
              3. Fotokopi Sertifikat.
              <br /> 4. Surat Keterangan Ahli Waris (Bermaterai Rp10.000).
              <br /> 5. Fotokopi KTP Pelapor, Pemilik, Saksi, Dan Ahli Waris.
              <br /> 6. Surat Kuasa.
              <br /> 7. Surat Keterangan Dari Bank (Minimal 2).
              <br /> 8. Surat Kronologis Kehilangan.
              <br /> 9. Surat Pernyataan Sertifikat Tidak Dijaminakan Maupun Bersengketa Dengan Pihak Manapun (Bermaterai Rp10.000).
            </p>

            {/* Garis Bawah */}
            <div className="border-t-3 border-white w-full my-15 mt-20 mb-20"></div>
          </div>
        </section>
      </div>
    );
}
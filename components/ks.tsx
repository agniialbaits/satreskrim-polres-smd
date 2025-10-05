export default function KS() {
    return (
      <section className="w-full min-h-screen bg-gradient-to-b from-black to-red-700 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto  px-6 md:px-12 text-center">
          {/* Judul */}
          <h2 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-20 pt-30 text-center">
            KEHILANGAN SERTIFIKAT
          </h2>

          {/* Deskripsi */}
          <p className="text-start text-xl md:text-xl leading-relaxed mb-15">
            Pelayanan BAP Kehilangan Sertifikat diberikan kepada masyarakat yang
            mengalami kehilangan dokumen penting berupa sertifikat, seperti
            sertifikat tanah atau dokumen resmi lainnya. Melalui layanan ini,
            kepolisian akan membuat Berita Acara Pemeriksaan (BAP) sebagai bukti
            sah atas laporan kehilangan. Dokumen tersebut menjadi dasar hukum
            yang dibutuhkan untuk proses penerbitan sertifikat pengganti di
            instansi terkait. Dengan adanya pelayanan ini, masyarakat memperoleh
            kepastian hukum serta kemudahan dalam mengurus kembali dokumen
            kepemilikannya yang hilang.
          </p>

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-stretch text-white ">
            {/* PERSYARATAN */}
            <div className="max-w-3xl md:w-1/2 md:pr-16 text-justify mb-10 md:mb-0">
              <h2 className="text-3xl font-bold mb-10 text-start">
                PERSYARATAN
              </h2>
              <p className="text-xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                malesuada gravida nisi, sit amet pretium ligula mattis et.
              </p>
            </div>

            {/* Garis pemisah */}
            <div className="hidden md:block w-[3px] bg-white mx-12 self-stretch"></div>

            {/* PROSEDUR */}
            <div className="max-w-3xl md:w-1/2 md:pl-16 text-justify">
              <h2 className="text-3xl font-bold mb-10 text-start">PROSEDUR</h2>
              <p className="text-xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                malesuada gravida nisi, sit amet pretium ligula mattis et.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
}
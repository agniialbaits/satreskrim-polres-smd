export default function PPP() {
    return (
      <section
        className="min-h-screen w-full bg-gradient-to-b from-black to-red-700"
        id="PPP"
      >
        <div className="py-10 max-w-7xl mx-auto px-6 md:px-12 text-white">
          {/* Judul */}
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-20 pt-30 text-center">
            PELAYANAN PERKARA PIDANA
          </h1>
          <div className="text-start">
            {/* Deskripsi */}
            <p className=" md:text-2xl text-justify mt-0 max-w-7xl text-xl leading-relaxed">
              Pelayanan perkara pidana adalah layanan kepolisian yang diberikan
              kepada masyarakat dalam penanganan kasus tindak pidana, mulai dari
              penerimaan laporan atau pengaduan, proses penyelidikan dan
              penyidikan, hingga penyerahan perkara ke kejaksaan. Melalui
              pelayanan ini, setiap laporan masyarakat akan ditindaklanjuti
              sesuai prosedur hukum, dengan tujuan memberikan kepastian hukum,
              perlindungan, serta rasa keadilan bagi para pihak yang terlibat
              dalam perkara pidana.
            </p>
          </div>

          {/* Garis */}
          <div className="border-t-3 border-white w-full my-15 mb-20"></div>

          {/* Subjudul */}
          <h2 className="text-3xl mb-15 font-bold text-center">Prosedur</h2>

          {/* Kotak Prosedur */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Step 1 */}
            <div className="flex items-center gap-4">
              <div className=" md:text-2xl leading-relaxed text-justify bg-red-700 border-2 border-white rounded-xl text-xl px-6 py-4 shadow-md">
                Penerimaan Laporan
              </div>
              <div className="bg-white text-red-700 font-bold rounded-full p-2">
                ➤
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-4">
              <div className=" md:text-2xl leading-relaxed text-justify bg-red-700 border-2 border-white rounded-xl text-xl px-6 py-4 shadow-md">
                Penyelidikan
              </div>
              <div className="bg-white text-red-700 font-bold rounded-full p-2">
                ➤
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-4">
              <div className=" md:text-2xl leading-relaxed text-justify bg-red-700 border-2 border-white rounded-xl text-xl px-6 py-4 shadow-md">
                Penyidikan
              </div>
              <div className="bg-white text-red-700 font-bold rounded-full p-2">
                ➤
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-center gap-4">
              <div className=" md:text-2xl leading-relaxed text-justify bg-red-700 border-2 border-white rounded-xl text-xl px-6 py-4 shadow-md">
                Penyelesaian Perkara
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}
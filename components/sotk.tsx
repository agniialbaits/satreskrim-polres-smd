import Image from "next/image";

export default function SOTK() {
    return (
      <div>
        <section
          id="sotk"
          className="bg-gradient-to-b from-red-700 to-black mb-0 py-0"
        >
          <div className="max-w-7xl mx-auto  px-6 md:px-12 text-center md:text-left">
            {/* Judul */}
            <h2 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-20 pt-30 text-center">
              SUSUNAN ORGANISASI DAN <br /> TATA KERJA
            </h2>

            {/* Garis */}
            <div className="border-t-3 border-white w-full my-15 mb-20"></div>

            {/* Konten */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-15">
              {/* Foto */}
              {/*<div className="relative w-56 md:w-72">
                <img
                  src="\akp-jiyong.png"
                  alt="Kasat Reskrim"
                  className="w-full h-auto object-cover"
                />
                <div className="bg-white text-black text-center font-bold text-sm px-5 py-1 mt-0">
                  AKP JIYONG KIM
                </div>
              </div> */}

              {/* Text */}
              <div className="flex-1 text-white text-start">
                <h3 className="text-3xl font-bold mb-2">KASAT</h3>
                <h3 className="text-3xl font-bold mb-5">RESKRIM</h3>
                <p className="text-xl md:text-2xl leading-relaxed text-justify">
                  Kasat Reskrim adalah Kepala Satuan Reserse Kriminal pada
                  tingkat Polres. Ia bertugas memimpin dan mengendalikan
                  penyelidikan serta penyidikan terhadap tindak pidana di
                  wilayah hukumnya. Kasat Reskrim juga mengatur strategi
                  penegakan hukum, mengawasi kinerja penyidik, dan menangani
                  perkara menonjol. Selain itu, perannya penting sebagai
                  penghubung antara penyidik, pimpinan kepolisian, dan instansi
                  terkait. Jabatan ini memiliki tanggung jawab besar dalam
                  menjaga profesionalitas dan transparansi penegakan hukum.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-black text-white py-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          {/* Garis atas */}
          <div className="border-t-3 border-white w-full my-15 mb-20"></div>

          <div className="flex-1 text-white text-start">
            {/* Text Section */}
            <div className=" text-start">
              <h2 className="text-3xl font-bold mb-2">KBO</h2>
              <h2 className="text-3xl font-bold mb-5">RESKRIM</h2>
              <p className="text-xl md:text-2xl leading-relaxed text-justify">
                KBO Reskrim adalah Kepala Bagian Operasional pada Satuan Reserse
                Kriminal di tingkat Polres. Jabatan ini berfungsi membantu Kasat
                Reskrim dalam mengoordinasikan kegiatan operasional,
                administrasi, serta pengawasan penyidikan tindak pidana. KBO
                Reskrim juga bertugas mengendalikan perencanaan kerja, pembagian
                tugas, dan pelaporan hasil kegiatan anggota. Selain itu, ia
                menjadi penghubung dalam koordinasi antara unit-unit reskrim
                agar setiap perkara berjalan sesuai prosedur. Dengan perannya,
                KBO Reskrim memastikan seluruh kegiatan operasional Satreskrim
                terlaksana secara efektif dan terarah.
              </p>
            </div>

            {/* Image Section */}
            {/*<div className="relative w-56 md:w-72">
              <img
                src="/akp-jiyong.png"
                alt="AKP JIYONG P"
                className="w-full h-auto object-contain"
              />
              <div className="bg-white text-black font-bold text-sm px-5 py-1 mt-0">
                AKP JIYONG KIM
              </div>
            </div>*/}
          </div>

          {/* Garis bawah */}
          <div className="border-t-3 border-white w-full my-15 mt-20 mb-20"></div>
        </section>

        <section className="bg-black py-0">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-stretch text-white px-10">
            <div className="max-w-3xl md:w-1/2 md:pr-16 text-justify mb-10 md:mb-0">
              <h2 className="text-3xl font-bold mb-10 text-start">
                UNIT I<br />
                RESUM
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed text-justify">
                Unit Reserse Umum menangani tindak pidana khusus sesuai
                bidangnya. Jatanras fokus pada kasus kejahatan jalanan dan
                kekerasan, seperti pencurian, perampokan, hingga penganiayaan.
                Ranmor menangani tindak pidana yang berkaitan dengan kendaraan
                bermotor, terutama pencurian dan penggelapan. Harda bertugas
                mengusut perkara yang menyangkut kepemilikan tanah, bangunan,
                maupun harta benda lainnya.
              </p>
            </div>

            {/* Garis pemisah */}
            <div className="hidden md:block w-[3px] bg-white mx-12 self-stretch"></div>

            <div className="max-w-3xl md:w-1/2 md:pl-16 text-justify">
              <h2 className="text-3xl font-bold mb-10 text-start">
                UNIT II
                <br />
                TIPIDTER
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed text-justify">
                Unit Tindak Pidana Tertentu menangani kasus-kasus khusus di luar
                kejahatan konvensional. Fokus utamanya adalah tindak pidana di
                bidang lingkungan, perdagangan, perikanan, perlindungan
                konsumen, serta undang-undang khusus lainnya. Unit ini berperan
                menjaga kepentingan masyarakat luas melalui penegakan hukum yang
                profesional.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-black py-30">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-stretch text-white px-10">
            <div className="max-w-3xl md:w-1/2 md:pr-16 text-justify mb-10 md:mb-0">
              <h2 className="text-3xl font-bold mb-10 text-start">
                UNIT III <br />
                TIPIDKOR
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed text-justify">
                Unit Tindak Pidana Korupsi menangani perkara korupsi yang
                merugikan keuangan negara atau daerah. Tugasnya meliputi
                penyelidikan, penyidikan, hingga pelimpahan perkara ke
                kejaksaan. Dengan perannya, unit ini mendukung pemberantasan
                korupsi secara tegas, transparan, dan akuntabel.
              </p>
            </div>

            {/* Garis pemisah */}
            <div className="hidden md:block w-[3px] bg-white mx-12 self-stretch"></div>

            {/* MISI */}
            <div className="max-w-3xl md:w-1/2 md:pl-16 text-justify">
              <h2 className="text-3xl font-bold mb-10 text-start">
                UNIT IV <br />
                PPA
              </h2>
              <p className="text-xl md:text-2xl leading-relaxed text-justify">
                Unit Perlindungan Perempuan dan Anak fokus pada penanganan
                perkara yang melibatkan perempuan dan anak, baik sebagai korban
                maupun pelaku. Kasus yang ditangani antara lain kekerasan dalam
                rumah tangga, pelecehan seksual, perdagangan orang, hingga
                penelantaran anak. Unit ini mengedepankan pendekatan humanis
                serta bekerja sama dengan instansi terkait untuk melindungi hak
                dan pemulihan korban.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
}
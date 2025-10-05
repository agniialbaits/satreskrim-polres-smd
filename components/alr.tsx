import Image from "next/image";

export default function ALR() {
    return (
      <div>
        <section id="alr" className=" bg-red-700 py-16">
          <div className="max-w-7xl mx-auto  px-6  text-center  md:text-left">
            <h2 className="pt-20 text-4xl md:text-6xl font-bold text-yellow-400 mb-25 text-center">
              ARTI LOGO RESERSE
            </h2>
            <div className="mx-auto   flex flex-col md:flex-row items-center md:items-start gap-20">
              {/* Logo */}
              <div className="flex-shrink-0 w-56 md:w-72">
                <img
                  src="/logo-bareskrim.png"
                  alt="Logo Bareskrim"
                  className="w-full h-auto"
                />
              </div>

              <div className="text-white">
                {/* Poin 1 */}
                <div className="mb-6">
                  {/*<h3 className="text-3xl text-start font-bold mb-2">
                  MAKNA LAMBANG
                </h3>*/}
                  <p className="md:text-2xl leading-relaxed text-justify text-xl  mb-15">
                    Lambang fungsi Reserse merupakan perwujudan dari komitemen
                    dalam melaksanakan tugas pokok, fungsi dan peranannya dalam
                    menciptakan dan memelihara kamtibmas, menegakkan hukum serta
                    memberikan perlindungan, penganyoman dan pelayanan kepada
                    masyarakat, sebagaimana tertuang dalam Undang-Undang Nomor 2
                    Tahun 2002 tentang Kepolisian Negara Republik Indonesia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*<section >
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-stretch text-white px-10">
                  <div className="max-w-3xl md:w-1/2 md:pr-16 text-justify mb-10 md:mb-0">
                    <h2 className="text-3xl font-bold mb-10 text-start">
                      MAKNA WARNA HITAM
                    </h2>
                    <p className="text-xl md:text-2xl leading-relaxed text-justify">
                      Unit Reserse Umum menangani tindak pidana khusus sesuai
                      bidangnya. Jatanras fokus pada kasus kejahatan jalanan dan
                      kekerasan, seperti pencurian, perampokan, hingga
                      penganiayaan. Ranmor menangani tindak pidana yang
                      berkaitan dengan kendaraan bermotor, terutama pencurian
                      dan penggelapan. Harda bertugas mengusut perkara yang
                      menyangkut kepemilikan tanah, bangunan, maupun harta benda
                      lainnya.
                    </p>
                  </div>

                  <div className="hidden md:block w-[3px] bg-white mx-12 self-stretch"></div>

                  <div className="max-w-3xl md:w-1/2 md:pl-16 text-justify">
                    <h2 className="text-3xl font-bold mb-10 text-start">
                      MAKNA WARNA KUNING
                    </h2>
                    <p className="text-xl md:text-2xl leading-relaxed text-justify">
                      Kebijaksanaan dan kebesaran jiwa Reserse beserta unsur-unsur
                  pelaksanaannya dalam menghadapi tiap persoalan yang menjadi
                  tugasnya tanpa mengabakan kewaspadaan.
                    </p>
                  </div>
                </div>
              </section>
*/}
      </div>
    );
}
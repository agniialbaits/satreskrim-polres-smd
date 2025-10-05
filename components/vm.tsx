export default function VM() {
  return (
    <section
      id="vm"
      className="bg-gradient-to-b from-black to-red-700 py-48 min-h-[500px]"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center  text-white px-10">
        {/* VISI */}
        <div className="max-w-3xl md:w-1/2 md:pr-16 text-justify mb-10 md:mb-0">
          <h2 className="text-3xl font-bold mb-10 text-start">VISI</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-justify">
            Satreskrim Polres Sumedang berkomitmen memberikan pelayanan masyarakat secara profesional dan akuntabel guna mewujudkan reformasi birokrasi Polri. 
          </p>
        </div>

        {/* Garis pemisah */}
        <div className="hidden md:block w-[3px] bg-white mx-12 self-stretch"></div>

        {/* MISI */}
        <div className="max-w-3xl md:w-1/2 md:pl-16 text-justify">
          <h2 className="text-3xl font-bold mb-10 text-start">MISI</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-justify">
            1. Memberikan pelayanan kepada masyarakat terkait pelayanan laporan/pengaduan, layanan identifikasi serta layanan lainnya yang dibutuhkan masyarakat. <br/>
            2. Melaksanakan tugas pokok Satreskrim yaitu kegiatan penyelildikan dan penyidikan tidak pidana secara profesional. <br/>
            3. Menindaklanjuti komplain masyarakat berkaitan dengan penanganan perkara yang ditangani oleh Satreskrim. <br/>
            4. Meningkatkan kemampuan personil Satreskrim dalam hal penyelidikan dan penyidikan tindak pidana.
          </p>
        </div>
      </div>
    </section>
  );
}

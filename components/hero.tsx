import Image from "next/image";

export default function Hero() {
    return(
        <section className="relative h-[90vh] w-full">
        {/*<Image
          src="/hero-vigilante.jpg"
          alt="Background"
          fill
          className="object-cover"
        />*/}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 text-center">
            SATUAN RESERSE KRIMINAL <br /> POLRES SUMEDANG
          </h1>
          <p className="mt-4 md:text-2xl text-gray-200">
            Sidik Sakti Indera Waspada
          </p>
          <a
            href="#selengkapnya"
            className="mt-6 text-xl inline-block bg-red-700 hover:bg-amber-500 text-white px-5 py-2 rounded-md font-semibold"
          >
            Selengkapnya
          </a>
        </div>
      </section>
    );
}
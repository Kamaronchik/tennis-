import trainersImg from "../assets/trainers.png";

export default function Section() {
  return (
    <main className="space-y-20">

      <section className="py-20 px-8 max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-5 justify-center">

          <div className="w-full sm:w-[48%] lg:w-[32%]">
            <div className="h-60 relative overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&q=80" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
                <p className="text-white font-semibold">5 летних грунтовых кортов</p>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-[48%] lg:w-[32%]">
            <div className="h-60 relative overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500&q=80" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
                <p className="text-white font-semibold">Искусственная трава</p>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-[48%] lg:w-[32%]">
            <div className="h-60 relative overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=500&q=80" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
                <p className="text-white font-semibold">Хард покрытие</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 px-8 max-w-6xl mx-auto flex flex-wrap gap-10 items-center">

        <div className="w-full lg:w-[45%] relative">
          <img src="https://images.unsplash.com/photo-1545809074-59472b3f5ecc?w=600&q=80" className="rounded-lg w-full h-[500px] object-cover" />
          <div className="absolute bottom-[-20px] right-[-20px] w-3/4 h-3/4 bg-amber-50 -z-10 rounded-lg"></div>
        </div>

        <div className="w-full lg:w-[45%]">
          <h2 className="text-3xl font-bold font-serif mb-4">Спортивный клуб</h2>
          <p className="text-gray-500 text-sm leading-7 mb-4">
            Imperdiet lorem ipsum pulvinar aliquam ut ultrices.
          </p>
          <ul className="space-y-3 text-sm text-gray-500">
            <li>Euismod diam vel venenatis</li>
            <li>Nisi senectus sed malesuada</li>
            <li>Quam purus ornare dictum</li>
            <li>Scelerisque urna commodo</li>
          </ul>
        </div>

      </section>

      <section className="py-20 px-8 max-w-6xl mx-auto bg-gray-50 rounded-2xl">

        <img src={trainersImg} alt="" />


      </section>

      <section className="py-20 px-8 max-w-6xl mx-auto flex flex-wrap gap-10">

        <div className="w-full lg:w-[45%]">
          <h2 className="text-3xl font-bold font-serif mb-6">Цены</h2>

          <div className="space-y-3">
            {["Зимний сезон", "Абонементы", "Скидки", "Услуги"].map((t) => (
              <button key={t} className="w-full bg-violet-500 text-white py-4 px-5 rounded-lg flex justify-between">
                <span>{t}</span>
                <span>←</span>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[45%]">
          <h2 className="text-3xl font-bold font-serif mb-6">Услуги</h2>

          <div className="flex flex-wrap gap-4">

            <div className="w-[48%] h-40 relative rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 bg-black/60 w-full p-2 text-white text-sm">Кафе</div>
            </div>


          </div>
        </div>

      </section>

    </main>
  )
}
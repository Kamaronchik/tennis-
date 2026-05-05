import React from 'react'
import bg from '../assets/tennis_playing.jpg'
import logo from '../assets/logo.png'
import social from '../assets/youtube&wk.png'

const Header = () => {
  return (
    <header className="relative min-h-screen bg-cover bg-center" style={{ backgroundImage: `url(${bg})` }}>
      <div className="absolute inset-0 bg-black/50"></div>

      <nav className="absolute top-0 left-0 w-full z-20 flex justify-between items-center px-6 md:px-20 py-6">
        <img className="w-[120px] md:w-[153px]" src={logo} alt="logo" />

        <div className="hidden md:flex text-white gap-5 text-sm">
          <p>Главная</p>
          <p>О клубе</p>
          <p>Турниры</p>
          <p>Услуги</p>
          <p>Детский теннис</p>
          <p>Галерея</p>
          <p>Цены</p>
          <p>Контакты</p>
        </div>

        <img className="h-[35px] md:h-[40px]" src={social} alt="social" />
      </nav>

      <section className="relative h-screen flex flex-col justify-end">
        <div className="relative z-10 px-6 md:px-16 pb-10">
          <h1 className="text-white text-3xl md:text-5xl font-bold font-serif leading-tight mb-6">
            Петербургский<br />
            теннисный клуб<br />
            имени М.А. Пасечникова
          </h1>

          <div className="flex items-center gap-4">
            <button className="w-12 h-12 rounded-full border-2 border-white/70 bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition">
              ▶
            </button>

            <span className="text-white/80 text-sm">
              Посмотрите видео<br />о нашем клубе
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4">
          <a href="#" className="bg-violet-500 hover:bg-violet-400 transition p-5 border-b md:border-b-0 md:border-r border-white/20">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Услуги</p>
            <p className="text-white font-semibold text-lg">Аренда корта</p>
            <p className="text-white/60 mt-1">↗</p>
          </a>

          <a href="#" className="bg-violet-500 hover:bg-violet-400 transition p-5 border-b md:border-b-0 md:border-r border-white/20">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Услуги</p>
            <p className="text-white font-semibold text-lg">Детский теннис</p>
            <p className="text-white/60 mt-1">↗</p>
          </a>

          <a href="#" className="bg-violet-500 hover:bg-violet-400 transition p-5 border-b md:border-b-0 md:border-r border-white/20">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Услуги</p>
            <p className="text-white font-semibold text-lg">Сборы команд</p>
            <p className="text-white/60 mt-1">↗</p>
          </a>

          <a href="#" className="bg-violet-500 hover:bg-violet-400 transition p-5">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Турниры</p>
            <p className="text-white font-semibold text-lg">Расписание</p>
            <p className="text-white/60 mt-1">↗</p>
          </a>
        </div>
      </section>
    </header>
  )
}

export default Header
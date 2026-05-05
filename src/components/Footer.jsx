import React from 'react'
import social from '../assets/youtube&wk.png'

const Footer = () => {
  return (
    <footer className="bg-[#F8EDE4] py-6 px-6 md:px-20 flex flex-wrap items-center justify-between gap-6">

      <p className="text-gray-400 text-sm">
        2022 © Все права защищены.
      </p>

      <div className="flex flex-wrap justify-center gap-6 text-sm text-black">
        <p>Главная</p>
        <p>О клубе</p>
        <p>Турниры</p>
        <p>Услуги</p>
        <p>Детский теннис</p>
        <p>Галерея</p>
        <p>Цены</p>
        <p>Контакты</p>
      </div>

      <img src={social} alt="social" className="h-[30px] md:h-[35px]" />

    </footer>
  )
}

export default Footer
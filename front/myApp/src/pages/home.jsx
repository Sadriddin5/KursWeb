import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
 
import { Link } from 'react-router-dom';
// import required modules
import { Grid, Pagination } from 'swiper/modules';
import axios from "axios";
import avtohim from '../imgs/avto-him.png'

import Slider2 from './slider2.jsx'
import Slider1 from './slider1.jsx'

import './App.css'
import logo from './imgs/logo.png'
import phone from './imgs/phone.png'
import clock from './imgs/clock.png'
import prime from './imgs/prime.png'
import worker from './imgs/worker.png'
import car from '../pages/imgs/car.png'
import spid from './imgs/spidometr.png'



function Home() {

  return (
    <>

   <section className='sec1'>
    
  <div className="block1">
    <hr  className='brr'/>
    <div className="bigtext">
      <h1>
        Комплексное обеспечение
         товарами и расходными материалами бизнеса
      </h1> 
    </div>
    <div className="descreption">
      <p>
        Высокий уровень вовлечения представителей целевой аудитории является четким доказательством простого факта: высококачественный прототип будущего проекта напрямую зависит от анализа существующих паттернов поведения.
      </p>
    </div>
    <button className='about'>
 <p>Подробнее о компании</p>
    </button>
     
    </div>
  
  <footer>
    <ul>
      <li className='li1'>
        <img src={clock} alt="" />
        <p>Непрерывная работа <br /> c 2017 года</p>
      </li>
      <li>
        <img src={prime} alt="" />
        <p>Вся продукция сертифицирована</p>
      </li>
      <li>
        <img src={worker} alt="" />
        <p>Контроль качества <br /> на всех этапах</p>
      </li>
      <li>
        <img src={car} alt="" />
        <p>Возможны поставки <br /> по всей России</p>
      </li>
      <li>
        <img src={spid} alt="" />
        <p>Оперативное <br /> производство</p>
      </li>
    </ul>
  </footer>
   </section>
   <section className='sec2big'>
     <div className='sec2'>
       <div className="block2">
       <div className="scheme"> <hr className='tire' /><p>Схема работы</p></div>
        <ul className='kortages'>
          <li><p></p> <div className="nums"><h2>01</h2>  <hr/></div>     <p className='zagalovok'>Знакомство</p>          <p className=' podzagolovok'>Безусловно, сплочённость команды профессионалов позволяет оценить значение форм воздействия.                            </p></li>
          <li><p></p> <div className="nums"><h2>02</h2>  <hr/></div>     <p className='zagalovok'>Заключение <br /> договора</p> <p className=' podzagolovok'>Лишь интерактивные прототипы призваны к ответу.                                                                         </p></li>
          <li><p></p> <div className="nums"><h2>03</h2>  <hr/></div>     <p className='zagalovok'>Производство</p>        <p className=' podzagolovok'>А также стремящиеся вытеснить традиционное производство, нанотехнологии функционально разнесены на независимые элементы.</p></li>
          <li><p></p> <div className="nums"><h2>04</h2>      <hr/></div> <p className='zagalovok'>Доставка</p>            <p className=' podzagolovok'>В частности, экономическая повестка сегодняшнего дня говорит о возможностях приоритизации разума над эмоциями.      </p>    </li>
        </ul>
      </div>

     </div>
    </section>
      <Slider1/>
      <Slider2/>
    </>
  )
}

export default Home

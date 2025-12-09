import React, { useState, useEffect, useRef } from 'react'; // Добавил useRef
import './about.css'
import ph from '../imgs/PhSecA.png'
import chel from '../pages/imgs/chel2.png'
import clock from './imgs/clock.png'
import prime from './imgs/prime.png'
import worker from './imgs/worker.png'
import car from '../pages/imgs/car.png'
import spid from './imgs/spidometr.png'
import chel2 from './imgs/chel.png'
import car1 from './imgs/icCar.png'
import car2 from './imgs/icDom.png'
import car3 from './imgs/icShit.png'
import car4 from './imgs/icAer.png'
import car5 from './imgs/icHand.png'
import car6 from './imgs/icColor.png'
import ic1 from './imgs/Sec6/ic1.png';
import ic2 from './imgs/Sec6/ic2.png';
import ic3 from './imgs/Sec6/ic3.png';
import ic4 from './imgs/Sec6/ic4.png';
import ic5 from './imgs/Sec6/ic5.png';
import ic6 from './imgs/Sec6/ic6.png';
import ic7 from './imgs/Sec6/ic7.png';
import ic8 from './imgs/Sec6/ic8.png';
import ic9 from './imgs/Sec6/ic9.png';
import ic10 from './imgs/Sec6/ic10.png';
import logo1 from './imgs/Sec6/logo1.png';
import logo2 from './imgs/Sec6/logo2.png';
import shrields from './imgs/shield.png'
import phSec8 from './imgs/phSec8.png'
import './slider1.css'
import axios from 'axios';
// Добавь эти импорты для слайдера
import lf from './imgs/Sec6/left.png'
import rg from './imgs/Sec6/rightSl.png'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules'; // Убрал History

export default function About(){
     const swiperRef = useRef(null);
    const prevButtonRef = useRef(null);
    const nextButtonRef = useRef(null);
    
    const [formData, setFormData] = useState({
        name: '',
        phone: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim() || !formData.phone.trim()) {
            setMessage('Пожалуйста, заполните все поля');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const response = await axios.post("http://localhost:3000/applications", {
                name: formData.name,
                phone: formData.phone
            });

            if (response.data.success) {
                setMessage('Заявка успешно отправлена!');
                setFormData({ name: '', phone: '' });
            }
            
        } catch (error) {
            console.error("Error sending application:", error);
            setMessage(error.response?.data?.message || 'Ошибка при отправке заявки');
        } finally {
            setLoading(false);
        }
    };

    return(
        <>
        <section className='SecAbout'>
            <div className="b1SecA">
                <hr className='tire'/>
                <h1>О компании</h1>
                <p>Главное -  О компании</p>
            </div>
            <div className="b2SecA">
                <img src={ph} alt="" />
                <div>
                <hr  className='tire'/>
                    <h2>мы - эксперты в
                    области производства химии</h2>
                    <p>Разнообразный и богатый опыт говорит нам, что перспективное планирование однозначно фиксирует необходимость поставленных обществом задач! Есть над чем задуматься: ключевые особенности структуры проекта могут быть объединены в целые кластеры себе подобных. Интерактивные прототипы, которые представляют собой яркий пример континентально-европейского типа политической культуры, будут описаны максимально подробно. Значимость этих проблем настолько очевидна, что перспективное планирование играет важную роль в 
                    формировании системы массового участия.</p>
                </div>
            </div>
        </section>
        <footer className='FooterSecA'>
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
          <section className='b3SecA'>
            <div className='b3TextSecA'>
              <hr className='tire'/>
              <h2>Наше производство</h2>
              <p>
                Предварительные выводы неутешительны: разбавленное изрядной долей эмпатии, рациональное мышление обеспечивает широкому кругу (специалистов) участие в формировании глубокомысленных рассуждений. Но граница обучения кадров создаёт необходимость включения в производственный план целого ряда внеочередных мероприятий с учётом комплекса кластеризации усилий.
                <br />
                <br />
Реализация намеченных плановых заданий, а также свежий взгляд на привычные вещи - безусловно открывает новые горизонты для соответствующих условий активизации. Предварительные выводы неутешительны: экономическая повестка сегодняшнего дня требует анализа анализа существующих паттернов поведения.
              </p>
              <div className="setkaSecA">
                <section>
              <div className='setka1SecA'><img src={car1} alt="" /> <p>Автомобильная химия</p></div>
              <div className='setka1SecA'><img src={car2} alt="" /> <p>Бытовая химия</p></div>
              <div className='setka1SecA'><img src={car3} alt="" /> <p>Дезинфицирующие средства</p></div>
                </section>
              <section>
              <div className='setka1SecA'><img src={car4} alt="" /> <p>Пищевые аэрозоли</p></div>
              <div className='setka1SecA'><img src={car5} alt="" /> <p>Косметическая продукция</p></div>
              <div className='setka1SecA'><img src={car6} alt="" /> <p>Краски аэрозольные</p></div>
               </section> 
              </div>
            </div>
            <img src={chel} alt="" />
          </section>
  <section className='sec5'>
            <img src={chel2} alt="" />
            <div className="textSec5">
              <hr className='tire' />
              <h2> ОТНОШЕНИЕ К ДЕЛУ И К КЛИЕНТАМ</h2>
              <p>Кстати, интерактивные прототипы описаны максимально подробно. 
                Повседневная практика показывает, что укрепление и развитие 
                внутренней структуры говорит о возможностях соответствующих
                 условий активизации. Внезапно, независимые государства,
                  которые представляют собой яркий пример континентально-европейского 
                  типа политической культуры, будут подвергнуты целой серии независимых
                   исследований. С учётом сложившейся международной обстановки,
                    синтетическое тестирование выявляет срочную потребность
                     системы массового участия. <br /> <br />
А ещё действия представителей оппозиции, превозмогая 
сложившуюся непростую экономическую ситуацию, в равной
 степени предоставлены сами себе. Не следует, однако, 
 забывать, что выбранный нами инновационный путь в 
 значительной степени обусловливает важность дальнейших 
 направлений развития.</p>
 <div className="aboutCompany"><hr /> Подробнее о компании</div>
  </div>
 </section>
 <section className='SecSlider3'>
  <div className="bigTSl3">
    <hr className='tire' />
    <h2>Lorem ipsum dolor sit. Aliance production</h2>
    <div className='pSlider3'>
   <div>
       <p>Явные признаки победы институционализации 
        рассмотрены исключительно в разрезе маркетинговых 
        и финансовых предпосылок. Приятно, граждане,
        наблюдать, как активно развивающиеся страны 
        третьего мира могут быть ограничены исключительно 
        образом мышления. Лишь независимые государства
        набирают популярность среди определенных слоев
        населения, а значит, должны быть указаны как 
        претенденты на роль ключевых факторов.
        Лишь акционеры крупнейших компаний могут
        быть призваны к ответу.</p>
   </div>
   <div>
    <p>С учётом сложившейся международной обстановки, 
        синтетическое тестирование требует определения 
        и уточнения анализа существующих паттернов 
        поведения. Не следует, однако, забывать, 
        что высокотехнологичная концепция общественного 
        уклада представляет собой интересный эксперимент 
        проверки как самодостаточных, так и внешне зависимых 
        концептуальных решений. Предварительные выводы 
        неутешительны: разбавленное изрядной долей эмпатии, 
        рациональное мышление однозначно фиксирует необходимость 
        стандартных подходов.</p>
   </div>
    </div>
  </div>
  <div className="blocSlider3">
    <Swiper
        spaceBetween={50}
        slidesPerView={4}
        navigation={{
          prevEl: prevButtonRef.current,
          nextEl: nextButtonRef.current,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Navigation, Pagination]} // Убрал History
        className="mySwiper2"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Обновляем навигацию после инициализации Swiper
          swiper.params.navigation.prevEl = prevButtonRef.current;
          swiper.params.navigation.nextEl = nextButtonRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
      >
        
        
        <SwiperSlide><div className="slide-content"> <div className="slide3Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide31Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide3Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide31Sec7"></div></div></SwiperSlide>
         <SwiperSlide><div className="slide-content"> <div className="slide3Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide31Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide3Sec7"></div></div></SwiperSlide>
        <SwiperSlide><div className="slide-content"> <div className="slide31Sec7"></div></div></SwiperSlide>
       
      </Swiper>
       <div className="butsForSlider3">
    
      <button 
        ref={prevButtonRef} 
        className="custom-prev-button"
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <img src={lf} alt="" />
      </button>
      <button 
        ref={nextButtonRef} 
        className="custom-next-button"
        onClick={() => swiperRef.current?.slideNext()}
      >
        <img src={rg} alt="" />
      </button>  
    </div>
  </div>
 </section>
  <section className='sec6'>
         <div className="sec6Left">
           <hr className='tire'/>
           <h2 className='h2Sec6'>Производим аэрозольную продукцию для разных сфер</h2>
           <div className="iconsSec6">
             <div className="lectIconSec6">
               <div className="IconSect6"><img src={ic1} alt="" /> <p>Химические производства</p></div>
               <div className="IconSect6"><img src={ic2} alt="" /> <p>Автомойки</p></div>
               <div className="IconSect6"><img src={ic3} alt="" /> <p>Пищевая продукция</p></div>
               <div className="IconSect6"><img src={ic4} alt="" /> <p>Лаки и краски</p></div>
               <div className="IconSect6"><img src={ic5} alt="" /> <p>Косметические средства</p></div>
             </div>
             <div className="lectIconSec6">
               <div className="IconSect6"><img src={ic6} alt="" /> <p>Автомобильная косметика</p></div>
               <div className="IconSect6"><img src={ic7} alt="" /> <p>Косметика по уходу за одеждой</p></div>
               <div className="IconSect6"><img src={ic8} alt="" /> <p>Косметика по уходу за обувью</p></div>
               <div className="IconSect6"><img src={ic9} alt="" /> <p>Строительные материалы</p></div>
               <div className="IconSect6"><img src={ic10} alt="" /> <p>И многих других</p></div>
             </div>
           </div>
         </div>
         <div className="sec6Right">
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                  <div className="logoSec6"> <img src={logo2} alt="" /></div>
                </div>
       </section>
         <section className='sec8'>
                   <img src={phSec8} className='photoSec8' alt="" />
                   <div className="MainSec8">
                       <h2>ХОТИТЕ СОТРУДНИЧАТЬ?</h2>
                       <p>Оставьте заявку, наш менеджер свяжется
                            с Вами в ближайшее время ответит 
                            на все интересующие вопросы 
                           и поможем даже в самых сложных случаях!</p>
                           
                           <form onSubmit={handleSubmit}>
                               <div className="inputsSec8">
                                   <input 
                                       type="text" 
                                       name="name"
                                       placeholder='Имя' 
                                       value={formData.name}
                                       onChange={handleInputChange}
                                       disabled={loading}
                                   /> 
                                   <input 
                                       type="tel" 
                                       name="phone"
                                       placeholder='+_ (___) __-__-___' 
                                       value={formData.phone}
                                       onChange={handleInputChange}
                                       disabled={loading}
                                   />
                               </div>
                               <div className="butsSec8">
                                   <button type="submit" disabled={loading}>
                                       {loading ? 'Отправка...' : 'Отправить заявку'}
                                   </button>
                                   <div><img src={shrields} alt="" /> <div><p>Обращаясь к нам вы получаете не только профессиональную работу, но и абсолютную конфиденциальность информации!</p></div></div>
                               </div>
                           </form>
       
                           {message && (
                               <div style={{ 
                                   marginTop: '20px', 
                                   padding: '10px', 
                                   backgroundColor: message.includes('успешно') ? '#d4edda' : '#f8d7da',
                                   color: message.includes('успешно') ? '#155724' : '#721c24',
                                   border: `1px solid ${message.includes('успешно') ? '#c3e6cb' : '#f5c6cb'}`,
                                   borderRadius: '4px',
                                   textAlign: 'center'
                               }}>
                                   {message}
                               </div>
                           )}
                   </div>
               </section>
        </>
    )
}
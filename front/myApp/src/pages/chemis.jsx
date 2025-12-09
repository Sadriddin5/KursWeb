
 import React, { useState, useEffect, useRef } from 'react';
import agPh from './imgs/ag.png'
import phCh1 from './imgs/phCh1.png'


import clock from './imgs/clock.png'
import prime from './imgs/prime.png'
import worker from './imgs/worker.png'
import car from '../pages/imgs/car.png'
import spid from './imgs/spidometr.png'
import carAG4 from './imgs/carAG4.png'
import paintAG4 from './imgs/paintAG4.png'
import gramAG4 from './imgs/gramAG4.png'
import phCh4 from './imgs/phCh4.png'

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

import './chemis.css'
export default function Chemis(){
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
        <section className='agSec1'>
               <div className="agH1">
                 <hr className='tire'/>
                 <h1>Автомобильная химия</h1>
                 <p>Главное - Контрактное производство - Автомобильная химия  </p>
               </div>
               <img src={agPh} alt="" />
             </section>
             <section className='Sec2Ch'>
                <img src={phCh1} alt="" />
                <div className="mainCh2">
                <hr className='tire'/>
                <h2>Контрактное производство автомобильной химии</h2>
                <p>
                    Прежде всего, начало повседневной 
                    работы по формированию позиции однозначно 
                    фиксирует необходимость приоритизации разума 
                    над эмоциями. Кстати, представители современных 
                    социальных резервов неоднозначны и будут 
                    описаны максимально подробно.
                    <br /><br />
                    Но социально-экономическое развитие напрямую зависит 
                    от поставленных обществом задач! Безусловно, постоянный 
                    количественный рост и сфера нашей активности предоставляет 
                    широкие возможности для системы обучения кадров, 
                    соответствующей насущным потребностям. В целом, конечно, 
                    выбранный нами инновационный путь обеспечивает широкому кругу 
                    (специалистов) участие в формировании своевременного выполнения 
                    сверхзадачи. А ещё элементы политического процесса представлены 
                    в исключительно положительном свете. Высокий уровень вовлечения 
                    представителей целевой аудитории является четким доказательством 
                    простого факта: высокотехнологичная концепция общественного 
                    уклада создаёт предпосылки для глубокомысленных рассуждений. 
                    В своём стремлении повысить качество жизни, они забывают, 
                    что дальнейшее развитие различных форм деятельности, а 
                    также свежий взгляд на привычные вещи - безусловно открывает 
                    новые горизонты для поставленных обществом задач.
                </p>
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
        <section className='sec4Ch'>
            <div className="mainCh4">
              <hr className='tire'/>
              <h2>Изготовление автохимии</h2>
              <p className='pCh4'>Но современная методология разработки позволяет оценить 
              значение прогресса профессионального сообщества. Есть 
              над чем задуматься: тщательные исследования конкурентов 
              набирают популярность среди определенных слоев населения, 
              а значит, должны быть ассоциативно распределены по отраслям. 
              В своём стремлении повысить качество жизни, они забывают, 
              что дальнейшее развитие различных форм деятельности, а 
              также свежий взгляд на привычные вещи - безусловно открывает 
              новые горизонты для поставленных обществом задач.</p>
              <div className="setkaCh4">
                  <div className="elCh4"><img src={gramAG4} alt="" /><p>Полное описание товаров</p></div>
                  <div className="elCh4"><img src={paintAG4} alt="" /><p>Лаки и краски</p></div>
                  <div className="elCh4"><img src={carAG4} alt="" /><p>Актуальные цены</p></div>
                  <div className="elCh4"><img src={gramAG4} alt="" /><p>Химические производства</p></div>
                  <div className="elCh4"><img src={gramAG4} alt="" /><p>Полное описание товаров</p></div>
                  <div className="elCh4"><img src={paintAG4} alt="" /><p>Лаки и краски</p></div>
                  <div className="elCh4"><img src={carAG4} alt="" /><p>Актуальные цены</p></div>
                  <div className="elCh4"><img src={gramAG4} alt="" /><p>Химические производства</p></div>
              </div>

            </div>
            <img className='phCh4' src={phCh4} alt="" />
        </section>
        <section className='Sec5Ch'>
           <hr className='tire' />
           <h2>Виды автохимии</h2>
           <p className='pCh5'>Но современная методология разработки позволяет 
            оценить значение прогресса профессионального сообщества. 
            Есть над чем задуматься: тщательные исследования конкурентов 
            набирают популярность среди определенных слоев населения, а 
            значит, должны быть ассоциативно распределены по отраслям.</p>
            <div className="setkaCh5">
                <div className="elCh5"><hr /><p>Антискотч</p></div>
                <div className="elCh5"><hr /><p>Силиконовая смазка</p></div>
                <div className="elCh5"><hr /><p>Очиститель тормозных дисков</p></div>
                <div className="elCh5"><hr /><p>Тефлоновая смазка</p></div>
                <div className="elCh5"><hr /><p>Многоцелевая смазка</p></div>
                <div className="elCh5"><hr /><p>Цепная смазка</p></div>
                <div className="elCh5"><hr /><p>Очиститель битумных пятен</p></div>
                <div className="elCh5"><hr /><p>Очиститель двигателя</p></div>
                <div className="elCh5"><hr /><p>Жидкий ключ</p></div>
                <div className="elCh5"><hr /><p>Медная смазка</p></div>
                <div className="elCh5"><hr /><p>Очиститель кондционера</p></div>
                <div className="elCh5"><hr /><p>Универсальный очиститель</p></div> 
                <div className="elCh5"><hr /><p>Высокотемпературная смазка</p></div>
                <div className="elCh5"><hr /><p>Графитовая смазка</p></div> 
                <div className="elCh5"><hr /><p>Очиститель обивки </p></div>
                <div className="elCh5"><hr /><p>Чернитель шин </p></div>
                <div className="el2Ch5"><hr /><p>Универсальный очиститель <br /> деталей</p></div>
                <div className="el2Ch5"><hr /><p>Очиститель кондиционера <br /> пенный</p></div>
                <div className="el2Ch5"><hr /><p>Очиститель дросельной <br /> заслонки</p></div>
             
                <div className="elCh5"><hr /><p>Чернитель шин + очистка</p></div>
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
 <section className='sec2'>
    <div className="block2">
     <div className="scheme"> <hr /><p>Схема работы</p></div>
      <ul className='kortages'>
        <li><p></p> <div className="nums"><h2>01</h2>  <hr/></div>     <p className='zagalovok'>Знакомство</p>          <p className=' podzagolovok'>Безусловно, сплочённость команды профессионалов позволяет оценить значение форм воздействия.                            </p></li>
        <li><p></p> <div className="nums"><h2>02</h2>  <hr/></div>     <p className='zagalovok'>Заключение <br /> договора</p> <p className=' podzagolovok'>Лишь интерактивные прототипы призваны к ответу.                                                                         </p></li>
        <li><p></p> <div className="nums"><h2>03</h2>  <hr/></div>     <p className='zagalovok'>Производство</p>        <p className=' podzagolovok'>А также стремящиеся вытеснить традиционное производство, нанотехнологии функционально разнесены на независимые элементы.</p></li>
        <li><p></p> <div className="nums"><h2>04</h2>      <hr/></div> <p className='zagalovok'>Доставка</p>            <p className=' podzagolovok'>В частности, экономическая повестка сегодняшнего дня говорит о возможностях приоритизации разума над эмоциями.      </p>    </li>
      </ul>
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
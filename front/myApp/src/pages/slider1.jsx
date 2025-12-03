import React, { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import axios from "axios";
// Импорты картинок для первого слайдера
import car from './imgs/avto-him.png';
import ap from './imgs/AP.png';
import ap2 from './imgs/AGTECH.png';
import chel from './imgs/chel.png';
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
import { Link } from 'react-router-dom'
// Импорты картинок для второго слайдера
import lf from './imgs/Sec6/left.png';
import rg from './imgs/Sec6/rightSl.png';
import shrields from './imgs/shield.png';
import phSec8 from './imgs/phSec8.png';
import './slider1.css'
export default function Slider1() {
  // === ДАННЫЕ ДЛЯ ПЕРВОГО СЛАЙДЕРА ===
  const [data, setData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get("http://localhost:3000/table1")
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setError('Failed to load data. Please try again later.');
      });
  }, []);

  // === ДАННЫЕ ДЛЯ ВТОРОГО СЛАЙДЕРА ===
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

  return (
    <>
      {/* === ПЕРВЫЙ СЛАЙДЕР (секции 3-6) === */}
      <section className="sec3">
        <div className="blocdata">
          <hr />
          <div className="zagolov">
            <h1>Контрактное производство</h1>
          </div>
          <div className="sliderBlock">
            <Swiper
              slidesPerView={3}
              grid={{
                rows: 2,
              }}
              pagination={{
                clickable: true,
              }}
              modules={[Grid, Pagination]}
              className="mySwiper"
            >
              {data.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className='slide1'>
                    <h3>{item.name1}</h3>
                    <p>{item.desc}</p>
                    <img src={item.photo} alt="" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <section className='sec4'>
        <hr />
        <div className="headerSec4">
          <h2>СОБСТВЕННЫЕ ТОРГОВЫЕ МАРКИ</h2>
        </div>
        <div className="sec4Main">
          <div className="itemSec4 it1Sec4">
            <img src={ap2} alt="" /> 
            <div>
              <Link to="Agtech"><h3>Автохимия AG-Tech</h3></Link>
              <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
            </div>
          </div>
          <div className="itemSec4 it2Sec4">
            <img src={ap} alt="" /> 
            <div>
               <Link to="chemis"> <h3>Автохимия AP</h3>  </Link>    
              <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='sec5'>
        <img src={chel} alt="" />
        <div className="textSec5">
          <hr className='tire' />
          <h2>ОТНОШЕНИЕ К ДЕЛУ И К КЛИЕНТАМ</h2>
          <p>
            Кстати, интерактивные прототипы описаны максимально подробно. 
            Повседневная практика показывает, что укрепление и развитие 
            внутренней структуры говорит о возможностях соответствующих
            условий активизации. Внезапно, независимые государства,
            которые представляют собой яркий пример континентально-европейского 
            типа политической культуры, будут подвергнуты целой серии независимых
            исследований. С учётом сложившейся международной обстановки,
            синтетическое тестирование выявляет срочную потребность
            системы массового участия. <br /><br />
            А ещё действия представителей оппозиции, превозмогая 
            сложившуюся непростую экономическую ситуацию, в равной
            степени предоставлены сами себе. Не следует, однако, 
            забывать, что выбранный нами инновационный путь в 
            значительной степени обусловливает важность дальнейших 
            направлений развития.
          </p>
          <div className="aboutCompany"><hr /> Подробнее о компании</div>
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
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo2} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
          <div className="logoSec6"> <img src={logo1} alt="" /></div>
        </div>
      </section>
    </>
  );
}
import './slider2.css'
import phSl from './imgs/Sec6/slideSec7.png'
import lf from './imgs/Sec6/left.png'
import rg from './imgs/Sec6/rightSl.png'
import shrields from './imgs/shield.png'
import phSec8 from './imgs/phSec8.png'
import mark from './imgs/mark.png'
import mail from './imgs/mail.png'
import vk from './imgs/vk.png'
import inst from './imgs/inst.png'
import ruso from './imgs/ruso.png'
import logo from './imgs/logo1.png'
import axios from 'axios';
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Navigation, Pagination, History } from 'swiper/modules';


export default function Slider2(){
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
        <section className='sec7'>
            <hr  className='tire'/>
            <h2 className='h2Sec7'>БЛОК ЭКСЕРТОВ В ОБЛАСТИ ПРОИЗВОДСТВА</h2>
            <div className="sec7main">

 <Swiper
        spaceBetween={50}
        slidesPerView={2}
        navigation={{
          prevEl: prevButtonRef.current,
          nextEl: nextButtonRef.current,
        }}
        pagination={{
          clickable: true,
        }}
        history={{
          key: 'slide',
        }}
        modules={[Navigation, History]}
        className="mySwiper"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Обновляем навигацию после инициализации Swiper
          swiper.params.navigation.prevEl = prevButtonRef.current;
          swiper.params.navigation.nextEl = nextButtonRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
      >
        
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide1Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide11Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide1Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide11Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide1Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
        <SwiperSlide data-history="1">
          <div className="slide-content"> <div className="slide11Sec7">
                    <div className="textSec7">
                        <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div>
                </div></div>
        </SwiperSlide>
       
      </Swiper>

               
            </div>
            <div className="butsSec7">
                <div className='lickSec7'> <hr /> <Link to="bloc"><p>Весь блог</p></Link></div>
                <div className='navsSec7'>
                <button ref={prevButtonRef} 
          className="custom-prev-button"
          onClick={() => swiperRef.current?.slidePrev()}><img src={lf} alt="" /></button>
                <button ref={nextButtonRef} 
          className="custom-next-button"
          onClick={() => swiperRef.current?.slideNext()}><img src={rg} alt="" /></button> 
                </div>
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
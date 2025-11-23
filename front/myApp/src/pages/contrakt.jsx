import './contract.css'
import React, { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import axios from "axios";
import ph from '../imgs/PhSecA.png'
import load from '../imgs/load.png'
import shrields from './imgs/shield.png'
import phSec8 from './imgs/phSec8.png'

export default function Contract(){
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
         <div className="b1SecA">
                <hr className='tire'/>
                <h1>Контрактное производство</h1>
                <p>Главное -  Контрактное производство</p>
            </div>
            <section className='sec3'>
                    <div className="blocdata">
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
<section className='ZagCont'>
    <h3>SEO Заголовок</h3>
    <p>Также как дальнейшее развитие
     различных форм деятельности предполагает
    независимые способы реализации существующих финансовых и административных условий. Каждый из нас понимает очевидную вещь: курс на социально-ориентированный национальный проект играет важную роль в формировании как самодостаточных, так и внешне зависимых концептуальных решений. Внезапно, интерактивные прототипы набирают популярность 
    среди определенных слоев населения, а значит, должны быть...</p>
    <div className="readMore">
        <img src={load} alt="" />
        <p>Читать больше</p>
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
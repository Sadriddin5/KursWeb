
import './cont.css'

import mark from './imgs/mark.png'
import mail from './imgs/mail.png'
import vk from './imgs/vk.png'
import inst from './imgs/inst.png'
import map from './imgs/map.png'

import shrields from './imgs/shield.png'
import React, { useEffect, useState, useRef } from 'react';
import phSec8 from './imgs/phSec8.png'
import axios from "axios";
export default function Cont(){
      const [data, setData] = useState([]);
    const [error, setError] = useState('');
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
            <h1>Контакты</h1>
            <p>Главное -  Контакты</p>
        </div>
         <div className="konts">
            <h3>+7 (499) 686-10-14</h3>
            <div className="locs">
            <div className="loc1"><img src={mark} alt="" /> <p>г. Мосвка, Холодильный пер. 4к1с8</p></div>
            <div className="loc"><img src={mail} alt="" /> <p>a.dragunov@tdaliance.ru</p></div>
            </div>
            <div className="aps">
                <img src={vk} alt="" />
                <img src={inst} alt="" />
            </div>
        </div>
        <img className='map' src={map} alt="" />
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
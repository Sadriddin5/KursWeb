import './marka.css'
import ap from './imgs/AP3.png';
import ap2 from './imgs/AGTECH.png';
import shrields from './imgs/shield.png'

import { Link } from 'react-router-dom'
import React, { useEffect, useState, useRef } from 'react';
import phSec8 from './imgs/phSec8.png'
import axios from "axios";

export default function Marka(){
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
            <h1>Собственные торговые марки</h1>
            <p>Главное -  Собственные торговые марки</p>
        </div>
        <div className="sec4Main markaMain">
            <div className="itemSec4 it1Sec4">
                <img src={ap2} alt="" /> 
                <div>
                      <Link to="Agtech" className="no-underline"><h3>Автохимия AG-Tech</h3></Link>

                    <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
                </div>
            </div>
            <div className="itemSec4 it2Sec4">
                <img src={ap} alt="" /> 
                <div>
                          <Link to="chemis" className="no-underline"> <h3>Автохимия AP</h3>  </Link>    
                    <p>Для современного мира разбавленное изрядной долей эмпатии, рациональное мышление создаёт предпосылки для поставленных обществом задач.</p>
                </div>
            </div>
        </div>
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
import shrields from './imgs/shield.png'
import phSec8 from './imgs/phSec8.png'
import axios from 'axios';
import React, { useRef, useState } from 'react';

import { Link } from 'react-router-dom'
import './bloc.css'
export default function Bloc(){
    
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
            <h1>Блог</h1>
            <p>Главное -  Блог</p>
        </div>
        <div className="blocs">
            <div className="b1">  <div className="textSec7">
                 <Link to="tec" className="no-underline">
                  <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                 </Link>
                       
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div></div>
            <div className="b2">  <div className="textSec7">
                        <h3>
                           Сложно сказать, почему жизнь прекрасна</h3>
                        <p>Сложно сказать, почему элементы политического 
                            процесса функционально разнесены на 
                            независимые элементы. Безусловно, 
                            высокотехнологичная...</p>
                    </div></div>
                    <div className="b1">  <div className="textSec7">
                 <Link to="tec" className="no-underline">
                  <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                 </Link>
                       
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div></div>
            <div className="b2">  <div className="textSec7">
                        <h3>
                           Сложно сказать, почему жизнь прекрасна</h3>
                        <p>Сложно сказать, почему элементы политического 
                            процесса функционально разнесены на 
                            независимые элементы. Безусловно, 
                            высокотехнологичная...</p>
                    </div></div>
                    <div className="b1">  <div className="textSec7">
                 <Link to="tec" className="no-underline">
                  <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                 </Link>
                       
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div></div>
            <div className="b2">  <div className="textSec7">
                        <h3>
                           Сложно сказать, почему жизнь прекрасна</h3>
                        <p>Сложно сказать, почему элементы политического 
                            процесса функционально разнесены на 
                            независимые элементы. Безусловно, 
                            высокотехнологичная...</p>
                    </div></div>
                    <div className="b1">  <div className="textSec7">
                 <Link to="tec" className="no-underline">
                  <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                 </Link>
                       
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div></div>
            <div className="b2">  <div className="textSec7">
                        <h3>
                           Сложно сказать, почему жизнь прекрасна</h3>
                        <p>Сложно сказать, почему элементы политического 
                            процесса функционально разнесены на 
                            независимые элементы. Безусловно, 
                            высокотехнологичная...</p>
                    </div></div>
                    <div className="b1">  <div className="textSec7">
                 <Link to="tec" className="no-underline">
                  <h3>
                            Современная 
                            методология разработки одухотворила всех причастных
                        </h3>
                 </Link>
                       
                        <p>Действия представителей оппозиции,
                         превозмогая сложившуюся непростую экономическую
                        ситуацию, в равной степени предоставлены...</p>
                    </div></div>
            <div className="b2">  <div className="textSec7">
                        <h3>
                           Сложно сказать, почему жизнь прекрасна</h3>
                        <p>Сложно сказать, почему элементы политического 
                            процесса функционально разнесены на 
                            независимые элементы. Безусловно, 
                            высокотехнологичная...</p>
                    </div></div>
            
        </div>
        <div className="numsB">
            <div><p>1</p></div>
            <div><p>2</p></div>
            <div><p>3</p></div>
            <div><p>4</p></div>
            <div><p>5</p></div>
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
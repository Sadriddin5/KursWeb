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

import './footer.css'
import { Link } from 'react-router-dom'
export default function Footer(){

return(
    <section className='FooterSec'>
            <div className="logoFooter">
                <img src={logo} alt="" />
                <div className="kontacts">
                    <h3>+7 (499) 686-10-14</h3>
                    <div className="locats">
                    <div className="locat"><img src={mark} alt="" /> <p>г. Мосвка, Холодильный пер. 4к1с8</p></div>
                    <div className="locat"><img src={mail} alt="" /> <p>a.dragunov@tdaliance.ru</p></div>
                    </div>
                    <div className="apps">
                        <img src={vk} alt="" />
                        <img src={inst} alt="" />
                    </div>
                </div>
            </div>
    <hr />
             <div className="linksFoot">
                <div className='linksDivs'>
                    <div><h3><a href="">Контрактное производство</a></h3></div>
                    <div><p>Автомобильная химия</p></div>
                    <div><p>Бытовая химия</p></div>
                    <div><p>Дезинфицирующие средства</p></div>
                </div>
                <div className='linksDivs'>
                   <div><h3> <br /></h3></div>
                   <div><p>Пищевые аэрозоли</p></div>
                   <div><p>Косметическая продукция</p></div>
                   <div><p>Краски аэрозольные</p></div>
                </div>
                <div className='linksDivs'>
                    <div><h3><a href="">Собственные марки</a></h3></div>
                    <div><p>Автохимия AG-Tech</p></div>
                    <div><p>Автохимия AP</p></div>
                </div>
                <div className='linksDivs'>
                    <div><h3><a href="">О компании</a></h3></div>
                    <div><h3><a href="">Новости</a></h3></div>
                    <div><h3><a href="">Контакты</a></h3></div>
                </div>
            </div>
            <hr />
            <div className="botLink">
                <div className="leftlinks">
                    <a href="">© 2022 «Aliance Production». Все права защищены.</a>
                    <a href="">Политики конфиденциальности</a>
                </div>
                <div className="rightlinks">
                    <a href="">Сделано в</a>
                    <img src={ruso} alt="" />
                    
                </div>
            </div>
           </section>
)
}    
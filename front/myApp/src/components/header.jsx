
import avtohim from './imgs/avto-him.png'
import logo from './imgs/logo1.png'
import phone from './imgs/phone.png'
import clock from './imgs/clock.png'
import prime from './imgs/prime.png'
import worker from './imgs/worker.png'
import car from './imgs/car.png'
import './header.css'

import { Link } from 'react-router-dom'
import spid from './imgs/spidometr.png'
export default function Header(){
    return(
        <>
         <header className='header1'>
              <div className="logoBlock">  <Link to="home"><img src={logo} alt="" /></Link></div>
              <div className="wordsNumber">
                <div className="links">
                  <Link to="about">О компании</Link>
                  <Link to="contrakt">Контрактное производство</Link>
                  <Link to="marka">Собственные торговые марки</Link>
                  <Link to="cont">Контакты</Link>
                  <Link to="agtech">AG-Tech</Link>
                  <Link to="chemis">Химия</Link>
                  <Link to="tec">Technology</Link>
                  <Link to="bloc">Block</Link>
                  
                 
                </div>
                <div className="number"><img src={phone} alt="" /> <p>+7 (499) 686-10-14</p></div>
              </div>
              <div className="getConsul">
                <p>Получить консультацию</p>
              </div>
            </header>
        </>
    )
}
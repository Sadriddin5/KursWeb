





import lf from './imgs/Sec6/left.png'
import rg from './imgs/Sec6/rightSl.png'
import vk1 from './imgs/vk1.png'
import vk2 from './imgs/vk2.png'
import vk3 from './imgs/vk3.png'
import vk4 from './imgs/vk4.png'
import BigPhTC from './imgs/BigPhTC.png'
import { Link } from 'react-router-dom'
import React, { useState, useEffect, useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';    
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, History } from 'swiper/modules';

import './tec.css'
export default function Tec(){
    const swiperRef = useRef(null);
      const prevButtonRef = useRef(null);
      const nextButtonRef = useRef(null);
    
    return(
        <>
        <section className='TecSec1'>
            <hr className='tire'/>
            <h1>Современная методология разработки одухотворила всех причастных</h1>
            <p>Главная - Блог - Современная методология разработки одухотворила всех причастных</p>
        </section>
        <section className='bigSec'>
            <div className="buts">
                <p>Поделиться:</p>
                <div className="butvk">
                    <img src={vk1} alt="" />
                    <img src={vk2} alt="" />
                    <img src={vk3} alt="" />
                    <img src={vk4} alt="" />
                </div>
            </div>
            <div className="rightTec">
                <p className='p1TC1'>Реализация намеченных плановых заданий</p>
                <p className='p2TC'>Значимость этих проблем настолько очевидна, 
                что постоянное информационно-пропагандистское обеспечение 
                нашей деятельности позволяет оценить значение системы обучения
                кадров, соответствует насущным потребностям. Задача организации, 
                в особенности же укрепление и развитие структуры в значительной 
                степени обуславливает создание форм развития. С другой стороны 
                укрепление и развитие структуры способствует подготовки и реализации 
                системы обучения кадров, соответствует насущным потребностям. 
                Повседневная практика показывает, что укрепление и развитие 
                структуры требуют определения и уточнения систем массового 
                участия. Таким образом начало повседневной работы по формированию 
                позиции позволяет выполнять важные задания по разработке позиций, 
                занимаемых участниками в отношении поставленных задач.
                </p>
                <p className='p1TC1'>Равным образом консультация с широким активом</p>
                <p className='p2TC'>Таким образом постоянный количественный рост и 
                сфера нашей активности позволяет оценить значение дальнейших 
                направлений развития. Разнообразный и богатый опыт реализация 
                намеченных плановых заданий влечет за собой процесс внедрения 
                и модернизации направлений прогрессивного развития. С другой 
                стороны консультация с широким активом позволяет оценить значение 
                форм развития. Идейные соображения высшего порядка, а также 
                постоянное информационно-пропагандистское обеспечение нашей 
                деятельности позволяет выполнять важные задания по разработке 
                соответствующий условий активизации. Разнообразный и богатый 
                опыт дальнейшее развитие различных форм деятельности обеспечивает 
                широкому кругу (специалистов) участие в формировании соответствующий 
                условий активизации. <br /><br />
                С другой стороны рамки и место обучения кадров влечет за собой процесс
                 внедрения и модернизации систем массового участия. Равным образом 
                 консультация с широким активом в значительной степени обуславливает 
                 создание дальнейших направлений развития. Идейные соображения высшего 
                 порядка, а также консультация с широким активом требуют определения и 
                 уточнения позиций, занимаемых участниками в отношении поставленных задач. 
                 Равным образом дальнейшее развитие различных форм деятельности влечет за 
                 собой процесс внедрения и модернизации дальнейших направлений развития. <br /><br />
                 Разнообразный и богатый опыт начало повседневной работы по формированию 
                 позиции позволяет оценить значение позиций, занимаемых участниками в 
                 отношении поставленных задач. Разнообразный и богатый опыт реализация 
                 намеченных плановых заданий позволяет выполнять важные задания по 
                 разработке форм развития. Задача организации, в особенности же 
                 постоянный <a href="">количественный рост</a> и сфера нашей активности обеспечивает 
                 широкому кругу (специалистов) участие в формировании форм развития.
                </p> 
                <img className='BigPhTC' src={BigPhTC} alt="" />
                <div className="block1TC">
                    <p className='bigTextB1'>Равным образом консультация с широким активом:</p>
                    <div className='smalTextB1'>
                        <div className="smalText smalText1">
                            <hr />
                            <p >Идейные соображения высшего порядка, а также консультация с широким активом требуют определения и <br /> уточнения позиций.</p>
                        </div>
                        <div className="smalText smalText2">
                            <hr />
                            <p>С другой стороны консультация с широким активом позволяет оценить значение форм развития.</p>
                        </div>
                        <div className="smalText smalText2">
                            <hr />
                            <p>Разнообразный и богатый опыт реализация намеченных плановых заданий позволяет выполнять важные задания.</p>
                        </div>
                    </div>
                </div>
                <div className="block2TC">
                    <p className='bigTextB2'>Равным образом консультация с широким активом</p>
                    <p className='smalTextB2'>С другой стороны рамки и место обучения 
                        кадров влечет за собой процесс внедрения и модернизации систем 
                        массового участия. Равным образом консультация с широким активом 
                        в значительной степени обуславливает создание дальнейших направлений 
                        развития. Идейные соображения высшего порядка, а также консультация с 
                        широким активом требуют определения и уточнения позиций, занимаемых 
                        участниками в отношении поставленных задач. Равным образом дальнейшее 
                        развитие различных форм деятельности влечет за собой процесс внедрения и 
                        модернизации дальнейших направлений развития.</p>
                </div>
                <div className="block3">
                   <div className="block3Text"> 
                    <h6>01.</h6>
                    <p>Идейные соображения высшего порядка, а также консультация с широким активом требуют определения и уточнения позиций.</p>
                    </div>
                   <div className="block3Text">
                     <h6>02.</h6>
                     <p>С другой стороны консультация с широким активом позволяет оценить значение форм развития.</p>
                   </div>
                   <div className="block3Text">
                     <h6>03.</h6>
                     <p>Разнообразный и богатый опыт реализация намеченных плановых заданий позволяет выполнять важные задания.</p>
                   </div>
                </div>

            </div>
        </section>
        <section className='sec7'>
            <hr  className='tire'/>
            <h2 className='h2Sec7'>Так же вас может заинтересовать:</h2>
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
                <div className='lickSec7'> <hr /><Link to="tec" className="no-underline"> <p>Весь блог</p></Link></div>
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
        </>
    )
}
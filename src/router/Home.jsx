import React from "react";
import "./Home.css";
import imm from '../assets/design_elem1-3c01ee42.svg'
import aa from '../assets/design_elem2-b55dec6c.svg'
import bb from '../assets/design_elem3-208a0031 (1).svg'
import img from "../assets/photo_1_2026-03-05_02-17-31.jpg"
import img1 from "../assets/photo_3_2026-03-05_02-17-31.jpg"
import img2 from "../assets/photo_2_2026-03-05_02-17-31.jpg"
function Home() {
  return (
    <header className="Home">

    <div className="a1">
      <div className="a2">
        <img src={imm} alt="" />
      </div>
      <div className="a3">
        <p className="topText">Rahbariyat va xodimlar</p>
        <h1 className="title">Yangiliklar</h1>
        <div className="line"></div>
      </div>
    </div>

     <div className="b1">
      
      <img className="aaa" src={aa} alt="" />
      <img className="ss" src={bb} alt="" />
      <div className="bgImage leftBg"></div>
      <div className="bgImage rightBg"></div>

      <div className="b2">
        <h1 className="title">Maktab raqamlari</h1>
        <div className="line"></div>
      </div>
      </div>

       <div className='asosiy'>
          <img className='img' src={img} alt='rasm'></img>
            <div className='input'>
                <span className='text'>Bog'lanish</span>
                <span className='text1'>Аdminlarimiz siz bilan bog'lanishadi.</span>
                <input type='text' placeholder='Ism'></input>
                <input type='text' placeholder='Familya'></input>
                <input type='text' placeholder='Yoshingiz'></input>
                <input type='text' placeholder='Telfon raqamingiz'></input>
                <button className='btn'>Bo'glanish</button>
            </div>
            <div className='img-div'>
                <img className='img4' src={img2} alt='rasm'></img>
            </div>
            <div className='img-div1'>
                <img className='img6' src={img1} alt='rasm'></img>
            </div>
        </div>
    </header>
  );
}

export default Home;
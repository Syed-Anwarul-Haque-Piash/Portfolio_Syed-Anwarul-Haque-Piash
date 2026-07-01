import React, { useContext } from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css";

import amping from "../../img/Amping.png";
import legend from "../../img/legend.png";
import foodies from "../../img/foodies.png"
import tech from "../../img/tech.png"
import { themeContext } from "../../Context";
const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="portfolio" id="portfolio">
      {/* heading */}
      <span style={{color: darkMode?'white': ''}}>Recent Projects</span>
      <span>Portfolio</span>

      {/* slider */}
      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        grabCursor={true}
        className="portfolio-slider"
      >
        <SwiperSlide>
          <img src={amping} alt="" />
          
        </SwiperSlide>
        <SwiperSlide>
          <img src={legend} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={foodies} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={tech} alt="" />
         
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Portfolio;

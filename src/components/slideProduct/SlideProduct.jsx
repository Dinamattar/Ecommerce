import React from "react";
import Product from "./Product";
import "./slideProduct.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";

function SlideProduct({ data, title }) {
  return (
    <div className="slide-product slide">
      <div className="container">
        <div className="top_slide">
          <h2>{title} </h2>
          <p>add bestselling products to weekly line up</p>
        </div>

        <Swiper
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          slidesPerView={5}
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper"
        >
          {data.map((item) => {
            return (
              <SwiperSlide>
                <Product  item={item}/>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideProduct;

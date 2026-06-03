import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Swiper
        pagination={{
          type: 'progressbar',
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide><img src="https://wallpaperaccess.com/full/3204074.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://img.freepik.com/premium-photo/landscape-walensee-lake-switzerland_261932-18045.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://wallpaperaccess.com/full/4087695.jpg " alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://img.freepik.com/premium-photo/dark-world-map-is-stunning-unique-way-view-our-planet-map-is-made-dark-blue-background-with-goldcolored-countries_1186216-5247.jpg" alt="" /></SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>
    </>
  );
}

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

// Install modules

const PartnersSection = () => {
    return (
      <section className="bg-white rounded-md py-6">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={2}
          slidesPerView={6}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          speed={1000} // Adjust speed for continuous effect
          grabCursor={true}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
            768: {
              slidesPerView: 6,
              spaceBetween: 0,
            },
            1024: {
              slidesPerView: 10,
              spaceBetween: 0,
            },
          }}
        >
          {/* Partner Images */}
          <SwiperSlide>
            <img src="./assets/partners/Afrika Nunya_LOGO.png" alt="Afrika Nunya" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/Global_Changemakers_Image.png" alt="Global Changemakers" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/logo-ietp-transparent.png" alt="IETP" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/png-clipart-world-bank-finance-financial-services-international-development-bank-text-trademark-thumbnail.png" alt="World Bank" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/png-transparent-logo-global-changemakers-association-brand-organization-others-blue-text-logo.png" alt="Global Changemakers Association" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/SÈMÈ-CITY.png" alt="SÈMÈ-CITY" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/The-Tony-Elumelu-Foundation.png" alt="The Tony Elumelu Foundation" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/124-1244883_climate-kic-logo-hd-png-download.png" alt="Climate KIC" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/086290768923001681408781.png" alt="Partner" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/Afrika Nunya_LOGO.png" alt="Afrika Nunya" className="h-16" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./assets/partners/Global_Changemakers_Image.png" alt="Global Changemakers" className="h-16" />
          </SwiperSlide>
        </Swiper>
      </section>
    );
  };
  
  export default PartnersSection;
  
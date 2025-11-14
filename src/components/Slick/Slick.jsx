import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// import "./App.css"; // Optional: Add your custom styles here if needed




const CarouselComponent = () => {
  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Show 3 slides at a time
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1024, // On screens smaller than 1024px
        settings: {
          slidesToShow: 5, // Show 5 slides
        },
      },
      {
        breakpoint: 768, // On screens smaller than 768px
        settings: {
          slidesToShow: 2, // Show 2 slides
        },
      },
      {
        breakpoint: 480, // On screens smaller than 480px
        settings: {
          slidesToShow: 1, // Show 1 slide
        },
      },
    ],
  };

  return (
    <div className="= px-8 md:px-10 lg:px-40 bg-surface py-10">
      <Slider {...settings}>
        {/* Add as many cards as you want */}
        <div className="p-2 md:p-8 ">
          <div className="bg-skyBlue rounded shadow-md p-4">
            <header>
              <p className="text-white">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque... </p>
            </header>
            <div className="flex justify-center mt-2">
              <img src="./assets/images/sliderImg.png" alt="" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <footer>
              <h2 className="text-center text-white font-bold text-md mt-2 ">Fati Hounni</h2>
              <p className="text-white text-center font-light">UI/UX DESIGNER</p>
            </footer>
          </div>
        </div>
        <div className="p-2 md:p-8">
          <div className="bg-skyBlue rounded shadow-md p-4">
            <header>
              <p className="text-white">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque... </p>
            </header>
            <div className="flex justify-center mt-2">
              <img src="./assets/images/sliderImg.png" alt="" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <footer>
              <h2 className="text-center text-white font-bold text-md mt-2 ">GERARD HOUNNOU</h2>
              <p className="text-white text-center font-light">UI/UX DESIGNER</p>
            </footer>
          </div>
        </div>
        <div className="p-2 md:p-8">
          <div className="bg-skyBlue rounded shadow-md p-4">
            <header>
              <p className="text-white">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque... </p>
            </header>
            <div className="flex justify-center mt-2">
              <img src="./assets/images/sliderImg.png" alt="" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <footer>
              <h2 className="text-center text-white font-bold text-md mt-2 ">David Regis</h2>
              <p className="text-white text-center font-light">Commerçant</p>
            </footer>
          </div>
        </div>
        <div className="p-2 md:p-8">
          <div className="bg-skyBlue rounded shadow-md p-4">
            <header>
              <p className="text-white">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque... </p>
            </header>
            <div className="flex justify-center mt-2">
              <img src="./assets/images/sliderImg.png" alt="" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <footer>
              <h2 className="text-center text-white font-bold text-md mt-2 ">Kodjo Koffi</h2>
              <p className="text-white text-center font-light">Guide touristique</p>
            </footer>
          </div>
        </div>
        <div className="p-2 md:p-8">
          <div className="bg-skyBlue rounded shadow-md p-4">
            <header>
              <p className="text-white">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque... </p>
            </header>
            <div className="flex justify-center mt-2">
              <img src="./assets/images/sliderImg.png" alt="" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <footer>
              <h2 className="text-center text-white font-bold text-md mt-2 ">GERARD HOUNNOU</h2>
              <p className="text-white text-center font-light">UI/UX DESIGNER</p>
            </footer>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default CarouselComponent;

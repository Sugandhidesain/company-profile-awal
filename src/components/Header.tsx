import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full h-[683px] relative overflow-hidden max-md:h-auto max-md:min-h-[600px]">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/c8bfd19eb60423666e8401a57cd2650966b60fac?width=1462"
        alt="Header background"
        className="w-[731px] h-[683px] absolute object-cover left-0 top-0"
      />
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/8a8ea067183c0f0d38de61f010310d6de9e70676?width=1100"
        alt="Construction banner"
        className="w-[550px] h-[683px] absolute object-cover right-0 top-0"
      />
      
      <nav className="flex w-[1130px] justify-between items-center absolute -translate-x-2/4 h-[92px] z-10 bg-white px-[30px] py-5 rounded-[20px] left-2/4 top-10 max-md:w-[90%] max-md:px-5 max-md:py-[15px] max-sm:h-auto max-sm:px-[15px] max-sm:py-2.5">
        <div className="flex items-center gap-3">
          <div>
            <svg width="55" height="44" viewBox="0 0 55 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-icon" style={{width: '55px', height: '42.9px'}}>
              <path d="M16.9598 4.51285C17.7034 3.41066 18.9461 2.75 20.2757 2.75H33.8149C37.0197 2.75 38.9232 6.33045 37.1308 8.98715L25.4791 26.2573C24.7355 27.3595 23.4928 28.0202 22.1632 28.0202H8.62394C5.41914 28.0202 3.51564 24.4397 5.30804 21.783L16.9598 4.51285Z" fill="#007AFF"></path>
              <path d="M21.2912 30.3622C19.9616 30.3622 18.7189 31.0229 17.9753 32.1251L16.7691 33.9129C14.9767 36.5696 16.8802 40.15 20.085 40.15H34.7243C36.0539 40.15 37.2966 39.4893 38.0402 38.3871L49.692 21.117C51.4844 18.4603 49.5809 14.8798 46.3761 14.8798H38.0992C36.7696 14.8798 35.5269 15.5405 34.7833 16.6427L26.7164 28.5994C25.9728 29.7015 24.7301 30.3622 23.4005 30.3622H21.2912Z" fill="#312ECB"></path>
            </svg>
          </div>
          <div className="flex flex-col items-start">
            <div className="text-[#080735] text-xl font-extrabold max-sm:text-lg">
              ShaynaComp
            </div>
            <div className="text-[#848FA7] text-sm font-normal max-sm:text-xs">
              Build Futuristic Dreams
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-[30px] max-md:hidden">
          <a href="#home" className="text-[#080735] text-base font-semibold cursor-pointer hover:text-[#312ECB] transition-colors">
            Home
          </a>
          <a href="#products" className="text-[#080735] text-base font-semibold cursor-pointer hover:text-[#312ECB] transition-colors">
            Products
          </a>
          <a href="#company" className="text-[#080735] text-base font-semibold cursor-pointer hover:text-[#312ECB] transition-colors">
            Company
          </a>
          <a href="#blog" className="text-[#080735] text-base font-semibold cursor-pointer hover:text-[#312ECB] transition-colors">
            Blog
          </a>
          <a href="#about" className="text-[#080735] text-base font-semibold cursor-pointer hover:text-[#312ECB] transition-colors">
            About
          </a>
        </div>
        
        <button 
          className="hidden text-2xl text-[#080735] cursor-pointer max-md:block"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          ☰
        </button>
        
        <button className="flex justify-center items-center gap-2.5 cursor-pointer bg-[#312ECB] px-5 py-3.5 rounded-xl hover:bg-[#2520a8] transition-colors">
          <span className="text-white text-base font-bold">
            Get a Quote
          </span>
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="absolute top-[120px] left-[5%] w-[90%] bg-white rounded-[20px] p-5 z-20 md:hidden shadow-lg">
          <div className="flex flex-col gap-4">
            <a href="#home" className="text-[#080735] text-base font-semibold py-2">Home</a>
            <a href="#products" className="text-[#080735] text-base font-semibold py-2">Products</a>
            <a href="#company" className="text-[#080735] text-base font-semibold py-2">Company</a>
            <a href="#blog" className="text-[#080735] text-base font-semibold py-2">Blog</a>
            <a href="#about" className="text-[#080735] text-base font-semibold py-2">About</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

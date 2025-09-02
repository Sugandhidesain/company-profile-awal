import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#080735] pt-[60px] pb-[30px] px-[75px] max-md:pt-10 max-md:pb-5 max-md:px-5">
      <div className="flex justify-between mb-10 max-md:flex-col max-md:gap-10">
        <div className="flex flex-col gap-[30px]">
          <div className="flex items-center gap-3">
            <div>
              <svg width="55" height="44" viewBox="0 0 55 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-icon" style={{width: '55px', height: '42.9px'}}>
                <path d="M16.9598 4.51285C17.7034 3.41066 18.9461 2.75 20.2757 2.75H33.8149C37.0197 2.75 38.9232 6.33045 37.1308 8.98715L25.4791 26.2573C24.7355 27.3595 23.4928 28.0202 22.1632 28.0202H8.62394C5.41914 28.0202 3.51564 24.4397 5.30804 21.783L16.9598 4.51285Z" fill="#007AFF"></path>
                <path d="M21.2912 30.3622C19.9616 30.3622 18.7189 31.0229 17.9753 32.1251L16.7691 33.9129C14.9767 36.5696 16.8802 40.15 20.085 40.15H34.7243C36.0539 40.15 37.2966 39.4893 38.0402 38.3871L49.692 21.117C51.4844 18.4603 49.5809 14.8798 46.3761 14.8798H38.0992C36.7696 14.8798 35.5269 15.5405 34.7833 16.6427L26.7164 28.5994C25.9728 29.7015 24.7301 30.3622 23.4005 30.3622H21.2912Z" fill="#312ECB"></path>
              </svg>
            </div>
            <div className="flex flex-col items-start">
              <div className="text-white text-xl font-extrabold max-sm:text-lg">
                ShaynaComp
              </div>
              <div className="text-[#848FA7] text-sm font-normal max-sm:text-xs">
                Build Futuristic Dreams
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center text-white text-lg cursor-pointer bg-[#312ECB] rounded-[50%] hover:bg-[#2520a8] transition-colors" aria-label="Facebook">
              📘
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center text-white text-lg cursor-pointer bg-[#312ECB] rounded-[50%] hover:bg-[#2520a8] transition-colors" aria-label="Twitter">
              🐦
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center text-white text-lg cursor-pointer bg-[#312ECB] rounded-[50%] hover:bg-[#2520a8] transition-colors" aria-label="Instagram">
              📷
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center text-white text-lg cursor-pointer bg-[#312ECB] rounded-[50%] hover:bg-[#2520a8] transition-colors" aria-label="LinkedIn">
              💼
            </a>
          </div>
        </div>
        
        <div className="flex gap-20 max-md:gap-10 max-sm:flex-col max-sm:gap-[30px]">
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-bold mb-2">
              Products
            </h3>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Construction
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Interior Design
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Project Management
            </a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-bold mb-2">About</h3>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Our Story
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Team
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Careers
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Press
            </a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-bold mb-2">
              Resources
            </h3>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Blog
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Case Studies
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Documentation
            </a>
            <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
              Help Center
            </a>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-[30px] border-t-[#312ECB] border-t border-solid max-md:flex-col max-md:gap-5 max-md:text-center">
        <div className="text-[#848FA7] text-sm font-normal">
          © 2024 ShaynaComp. All rights reserved.
        </div>
        <div className="flex gap-[30px]">
          <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-[#848FA7] text-sm font-normal cursor-pointer hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

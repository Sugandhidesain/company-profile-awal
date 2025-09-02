import React from 'react';

const Testimonials = () => {
  return (
    <section className="flex flex-col items-center gap-[50px] w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
      <div className="flex flex-col items-center gap-3.5">
        <div className="flex justify-center items-center gap-2.5 bg-[#F2F8FF] px-4 py-2 rounded-[50px]">
          <span className="text-[#007AFF] text-sm font-bold">
            SUCCESS CLIENTS
          </span>
        </div>
        <h2 className="text-[#080735] text-4xl font-bold leading-[45px] max-sm:text-[28px] max-sm:leading-9">
          Our Satisfied Clients From Worldwide Company
        </h2>
      </div>
      
      <div className="flex w-full justify-between items-center gap-[60px] max-md:flex-col max-md:gap-10">
        <div className="flex flex-col items-start gap-[120px] flex-1">
          <div className="px-[30px] py-0">
            <svg width="148" height="37" viewBox="0 0 148 37" fill="none" xmlns="http://www.w3.org/2000/svg" className="company-logo">
              <g clipPath="url(#clip0_1_447)">
                <path d="M43.2681 25.9218H53.7625V22.7608H46.998V10.8545H43.2681V25.9218Z" fill="#3C2B1F"></path>
                <path d="M22.3111 2.23589L18.8578 1.31055L15.9476 12.1716L13.3202 2.36617L9.86672 3.29151L12.7055 13.8856L5.63484 6.81502L3.10677 9.34309L10.8623 17.0987L1.20402 14.5108L0.278679 17.9641L10.8316 20.7918C10.7108 20.2707 10.6469 19.7277 10.6469 19.1698C10.6469 15.2207 13.8482 12.0193 17.7973 12.0193C21.7465 12.0193 24.9478 15.2207 24.9478 19.1698C24.9478 19.7241 24.8847 20.2637 24.7654 20.7818L34.356 23.3516L35.2813 19.8982L24.6864 17.0593L34.3454 14.4712L33.42 11.0178L22.8256 13.8565L29.8962 6.78599L27.3681 4.25792L19.7201 11.9059L22.3111 2.23589Z" fill="#F97316"></path>
              </g>
            </svg>
          </div>
          
          <div className="w-[565px] h-[211px] relative max-md:w-full max-sm:h-auto">
            <div className="w-[535px] h-[88px] text-[#E8EAF2] text-[300px] font-semibold leading-[300px] absolute left-0 top-0 max-sm:text-[200px] max-sm:leading-[200px]">
              "
            </div>
            <blockquote className="w-[535px] text-[#080735] text-2xl font-semibold leading-[46px] absolute h-[184px] left-[30px] top-[27px] max-md:w-full max-md:text-xl max-md:leading-9 max-sm:text-lg max-sm:leading-[30px]">
              Shayna is a leading construction company in Melbourne,
              building new homes and commercial projects that are durable,
              functional and beautiful.
            </blockquote>
          </div>
          
          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-4 px-[30px] py-0">
              <div className="w-[60px] h-[60px] relative">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/275ecad6ef95032cc0e8d352c5fa62e401be0e89?width=168"
                  alt="Sirania - CRO Kamikapan"
                  className="w-[84px] h-[86px] absolute left-[-7px] object-cover -top-2"
                />
              </div>
              <div className="flex flex-col justify-center items-start gap-1">
                <div className="text-[#080735] text-base font-bold">
                  Sirania
                </div>
                <div className="text-[#848FA7] text-sm font-normal">
                  CRO Kamikapan
                </div>
              </div>
            </div>
            
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0.5L14.6942 8.7918H23.4127L16.3593 13.9164L19.0534 22.2082L12 17.0836L4.94658 22.2082L7.64074 13.9164L0.587322 8.7918H9.30583L12 0.5Z" fill="#FFB64A"></path>
                </svg>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2.5 w-full">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-10 h-1 bg-[#E8EAF2] rounded-[50px]" />
              ))}
            </div>
          </div>
        </div>
        
        <div className="w-[470px] h-[550px] relative">
          <div className="w-[470px] h-[550px] absolute bg-[#D9D9D9] rounded-[20px] left-0 top-0" />
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/aa555dcb25133df7b788dec42732cb16db624212?width=2266"
            alt="Client testimonial"
            className="w-[1133px] h-[757px] absolute left-[-332px] top-[-135px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

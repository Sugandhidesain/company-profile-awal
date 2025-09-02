import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Partners from '@/components/Partners';
import Principles from '@/components/Principles';
import Statistics from '@/components/Statistics';
import Products from '@/components/Products';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Awards from '@/components/Awards';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="w-full bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"
      />
      
      <main>
        <Header />
        <Hero />
        <Partners />
        <Principles />
        <Statistics />
        <Products />
        <Team />
        <Testimonials />
        <Awards />
        
        <section className="w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
          <div className="flex items-center gap-[60px] mb-[60px] max-md:flex-col max-md:gap-10">
            <div className="flex-1">
              <h2 className="text-[#080735] text-4xl font-bold leading-[45px] mb-5 max-sm:text-[28px] max-sm:leading-9">
                Our Satisfied Clients From Worldwide Company
              </h2>
              <p className="text-[#848FA7] text-base font-normal leading-[30px]">
                Shayna is an award-winning construction company with a team of
                skilled craftsmen and women who have over 100 years of combined
                experience in the construction industry. We specialize in
                building new homes and commercial projects that are durable,
                functional and beautiful.
              </p>
            </div>
            <div className="w-[400px] h-[300px] overflow-hidden rounded-[20px]">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/aa555dcb25133df7b788dec42732cb16db624212?width=2266"
                alt="Construction workers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-[repeat(4,1fr)] gap-[30px] max-md:grid-cols-[repeat(2,1fr)] max-sm:grid-cols-[1fr]">
            <article className="flex flex-col items-center gap-5 text-center">
              <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl text-[#312ECB] bg-[#F2F8FF] rounded-[50%]">
                🏆
              </div>
              <div>
                <h3 className="text-[#080735] text-lg font-bold">
                  Award Winning Company
                </h3>
                <p className="text-[#848FA7] text-sm font-normal leading-5">
                  We have won multiple awards for our outstanding work
                </p>
              </div>
            </article>
            
            <article className="flex flex-col items-center gap-5 text-center">
              <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl text-[#312ECB] bg-[#F2F8FF] rounded-[50%]">
                👥
              </div>
              <div>
                <h3 className="text-[#080735] text-lg font-bold">
                  Professional Team
                </h3>
                <p className="text-[#848FA7] text-sm font-normal leading-5">
                  Our team consists of highly skilled professionals
                </p>
              </div>
            </article>
            
            <article className="flex flex-col items-center gap-5 text-center">
              <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl text-[#312ECB] bg-[#F2F8FF] rounded-[50%]">
                ⏰
              </div>
              <div>
                <h3 className="text-[#080735] text-lg font-bold">
                  On Time Delivery
                </h3>
                <p className="text-[#848FA7] text-sm font-normal leading-5">
                  We always deliver projects on time and within budget
                </p>
              </div>
            </article>
            
            <article className="flex flex-col items-center gap-5 text-center">
              <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl text-[#312ECB] bg-[#F2F8FF] rounded-[50%]">
                🛡️
              </div>
              <div>
                <h3 className="text-[#080735] text-lg font-bold">
                  Quality Assurance
                </h3>
                <p className="text-[#848FA7] text-sm font-normal leading-5">
                  We ensure the highest quality in all our projects
                </p>
              </div>
            </article>
          </div>
        </section>
        
        <FAQ />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;

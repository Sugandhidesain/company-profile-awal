import React from 'react';

const Partners = () => {
  const partnerLogos = [
    {
      id: 1,
      svg: `<svg width="150" height="36" viewBox="0 0 150 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1_278)">
          <path d="M45.8357 24.7065H56.3301V21.5456H49.5656V9.63922H45.8357V24.7065Z" fill="#340E0E"></path>
          <path d="M62.5477 22.5992C61.0515 22.5992 60.2718 21.2927 60.2718 19.3329C60.2718 17.3731 61.0515 16.0455 62.5477 16.0455C64.0439 16.0455 64.8447 17.3731 64.8447 19.3329C64.8447 21.2927 64.0439 22.5992 62.5477 22.5992ZM62.5688 25.0437C66.0458 25.0437 68.3217 22.5782 68.3217 19.3329C68.3217 16.0876 66.0458 13.6221 62.5688 13.6221C59.1128 13.6221 56.7947 16.0876 56.7947 19.3329C56.7947 22.5782 59.1128 25.0437 62.5688 25.0437Z" fill="#340E0E"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M18.4616 35.2431C28.1603 35.2431 36.0226 27.3808 36.0226 17.6822C36.0226 7.98354 28.1603 0.121216 18.4616 0.121216C8.76295 0.121216 0.90065 7.98354 0.90065 17.6822C0.90065 27.3808 8.76295 35.2431 18.4616 35.2431ZM23.9401 8.30186C24.2067 7.35462 23.2875 6.7945 22.448 7.3926L10.7288 15.7413C9.81831 16.3899 9.96151 17.6822 10.9439 17.6822H14.0299V17.6583H20.0443L15.1437 19.3874L12.9832 27.0625C12.7166 28.0098 13.6357 28.5699 14.4753 27.9718L26.1945 19.6231C27.105 18.9745 26.9617 17.6822 25.9794 17.6822H21.2996L23.9401 8.30186Z" fill="#F15757"></path>
        </g>
      </svg>`
    },
    {
      id: 2,
      svg: `<svg width="150" height="36" viewBox="0 0 150 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1_290)">
          <path d="M45.5924 25.7472H56.0869V22.5862H49.3224V10.6799H45.5924V25.7472Z" fill="#2F234F"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M18.2183 35.4057C27.9171 35.4057 35.7793 27.5434 35.7793 17.8448C35.7793 8.14612 27.9171 0.283813 18.2183 0.283813C8.51968 0.283813 0.657379 8.14612 0.657379 17.8448C0.657379 27.5434 8.51968 35.4057 18.2183 35.4057ZM20.9289 13.8519C22.4258 12.3549 22.4258 9.92791 20.9289 8.43093C19.4319 6.93396 17.0049 6.93396 15.5079 8.43093C14.011 9.92791 14.011 12.3549 15.5079 13.8519L18.2183 16.5624L20.9289 13.8519Z" fill="#7F57F1"></path>
        </g>
      </svg>`
    },
    {
      id: 3,
      svg: `<svg width="149" height="36" viewBox="0 0 149 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.1046 25.4216H54.5991V22.2606H47.8346V10.3543H44.1046V25.4216Z" fill="#3C2B1F"></path>
        <path d="M22.7111 1.73583L19.2578 0.810486L16.3476 11.6716L13.7202 1.86611L10.2667 2.79145L13.1055 13.3855L6.03485 6.31495L3.50678 8.84302L11.2623 16.5987L1.60402 14.0107L0.67868 17.4641L11.2316 20.2917C11.1108 19.7706 11.0469 19.2276 11.0469 18.6697C11.0469 14.7206 14.2482 11.5192 18.1973 11.5192C22.1465 11.5192 25.3478 14.7206 25.3478 18.6697C25.3478 19.224 25.2847 19.7637 25.1654 20.2817L34.756 22.8515L35.6813 19.3981L25.0864 16.5592L34.7454 13.9711L33.82 10.5177L23.2256 13.3565L30.2962 6.28593L27.7681 3.75786L20.1201 11.4059L22.7111 1.73583Z" fill="#F97316"></path>
      </svg>`
    },
    {
      id: 4,
      svg: `<svg width="147" height="34" viewBox="0 0 147 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1_319)">
          <path d="M42.0297 24.65H51.6795V21.9022H44.9722V9.07178H42.0297V24.65Z" fill="#23216E"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M17.3488 0C7.95991 0 0.348755 7.61116 0.348755 17C9.7376 17 17.3488 9.38885 17.3488 0Z" fill="#45D2B0"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M17.3488 34C26.7376 34 34.3488 26.3888 34.3488 17C24.9599 17 17.3488 24.6112 17.3488 34Z" fill="#45D2B0"></path>
        </g>
      </svg>`
    },
    {
      id: 5,
      svg: `<svg width="148" height="36" viewBox="0 0 148 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1_334)">
          <path d="M43.2489 25.2822H53.7433V22.1212H46.9789V10.2148H43.2489V25.2822Z" fill="#2F234F"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M8.04749 3.41691C6.79131 4.29528 5.65537 5.33379 4.66928 6.50284C8.69891 6.12873 13.8184 6.73961 19.7621 9.71148C26.1092 12.8849 31.2201 12.9922 34.7771 12.3061C34.4543 11.3289 34.048 10.3898 33.5667 9.49697C29.4949 9.92642 24.2749 9.35798 18.1914 6.31633C14.3284 4.3848 10.9231 3.58913 8.04749 3.41691Z" fill="#7F57F1"></path>
        </g>
      </svg>`
    }
  ];

  return (
    <section className="flex flex-col items-center gap-5 w-full px-[150px] py-20 max-md:px-5 max-md:py-[60px]">
      <h2 className="text-[#080735] text-center text-lg font-bold">
        Trusted by 500+ Top Leaders Worldwide
      </h2>
      
      <div className="flex items-center gap-5 flex-wrap justify-center max-sm:flex-col max-sm:items-center">
        {partnerLogos.map((logo) => (
          <div key={logo.id} className="flex flex-col justify-center items-center gap-2.5 border p-4 rounded-[18px] border-solid border-[#E8EAF2] hover:shadow-md transition-shadow">
            <div dangerouslySetInnerHTML={{ __html: logo.svg }} />
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-5 flex-wrap justify-center max-sm:flex-col max-sm:items-center mt-5">
        {partnerLogos.slice(0, 5).map((logo, index) => (
          <div key={`second-row-${index}`} className="flex flex-col justify-center items-center gap-2.5 border p-4 rounded-[18px] border-solid border-[#E8EAF2] hover:shadow-md transition-shadow">
            <div dangerouslySetInnerHTML={{ __html: logo.svg }} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Partners;

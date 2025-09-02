import React from 'react';

const Products = () => {
  const products = [
    {
      id: 1,
      title: "Office Integrated with Biggest Data Server Center",
      description: "Shayna is an award-winning construction company with a team of skilled craftsmen and women who have over 100 years of combined experience in the construction industry.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/cabd81ab42a586ce63ef72b49f0257e86eec3705?width=2006",
      badges: [
        {
          icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 9V7C2 4 4 2 7 2H17C20 2 22 4 22 7V9" stroke="white" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M2 15V17C2 20 4 22 7 22H17C20 22 22 20 22 17V15" stroke="white" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>`,
          text: "Secure Patent and Scaling Up"
        },
        {
          icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.17001 7.43994L12 12.5499L20.77 7.46991" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M12 21.61V12.54" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>`,
          text: "Office Integrated with Biggest Data Server Center"
        }
      ],
      layout: "left"
    },
    {
      id: 2,
      title: "Beautiful Theme Park Family and Kids Friendly",
      description: "Shayna is an award-winning construction company with a team of skilled craftsmen and women who have over 100 years of combined experience in the construction industry.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/aa555dcb25133df7b788dec42732cb16db624212?width=2266",
      badges: [
        {
          icon: "🏢",
          text: "Beautiful Theme Park Family and Kids Friendly"
        }
      ],
      layout: "right"
    },
    {
      id: 3,
      title: "Public City Center Park with Super Mall & Airport",
      description: "Shayna is an award-winning construction company with a team of skilled craftsmen and women who have over 100 years of combined experience in the construction industry.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/cabd81ab42a586ce63ef72b49f0257e86eec3705?width=2006",
      badges: [
        {
          icon: "🏗️",
          text: "Public City Center Park with Super Mall & Airport"
        }
      ],
      layout: "left"
    }
  ];

  return (
    <section className="flex flex-col items-start gap-20 w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
      {products.map((product) => (
        <article key={product.id} className={`flex w-full justify-center items-center gap-[60px] max-md:flex-col max-md:gap-10 ${product.layout === 'right' ? 'flex-row-reverse' : ''}`}>
          <div className="w-[470px] h-[550px] relative max-md:w-full max-md:max-w-[400px]">
            <div className="w-[374px] h-[510px] absolute left-[50px] top-[30px] max-sm:w-[calc(100%_-_50px)] max-sm:left-[25px]">
              {product.layout === 'left' && (
                <div className="w-[354px] h-[490px] border absolute rounded-[20px] border-solid border-[#312ECB] left-5 top-5 max-sm:w-[calc(100%_-_20px)] max-sm:left-2.5 max-sm:top-2.5" />
              )}
              <div className="w-[354px] h-[490px] absolute bg-[#D9D9D9] rounded-[20px] left-0 top-0 max-sm:w-full" />
              <img
                src={product.image}
                alt={product.title}
                className="w-[1003px] h-[671px] absolute left-[-297px] top-[-122px] object-cover"
              />
            </div>
            
            {product.badges.map((badge, index) => (
              <div key={index} className={`flex items-center gap-2.5 shadow-[0_12px_30px_0_rgba(8,7,53,0.18)] absolute bg-white px-4 py-3.5 rounded-3xl ${
                index === 0 ? 'w-[198px] h-[76px] left-5 top-[396px] max-sm:w-auto max-sm:max-w-[calc(100%_-_20px)] max-sm:left-2.5' :
                index === 1 ? 'flex-col justify-center items-start w-[131px] h-32 right-5 top-[85px] max-sm:w-auto max-sm:max-w-[120px] max-sm:right-2.5' :
                '-translate-x-2/4 left-2/4 bottom-[50px]'
              }`}>
                <div className="flex w-12 justify-center items-center gap-2.5 bg-[#007AFF] px-5 py-3 rounded-[50px]">
                  <div dangerouslySetInnerHTML={{ __html: badge.icon }} />
                </div>
                <div className="text-[#080735] text-sm font-semibold">
                  {badge.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col items-start gap-[30px] flex-1">
            <div className="flex flex-col items-start gap-5">
              <h3 className="text-[#080735] text-4xl font-bold leading-[45px] max-sm:text-[28px] max-sm:leading-9">
                {product.title}
              </h3>
              <p className="text-[#848FA7] text-base font-normal leading-[30px]">
                {product.description}
              </p>
            </div>
            <button className="flex justify-center items-center gap-2.5 cursor-pointer bg-[#080735] px-5 py-3.5 rounded-xl hover:bg-[#1a1a1a] transition-colors">
              <span className="text-white text-base font-bold">
                Explore Now
              </span>
            </button>
          </div>
        </article>
      ))}
    </section>
  );
};

export default Products;

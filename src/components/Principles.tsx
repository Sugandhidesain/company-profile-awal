import React from 'react';

const Principles = () => {
  const principles = [
    {
      id: 1,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/25e5ce632e1e8382cfeffc93616879be7a5c1266?width=713",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/dc471fdab3d70b59a039186ae87293539b4ba0d9?width=110",
      title: "Prioritize Trust",
      description: "Shayna is an award-winning ametia construction company with lorem"
    },
    {
      id: 2,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/e276f1234a7db65b8cc92a2ce72e8509c7b7fae8?width=713",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/f9c9384ba51927e05d46813c416ee8ad37876f48?width=110",
      title: "Professional People",
      description: "Shayna is an award-winning ametia construction company with lorem"
    },
    {
      id: 3,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/174dc44a517731faf4ded7d58151d235ef09cd5f?width=713",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/5c3dfa9ef4c58c35569ed6048c414a79b5bde252?width=110",
      title: "Eco Friendly Concept",
      description: "Shayna is an award-winning ametia construction company with lorem"
    }
  ];

  return (
    <section className="flex flex-col items-start gap-[30px] w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
      <div className="flex justify-between items-center w-full max-md:flex-col max-md:gap-5 max-md:items-start">
        <div className="flex flex-col items-start gap-3.5">
          <div className="flex justify-center items-center gap-2.5 bg-[#F2F8FF] px-4 py-2 rounded-[50px]">
            <span className="text-[#007AFF] text-sm font-bold">
              OUR PRINCIPLES
            </span>
          </div>
          <h2 className="text-[#080735] text-4xl font-bold leading-[45px] max-sm:text-[28px] max-sm:leading-9">
            We Might Best Choice For Your Company
          </h2>
        </div>
        <button className="flex justify-center items-center gap-2.5 cursor-pointer bg-[#080735] px-5 py-3.5 rounded-xl hover:bg-[#1a1a1a] transition-colors">
          <span className="text-white text-base font-bold">
            Explore More
          </span>
        </button>
      </div>
      
      <div className="flex w-full items-start gap-[30px] max-md:flex-col">
        {principles.map((principle) => (
          <article key={principle.id} className="flex flex-col items-start gap-[30px] flex-1 border rounded-[20px] border-solid border-[#E8EAF2] hover:shadow-lg transition-shadow">
            <img
              src={principle.image}
              alt={principle.title}
              className="h-[200px] w-full object-cover rounded-[20px_20px_0_0]"
            />
            <div className="flex flex-col items-start gap-5 w-full pt-0 pb-[30px] px-[30px]">
              <img
                src={principle.icon}
                alt={`${principle.title} icon`}
                className="w-[55px] h-[55px]"
              />
              <div className="flex flex-col items-start gap-1 w-full">
                <h3 className="text-[#080735] text-xl font-bold w-full">
                  {principle.title}
                </h3>
                <p className="text-[#848FA7] text-base font-normal leading-[30px] w-full">
                  {principle.description}
                </p>
              </div>
              <button className="text-[#312ECB] text-base font-semibold cursor-pointer hover:text-[#2520a8] transition-colors">
                Learn More
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Principles;

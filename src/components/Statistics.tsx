import React from 'react';

const Statistics = () => {
  const stats = [
    { number: "189,409", label: "Projects" },
    { number: "198", label: "Teams" },
    { number: "$912bn", label: "Revenue" },
    { number: "4.9/5", label: "Rating" }
  ];

  return (
    <section className="w-full bg-[#080735] px-0 py-[60px]">
      <div className="flex justify-center items-center gap-[100px] max-w-[1130px] mx-auto my-0 max-md:flex-wrap max-md:gap-10 max-sm:flex-col max-sm:gap-[30px]">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="text-white text-5xl font-extrabold">{stat.number}</div>
            <div className="text-[#848FA7] text-base font-normal">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;

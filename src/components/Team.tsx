import React from 'react';

const Team = () => {
  const teamMembers = [
    { name: "Angga Risky", role: "Founder & CEO" },
    { name: "Aldi Taher", role: "UI/UX Designer" },
    { name: "Yonna Karisa", role: "Business Development" },
    { name: "Masayoshi Son", role: "Investor Relations" },
    { name: "Wildan Aditya", role: "Product Manager" },
    { name: "Andi Sudrajat", role: "Engineering Manager" },
    { name: "Putri Titian", role: "Quality Assurance" }
  ];

  return (
    <section className="w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
      <div className="text-center mb-[50px]">
        <h2 className="text-[#080735] text-4xl font-bold leading-[45px] max-sm:text-[28px] max-sm:leading-9">
          We Share Same Dreams Change The World
        </h2>
      </div>
      
      <div className="grid grid-cols-[repeat(4,1fr)] gap-[30px] max-w-[1130px] mx-auto my-0 max-md:grid-cols-[repeat(2,1fr)] max-md:gap-5 max-sm:grid-cols-[1fr]">
        {teamMembers.map((member, index) => (
          <article key={index} className="flex flex-col items-center gap-5">
            <div className="w-[120px] h-[120px] overflow-hidden rounded-[50%]">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/275ecad6ef95032cc0e8d352c5fa62e401be0e89?width=168"
                alt={`${member.name} - ${member.role}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center">
              <h3 className="text-[#080735] text-lg font-bold mb-1">
                {member.name}
              </h3>
              <p className="text-[#848FA7] text-sm font-normal">
                {member.role}
              </p>
            </div>
          </article>
        ))}
        
        <div className="flex flex-col items-center gap-5 justify-center">
          <div className="w-[120px] h-[120px] flex items-center justify-center text-2xl text-[#312ECB] bg-[#F2F8FF] rounded-[50%] cursor-pointer hover:bg-[#e6f3ff] transition-colors">
            <span>+</span>
          </div>
          <div className="text-center">
            <h3 className="text-[#080735] text-lg font-bold mb-1">
              View All
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;

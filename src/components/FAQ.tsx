import React, { useState } from 'react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What kind of ShaynaComp you can offer?",
      answer: "We offer comprehensive construction services including residential homes, commercial buildings, infrastructure projects, and specialized construction solutions. Our team has expertise in modern construction techniques and sustainable building practices."
    },
    {
      question: "What insurance provided for you guys?",
      answer: "We provide comprehensive insurance coverage including general liability, workers' compensation, professional indemnity, and project-specific insurance. All our projects are fully insured to protect both our clients and our team."
    },
    {
      question: "What if we have some development?",
      answer: "We offer ongoing development and maintenance services for all our projects. Our team can handle expansions, renovations, and upgrades to ensure your property continues to meet your evolving needs."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="w-full px-[75px] py-20 max-md:px-5 max-md:py-[60px]">
      <div className="flex justify-between items-center mb-[50px] max-md:flex-col max-md:gap-5 max-md:items-start">
        <h2 className="text-[#080735] text-4xl font-bold leading-[45px] max-sm:text-[28px] max-sm:leading-9">
          Frequently Asked Questions
        </h2>
        <button className="flex justify-center items-center gap-2.5 cursor-pointer bg-[#080735] px-5 py-3.5 rounded-xl hover:bg-[#1a1a1a] transition-colors">
          <span className="text-white text-base font-bold">Contact Us</span>
        </button>
      </div>
      
      <div className="flex flex-col gap-5 max-w-[800px]">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded-xl border-solid border-[#E8EAF2] overflow-hidden">
            <button
              className="flex justify-between items-center w-full text-[#080735] text-lg font-semibold p-5 text-left hover:bg-gray-50 transition-colors"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openFAQ === index}
            >
              <span>{faq.question}</span>
              <span className={`transform transition-transform ${openFAQ === index ? 'rotate-45' : ''}`}>
                +
              </span>
            </button>
            {openFAQ === index && (
              <div className="px-5 pb-5">
                <p className="text-[#848FA7] text-base leading-[24px]">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;

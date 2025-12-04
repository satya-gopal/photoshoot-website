import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="border-b border-gray-700/50">
      <button
        onClick={onToggle}
        className="w-full py-6 px-6 flex items-center justify-between text-left hover:bg-gray-900/30 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <h3 className="text-white text-lg md:text-xl font-light tracking-wide pr-4">
          {question}
        </h3>
        <ChevronDown
          className={`w-6 h-6 text-[#FFA500] flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div 
          className="px-6 pb-6 text-gray-300 text-base md:text-lg leading-relaxed font-light"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What types of photoshoots do you offer?",
      answer:
        "We specialise in baby and kids photoshoots, pre-birthday and cake smash sessions, <a href='#maternityshoot' class='text-[#FFA500] hover:text-[#FF8C00] underline transition-colors'>maternity shoots</a>, <a href='#couplephotoshoot' class='text-[#FFA500] hover:text-[#FF8C00] underline transition-colors'>couple</a> and <a href='#prepostweddings' class='text-[#FFA500] hover:text-[#FF8C00] underline transition-colors'>pre & post wedding shoots</a>, model portfolios and family portraits. All shoots happen at our <a href='#packages' class='text-[#FFA500] hover:text-[#FF8C00] underline transition-colors'>indoor photoshoot studio in Hyderabad.</a>",
    },
    {
      question: "How long does a baby photoshoot session take?",
      answer:
        "A typical <a href='#babyshoot' class='text-[#FFA500] hover:text-[#FF8C00] underline transition-colors'>Baby PhotoShoot</a> takes 1.5 to 3 hours, depending on the baby's mood and the number of setups you choose. We keep enough buffer time for feeding, breaks and outfit changes so the baby stays comfortable.",
    },
    {
      question: "Do you provide dresses, props and themes?",
      answer:
        "Yes, we have a good collection of baby costumes, maternity gowns, themed backdrops and props. You can also bring your own outfits or special items and we will style the sets around them.",
    },
    {
        question: "Where is Shooting Zone Hyderabad located?",
        answer: `
          Our studio is located at 5th floor, Shekar Arcade IT Cell,
          <h1 class="text-gray-300 text-base font-light leading-relaxed m-0 p-0">
            Mumbai Highway Rd
          </h1>
          <h1 class="text-gray-300 text-base font-light leading-relaxed m-0 p-0">
            RC Reddy Colony
          </h1>
          <h1 class="text-gray-300 text-base font-light leading-relaxed m-0 p-0">
            Hyderabad, Telangana 502032
          </h1>
          It's easy to reach from most parts of the city and has convenient parking.
        `
      }
      
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-black w-full py-16 md:py-24 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-white text-center mb-12 md:mb-16 tracking-[0.2em] font-light">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* FAQ Items */}
        <div className="bg-gradient-to-b from-gray-900/50 to-black rounded-2xl shadow-2xl overflow-hidden border border-gray-800/30">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Optional: Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-base md:text-lg mb-6 font-light">
            Still have questions? We're here to help!
          </p>
          <a
            href={`https://wa.me/9000375863?text=${encodeURIComponent(
              "Hello Shooting Zone Hyderabad, I have questions related to the shoots."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#FFA500] text-black px-8 py-3 rounded-full font-semibold tracking-wider hover:bg-[#FF8C00] transition-colors text-sm md:text-base"
          >
            CONTACT US
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

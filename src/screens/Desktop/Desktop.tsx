import { useContent } from "../../hooks/useContent";

export const Hero = (): JSX.Element => {
  const { getSection } = useContent();
  
  const heroSection = getSection('hero');
  const title = heroSection?.title || 'Baby Shooting Zone';
  const description = heroSection?.description || 'Where Little Moments become Lifelong Memories';

  return (
    <div
      id="home"
      className="relative w-full flex justify-center h-[713px] bg-[#0d1c28]"
    >
      {/* 🔥 Hidden SEO Heading using Tailwind (sr-only) */}
      <h1 className="sr-only">
        Best Photoshoot Studio in Hyderabad – Shooting Zone Hyderabad
      </h1>

      <h3 className="sr-only">
        Indoor photoshoot place in Hyderabad for baby, kids, maternity, couple and pre & post wedding shoots.
      </h3>

      {/* Hero Content (your UI unchanged) */}
      <section className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <>
           <div
          className="font-light text-white text-2xl md:text-4xl lg:text-[80px] leading-tight md:leading-[normal] text-center md:whitespace-nowrap select-none"
          style={{ fontFamily: "'TAN-PEARL', Helvetica" }}
        >
          {title}
        </div>
          <p
            className="mt-6 md:mt-[34px] font-normal text-white text-sm md:text-2xl  tracking-wide leading-normal  text-center px-4 select-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            {description}
          </p>
        </>
      </section>
    </div>
  );
};

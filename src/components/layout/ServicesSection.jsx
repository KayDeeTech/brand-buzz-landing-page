import heroImg from "../../assets/images/agency.jpg";
import Button from "../ui/Button";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sophia Martinez",
    title: "Brand Strategist",
    image: "https://i.pravatar.cc/150?img=12",
    testimony:
      "Working with BrandBuzz was a game-changer! Their design and marketing expertise took our brand to the next level.",
    rating: 5,
  },
  {
    name: "David Johnson",
    title: "Product Manager",
    image: "https://i.pravatar.cc/150?img=23",
    testimony:
      "Their attention to detail and understanding of our goals made the entire process seamless and rewarding.",
    rating: 4,
  },
  {
    name: "Emily Chen",
    title: "Creative Director",
    image: "https://i.pravatar.cc/150?img=47",
    testimony:
      "I’ve never worked with a more professional and creative team. They truly brought our vision to life!",
    rating: 5,
  },
  {
    name: "Michael Adams",
    title: "Founder, NovaTech",
    image: "https://i.pravatar.cc/150?img=55",
    testimony:
      "BrandBuzz helped us reimagine our identity. We saw a 200% increase in customer engagement.",
    rating: 5,
  },
  {
    name: "Isabella Lopez",
    title: "Social Media Manager",
    image: "https://i.pravatar.cc/150?img=33",
    testimony:
      "Their marketing insights are on point. Our social presence has never been stronger.",
    rating: 4,
  },
  {
    name: "James Parker",
    title: "Operations Head",
    image: "https://i.pravatar.cc/150?img=5",
    testimony:
      "Professional, creative, and results-driven. Highly recommended for anyone serious about growth.",
    rating: 5,
  },
  {
    name: "Olivia Thompson",
    title: "UX Designer",
    image: "https://i.pravatar.cc/150?img=29",
    testimony:
      "Loved how they captured the spirit of our brand and turned it into a stunning experience.",
    rating: 5,
  },
  {
    name: "Liam Anderson",
    title: "CEO, Horizon Group",
    image: "https://i.pravatar.cc/150?img=16",
    testimony:
      "Their team exceeded all expectations. Our project launched early and with outstanding quality.",
    rating: 5,
  },
  {
    name: "Ava Patel",
    title: "Marketing Analyst",
    image: "https://i.pravatar.cc/150?img=45",
    testimony:
      "The team was responsive and knowledgeable. Their strategy improved our conversion rates dramatically.",
    rating: 4,
  },
  {
    name: "Ethan Brown",
    title: "Creative Consultant",
    image: "https://i.pravatar.cc/150?img=61",
    testimony:
      "If you need creativity and data-driven results, BrandBuzz is the best choice you can make.",
    rating: 5,
  },
];

function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Number of cards to show depends on screen size
  const getVisibleCount = () => {
    if (window.innerWidth >= 1024) return 3; // lg+
    if (window.innerWidth >= 768) return 2; // md
    return 1; // mobile
  };

  const visibleCount = getVisibleCount();

  const prevSlide = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - visibleCount : prev - 1
    );

  const nextSlide = () =>
    setCurrentIndex((prev) =>
      prev + visibleCount >= testimonials.length ? 0 : prev + 1
    );

  const visibleTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  if (visibleTestimonials.length < visibleCount) {
    visibleTestimonials.push(
      ...testimonials.slice(0, visibleCount - visibleTestimonials.length)
    );
  }

  return (
    <section
      id="services"
      className="min-h-screen flex flex-col items-center justify-center py-20 px-6"
    >
      <div className="relative bg-white min-h-screen flex flex-col justify-center items-center overflow-hidden">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-center px-8 space-y-8 md:space-y-0 md:space-x-12 relative z-10">
          <div className="text-center md:text-left max-w-xl">
            <h2 className="text-4xl font-bold text-dark">
              Our <span className="text-amber-500">Agency</span>
            </h2>
            <p className="mt-6 text-lg text-gray-700">
              We believe in the power of data. Our analytics-driven approach
              ensures every decision is backed by insights, maximizing your ROI
              and driving measurable results. Let’s turn your data into
              actionable insights tailored to your business goals.
            </p>
            <Button className="mt-6">Get Started</Button>
          </div>

          <div className="hidden md:block">
            <img
              src={heroImg}
              alt="Hero"
              className="w-[450px] h-auto max-w-none"
            />
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-20 text-center px-4 w-full max-w-7xl">
          <h2 className="text-4xl font-bold text-dark mb-2">
            What <span className="text-amber-500">Clients</span> Say!
          </h2>
          <p className="text-gray-700 text-sm mb-10">
            See What Our Clients Say About Us
          </p>

          <div className="relative flex items-center justify-center w-full">
            {/* Prev Button */}
            <button
              onClick={prevSlide}
              className="absolute left-0 p-2 bg-white rounded-full shadow-md hover:bg-amber-500 hover:text-white transition"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Cards Container */}
            <div
              className={`grid gap-6 px-10 w-full justify-center
                ${
                  visibleCount === 1
                    ? "grid-cols-1"
                    : visibleCount === 2
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }`}
            >
              {visibleTestimonials.map(
                ({ name, title, image, rating, testimony }, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-lg rounded-xl p-6 text-left flex flex-col w-full max-w-sm mx-auto"
                  >
                    <div className="flex space-x-4 items-center">
                      <img
                        src={image}
                        alt={name}
                        className="w-16 h-16 rounded-full object-cover border-4 border-amber-500"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {name}
                        </h3>
                        <p className="text-amber-600 text-sm">{title}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-gray-600 italic">{`"${testimony}"`}</p>

                    <div className="flex mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={`${
                            i < rating
                              ? "text-amber-500 fill-amber-500"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-0 p-2 bg-white rounded-full shadow-md hover:bg-amber-500 hover:text-white transition"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

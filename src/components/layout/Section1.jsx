import sideImg from "../../assets/images/sideimg.png";
import Button from "../ui/Button";
import dots from "../../assets/patterns/004.png";

function Section1() {
  const steps = [
    { id: 1, title: "Contact Us", description: "Get in touch with our team." },
    { id: 2, title: "Consult", description: "Discuss your requirements." },
    { id: 3, title: "Place Order", description: "Confirm your order details." },
    { id: 4, title: "Payment", description: "Complete the payment process." },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center py-20 px-6 bg-orange-100/30 shadow-xl"
    >
      {/* Left Image */}
      <div className="hidden md:block">
        <img
          src={sideImg}
          alt="Side Illustration"
          className="w-[400px] h-auto max-w-none drop-shadow-lg"
        />
      </div>

      {/* Right Content */}
      <div className="text-left max-w-lg mt-10 md:mt-0 md:ml-10">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-gray-800">
          Simple <span className="text-amber-500">Solutions!</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          We understand that no two businesses are alike. That’s why we take the
          time to understand your unique needs and tailor our services to fit
          your specific goals.
        </p>

        {/* Vertical Step List */}
        <div className="mt-12 relative pl-10">
          {steps.map((step, index) => (
            <div key={step.id} className="relative mb-12 last:mb-0">
              {/* Number Circle */}
              <div className="absolute -left-[34px] top-0 flex items-center justify-center w-14 h-14 rounded-full bg-amber-500 text-white text-lg font-bold shadow-md">
                {step.id}
              </div>

              {/* Connector Line (extends perfectly between circles) */}
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(-8px)] top-14 h-[calc(100%+10px)] border-l-4 border-amber-300"></div>
              )}

              {/* Step Title */}
              <div className="ml-14 leading-tight">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
          <img
            src={dots}
            alt="decorative pattern"
            className="absolute bottom-8 right-8 w-38 opacity-60 select-none pointer-events-none"
          />
        </div>

        <div className="flex items-center mt-6 justify-between">
          <Button>Get Started</Button>
          <Button type="secondary" className="ml-4">
            Read More
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Section1;

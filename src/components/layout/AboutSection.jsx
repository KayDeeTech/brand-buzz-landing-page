import { Rocket, Sparkles, Palette, Megaphone } from "lucide-react";

function AboutSection() {
  const features = [
    {
      id: 1,
      icon: <Rocket className="text-white" size={24} />,
      bgColor: "bg-amber-500",
      title: "Fast Delivery",
      desc: "We ensure timely delivery so your projects never miss a deadline.",
    },
    {
      id: 2,
      icon: <Sparkles className="text-white" size={24} />,
      bgColor: "bg-blue-500",
      title: "Creative Design",
      desc: "Our designs stand out and bring your brand’s story to life.",
    },
    {
      id: 3,
      icon: <Palette className="text-white" size={24} />,
      bgColor: "bg-green-500",
      title: "Custom Branding",
      desc: "Tailor-made brand solutions that match your unique identity.",
    },
    {
      id: 4,
      icon: <Megaphone className="text-white" size={24} />,
      bgColor: "bg-pink-500",
      title: "Marketing Strategy",
      desc: "We craft campaigns that help you connect and convert effectively.",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center py-20 px-6 bg-gray-50"
    >
      {/* Header */}
      <div className="text-center max-w-2xl">
        <h2 className="text-3xl font-bold text-gray-800">
          We Provide The Best <span className="text-amber-500">Services</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Our team of experts is dedicated to delivering top-notch solutions
          tailored to your business needs.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="relative bg-white shadow-md rounded-lg p-10 pt-12 hover:shadow-lg transition duration-300"
          >
            {/* Icon */}
            <div
              className={`absolute -top-5 left-5 w-20 h-20 rounded-xl flex items-center justify-center ${feature.bgColor}`}
            >
              {feature.icon}
            </div>

            {/* Content */}
            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              {feature.title}
            </h3>
            <p className="text-gray-600 mt-2">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutSection;

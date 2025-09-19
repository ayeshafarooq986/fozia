const AboutPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-green-50 to-green-300 flex flex-col items-center justify-center py-14 px-6">
      {/* Image with rotate hover effect */}
      <img
        src="/ansa.jpg"
        alt="About"
        width={160}
        height={160}
        className="rounded-xl shadow-xl ring-4 ring-green-500 hover:rotate-6 transition-transform duration-300 mb-8"
      />

      <h2 className="text-4xl md:text-5xl font-bold text-green-800">
        Learn About Us
      </h2>

      <p className="mt-5 text-base md:text-lg text-gray-800 text-center max-w-xl leading-relaxed">
        The About page explains our journey and vision.  
        We focus on clean design, reusable components, and scalable projects.  
        Every project is a step toward becoming better creators.
      </p>
    </section>
  );
};

export default AboutPage;

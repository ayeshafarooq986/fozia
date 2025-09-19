export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tl from-yellow-50 to-yellow-300 px-8 py-12">
      {/* Square image with shadow & hover */}
      <img
        src="/ansa.jpg"
        alt="Contact"
        width={160}
        height={160}
        className="rounded-lg border-4 border-yellow-600 shadow-2xl hover:scale-105 transition-transform duration-300 mb-8"
      />

      <h1 className="text-4xl font-semibold text-yellow-800 drop-shadow-sm">
        Get In Touch
      </h1>

      <p className="mt-6 text-gray-900 text-md md:text-lg text-center max-w-md leading-7">
        Have questions or feedback?  
        This is the place to connect with us.  
        Together we can share ideas and collaborate on new projects.  
        Let’s build something meaningful!
      </p>
    </div>
  );
}

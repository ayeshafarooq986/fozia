export default function Home() {
  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 px-10">
      {/* Circle Image with hover animation */}
      <div className="p-3 bg-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-500">
        <img
          src="/ansa.jpg"
          alt="Home"
          width={160}
          height={160}
          className="rounded-full"
        />
      </div>

      <h1 className="mt-8 text-5xl font-extrabold text-blue-900 tracking-tight">
        Home Sweet Home
      </h1>

      <p className="mt-6 text-lg text-gray-700 leading-8 text-center max-w-2xl">
        Welcome to the homepage of our Next.js 15 project.  
        Here we use Tailwind utilities, gradients, and transitions.  
        Each page has its own style and unique design touch.
      </p>
    </main>
  );
}

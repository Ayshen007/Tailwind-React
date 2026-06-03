import React from "react"

const Home = () => {
  return (
    <div className="bg-black text-white min-h-screen">

      <div
        className="h-screen bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')",
        }}
      >

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 flex flex-col justify-center h-full px-10 md:px-20">

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Unlimited Movies,
            <br />
            TV Shows & More
          </h1>

          <p className="text-gray-300 text-lg md:text-2xl mb-8 max-w-2xl">
            Watch anywhere. Cancel anytime.
          </p>

          <div className="flex gap-5">

            <button className="bg-red-600 hover:bg-red-700 duration-300 px-8 py-3 rounded-lg text-xl font-semibold">
              Play Now
            </button>

            <button className="bg-gray-700 hover:bg-gray-600 duration-300 px-8 py-3 rounded-lg text-xl font-semibold">
              Watch Trailer
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Home
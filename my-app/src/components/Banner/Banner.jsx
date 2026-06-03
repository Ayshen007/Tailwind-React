import React from "react"
import matrixVideo from "../../assets/matrix.mp4"

const Banner = () => {
  return (
    <div className="bg-black text-white py-24 px-10">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>

          <h4 className="text-red-600 text-2xl mb-4 font-semibold">
            The Matrix World
          </h4>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Unlimited Movies
            <br />
            & Action Shows
          </h1>

          <p className="text-gray-400 text-lg mb-10">
            Watch the best sci-fi and action movies with amazing quality.
          </p>

          <div className="flex gap-5">

            <button className="bg-red-600 hover:bg-red-700 duration-300 px-8 py-4 rounded-xl text-lg font-semibold">
              Sign Up
            </button>

            <button className="border border-white hover:bg-white hover:text-black duration-300 px-8 py-4 rounded-xl text-lg font-semibold">
              Watch Now
            </button>

          </div>

        </div>

        <div className="relative">

          <video
            autoPlay
            muted
            loop
            controls
            className="rounded-3xl shadow-2xl w-full"
          >
            <source src={matrixVideo} type="video/mp4" />
          </video>

        </div>

      </div>

    </div>
  )
}

export default Banner
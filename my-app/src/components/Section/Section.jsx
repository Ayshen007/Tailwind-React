import React from 'react'

const Section = () => {

  const movies = [
    {
      title: "Joker",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1974&auto=format&fit=crop",
    },

    {
      title: "Batman",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1974&auto=format&fit=crop",
    },

    {
      title: "Avengers",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop",
    },

    {
      title: "Spider Man",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop",
    },
  ]

  return (
    <div className="bg-black text-white py-20 px-10">

      <div className="flex items-center justify-between mb-10">

        <h1 className="text-4xl font-bold text-red-600">
          Trending Movies
        </h1>

        <button className="border border-red-600 px-6 py-2 rounded-lg hover:bg-red-600 duration-300">
          View All
        </button>

      </div>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

        {movies.map((movie, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 duration-300 cursor-pointer shadow-lg shadow-red-900/30"
          >

            <div className="overflow-hidden">
              <img
                src={movie.image}
                alt=""
                className="h-80 w-full object-cover hover:scale-110 duration-500"
              />
            </div>

            <div className="p-5">

              <h2 className="text-2xl font-bold mb-3">
                {movie.title}
              </h2>

              <p className="text-gray-400 mb-5">
                Action • Adventure • Drama
              </p>

              <button className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700 duration-300">
                Watch Now
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Section
import React from "react"

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-10 py-16 grid md:grid-cols-4 sm:grid-cols-2 gap-10">

        <div>
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            MovieZone
          </h1>
          <p className="text-gray-400">
            Watch unlimited movies, series and trailers anytime anywhere.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Company</h2>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Support</h2>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Subscribe</h2>
          <p className="text-gray-400 mb-4">
            Get latest movie updates
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-3 py-2 rounded-l-lg text-black"
            />
            <button className="bg-red-600 px-4 rounded-r-lg hover:bg-red-700">
              Send
            </button>
          </div>
        </div>

      </div>

      <div className="text-center py-6 text-gray-500 border-t border-gray-800">
        © 2026 MovieZone. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
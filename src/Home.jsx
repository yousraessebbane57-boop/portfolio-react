import React from 'react';

const Home = () => {
  return (
    <section className="min-h-screen bg-slate-900 flex items-center justify-center">
      {/* card-style container similar to design example */}
      <div className="bg-slate-800/60 backdrop-blur-md rounded-xl p-8 max-w-2xl mx-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
          This is your
          <span className="text-indigo-400 block">wassim
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8">
          React Developer &amp; Data Enthusiast
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-7 py-3 bg-indigo-500 text-white rounded-full hover:bg-indigo-400 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-7 py-3 border-2 border-indigo-500 text-indigo-500 rounded-full hover:bg-indigo-500 hover:text-white transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;

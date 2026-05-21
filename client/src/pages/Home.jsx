import TrendingIdeas from "../components/TrendingIdeas";

import { Link } from "react-router-dom";

import Title from "../components/Title";

export default function Home() {
  return (
    <>
      <Title title="Home" />

      <div>

        {/* HERO SECTION */}
        <section className="bg-black text-white py-28 text-center px-5">

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Share Your Startup Ideas 
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover innovative startup ideas,
            collaborate with creative minds,
            and build the future together.
          </p>

          <Link
            to="/ideas"
            className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl text-lg font-semibold"
          >
            Explore Ideas
          </Link>
        </section>

        {/* TRENDING SECTION */}
        <TrendingIdeas />
        <section className="max-w-7xl mx-auto py-20 px-5">

          <h2 className="text-4xl font-bold text-center mb-12">
            Trending Startup Categories
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                AI & Automation
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Explore smart AI solutions and
                automation systems changing industries.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                HealthTech
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Innovative healthcare startup ideas
                improving lives through technology.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                EdTech
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Modern education platforms and tools
                designed for future learning.
              </p>
            </div>

          </div>
        </section>

        {/* EXTRA SECTION 1 */}
        <section className="bg-cyan-500 text-white py-20 px-5 text-center">

          <h2 className="text-4xl font-bold mb-6">
            Why Choose IdeaVault?
          </h2>

          <p className="max-w-4xl mx-auto text-lg">
            IdeaVault helps entrepreneurs share,
            validate, and improve startup ideas
            with community engagement and feedback.
          </p>

        </section>

        {/* EXTRA SECTION 2 */}
        <section className="max-w-6xl mx-auto py-20 px-5">

          <h2 className="text-4xl font-bold text-center mb-12">
            Platform Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Idea Sharing
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Publish your startup concepts and
                inspire others globally.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Community Feedback
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Receive valuable insights and
                improve your startup vision.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4">
                Modern Experience
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                Enjoy responsive design, dark mode,
                and smooth user interaction.
              </p>
            </div>

          </div>

        </section>

      </div>
    </>
  );
}
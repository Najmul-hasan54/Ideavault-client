export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-20">

      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">
            IdeaVault
          </h2>

          <p className="text-gray-400">
            Share startup ideas and connect
            with innovators worldwide.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Ideas</li>
            <li>Add Idea</li>
            <li>My Ideas</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">
            Contact
          </h3>

          <p className="text-gray-400">
            Email: ideavault@gmail.com
          </p>

          <p className="text-gray-400">
            Phone: +880123456789
          </p>

          <div className="flex gap-4 mt-4 text-2xl">
            <span>𝕏</span>
            <span>Facebook</span>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10">
        © 2026 IdeaVault. All rights reserved.
      </div>

    </footer>
  );
}
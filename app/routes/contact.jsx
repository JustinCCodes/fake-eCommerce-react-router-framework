import { Link } from "react-router";

export default function ContactPage() {
  return (
    <div className="mt-20 bg-white flex flex-col items-center py-16 px-4">
      <div className="max-w-3xl w-full border border-black rounded-2xl p-10 shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-center text-black">
          Contact Me
        </h1>

        <p className="text-gray-800 mb-6 text-center text-lg">
          Hi! I’m Justin, a passionate coder and software engineering student. I
          build websites and applications with clean, scalable code. Feel free
          to reach out for collaborations or inquiries.
        </p>

        <div className="flex justify-center space-x-6 mb-10">
          <a
            href="https://github.com/JustinCCodes"
            target="_blank"
            rel="noopener noreferrer"
            className="w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sturmjustin/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
          >
            LinkedIn
          </a>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-black font-semibold">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full text-black border border-slate-700 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full text-black border border-slate-700 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-black font-semibold">Message</label>
            <textarea
              placeholder="Your message..."
              className="w-full text-black border border-slate-700 rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
              rows={5}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40"
          >
            Send Message
          </button>
        </form>
      </div>
      <div><Link to="/" className="mt-8 w-48 h-10 rounded-full text-black text-sm font-medium flex items-center justify-center border border-slate-700 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-slate-500/40">Home</Link>
      </div>
    </div>
  );
}

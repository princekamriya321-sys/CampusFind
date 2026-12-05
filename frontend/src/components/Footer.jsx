import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => {
  const [activeGuide, setActiveGuide] = useState(null); // "how" | "safety" | null

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* 3 Columns: About | Quick Links | Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: About */}
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Logo variant="dark" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Lost and found for the IIT (ISM) Dhanbad campus.
            </p>
          </div>

          {/* Column 2: Quick Links & Help */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Browse
                </Link>
              </li>
              <li>
                <Link to="/report" className="hover:text-white transition">
                  Report Item
                </Link>
              </li>
              <li>
                <Link to="/my-listings" className="hover:text-white transition">
                  My Listings
                </Link>
              </li>
              <li className="pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() =>
                    setActiveGuide(activeGuide === "how" ? null : "how")
                  }
                  className="hover:text-amber-300 transition cursor-pointer"
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    setActiveGuide(activeGuide === "safety" ? null : "safety")
                  }
                  className="hover:text-amber-300 transition cursor-pointer"
                >
                  Safety tips
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Contact
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Have feedback, a bug report, or a campus suggestion?
            </p>
            <div className="flex items-center gap-4">
              {/* GitHub Icon */}
              <a
                href="https://github.com/princekamriya321-sys"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>

              {/* LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/prince-kamriya-831462400"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-blue-400 hover:bg-slate-700 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Contact Link */}
              <a
                href="mailto:princekamriya321@gmail.com?subject=CampusFind%20IIT%20(ISM)%20Inquiry"
                className="text-sm font-medium text-slate-200 hover:text-amber-300 underline underline-offset-4 transition"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Expandable Help / Safety Callout */}
        {activeGuide && (
          <div className="mt-8 p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start justify-between gap-4 text-sm text-slate-200">
            <div>
              {activeGuide === "how" ? (
                <p>
                  <strong className="text-amber-300">How it works:</strong> Post a
                  lost or found item with a photo and campus location, connect
                  via WhatsApp or email, and mark the listing as resolved once
                  returned.
                </p>
              ) : (
                <p>
                  <strong className="text-amber-300">Safety tips:</strong> Meet
                  in a public place and verify ownership before handing over.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              className="text-xs text-slate-400 hover:text-white shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        )}

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © 2026 CampusFind · Student project, not an official IIT (ISM)
            service
          </p>
          <p>
            Built by{" "}
            <span className="text-slate-300 font-medium">Prince Kamriya</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
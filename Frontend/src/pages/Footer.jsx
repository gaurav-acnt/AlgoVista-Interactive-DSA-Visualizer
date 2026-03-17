import { Github, Linkedin, Mail,  } from "lucide-react";

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:px-8">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-white">DSA Visualizer</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              An interactive platform to visualize sorting, searching, trees,
              graphs, dynamic programming, and backtracking algorithms in a
              simple and engaging way.
            </p>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Connect With Me
            </h3>

            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href="https://github.com/gaurav-acnt"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto justify-center flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white"
              >
                <Github size={18} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/gaurav-jangra1"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto justify-center flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>

              <a
                href="mailto:wrkgaurav1980@gmail.com?subject=Let's Connect"
                className="w-full sm:w-auto justify-center flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white"
              >
                <Mail size={18} />
                Email
              </a>

             
            </div>
          </div>
        </div>

       <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 text-center sm:text-left">
          <p>© 2026 DSA Visualizer. All rights reserved.</p>
          <p>Made with dedication for learning and problem solving.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
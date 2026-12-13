
"use client";

import { useState } from "react";

const modules = [
  { icon: "✦", name: "AI Assistant", desc: "Your creative AI companion." },
  { icon: "✍", name: "Content Generator", desc: "Generate captions, titles and descriptions." },
  { icon: "♫", name: "Lyrics Generator", desc: "Create original song lyrics." },
  { icon: "◈", name: "Content Studio", desc: "Organize your creative projects." },
  { icon: "⇧", name: "Smart Publish", desc: "Manage your social publishing workflow." },
  { icon: "▤", name: "Analytics", desc: "Understand your content performance." },
];

type Module = "Dashboard" | "AI Assistant" | "Content Generator" | "Lyrics Generator" | "Content Studio" | "Smart Publish" | "Analytics" | "Plans";

export default function Home() {
  const [page, setPage] = useState<Module>("Dashboard");
  const [auth, setAuth] = useState(false);
  const [signup, setSignup] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const menu: Module[] = ["Dashboard", "AI Assistant", "Content Generator", "Lyrics Generator", "Content Studio", "Smart Publish", "Analytics", "Plans"];

  function generate() {
    if (!prompt.trim()) {
      setResult("Please enter your idea first.");
      return;
    }
    setResult("Your request is ready for AI integration. Connect an AI API in the backend to generate real content.");
  }

  if (auth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08091a] px-5 text-white">
        <div className="w-full max-w-md rounded-3xl border border-cyan-400/20 bg-white/[0.04] p-8 shadow-2xl shadow-cyan-500/10">
          <button onClick={() => setAuth(false)} className="mb-8 text-sm text-gray-400">← Back to CREOVIA</button>
          <h1 className="text-3xl font-black">CREO<span className="text-cyan-400">VIA.</span></h1>
          <h2 className="mt-8 text-2xl font-bold">{signup ? "Create your account" : "Welcome back"}</h2>
          <p className="mt-2 text-sm text-gray-400">Your creator journey starts here.</p>
          {signup && <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className="mt-7 w-full rounded-xl border border-white/10 bg-white/5 p-4 outline-none focus:border-cyan-400" />}
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email address" className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 p-4 outline-none focus:border-cyan-400" />
          <input type="password" placeholder="Password" className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 p-4 outline-none focus:border-cyan-400" />
          <button onClick={() => alert("Authentication is a UI preview. Real account registration will be connected with the backend.")} className="mt-6 w-full rounded-xl bg-cyan-400 p-4 font-bold text-black">{signup ? "Create Account" : "Login"} →</button>
          <p className="mt-6 text-center text-sm text-gray-400">
            {signup ? "Already have an account?" : "New to CREOVIA?"}
            <button onClick={() => setSignup(!signup)} className="ml-2 text-cyan-300">{signup ? "Login" : "Sign up"}</button>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#08091a] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0b0d20] p-5 md:block">
          <div className="mb-10 text-2xl font-black tracking-widest">CREO<span className="text-cyan-400">VIA.</span></div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Workspace</p>
          <nav className="space-y-2">
            {menu.map(item => (
              <button key={item} onClick={() => {setPage(item); setResult("");}} className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${page === item ? "bg-cyan-400/10 text-cyan-300" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
                {item === "Dashboard" ? "⌂" : item === "AI Assistant" ? "✦" : item === "Content Generator" ? "✍" : item === "Lyrics Generator" ? "♫" : item === "Content Studio" ? "◈" : item === "Smart Publish" ? "⇧" : item === "Analytics" ? "▤" : "◇"}　{item}
              </button>
            ))}
          </nav>
          <div className="mt-12 rounded-2xl border border-purple-400/20 bg-purple-500/10 p-4">
            <p className="font-bold">Upgrade to Premium</p>
            <p className="mt-2 text-xs leading-5 text-gray-400">Unlock more possibilities for your creator journey.</p>
            <button onClick={() => setPage("Plans")} className="mt-4 text-sm font-bold text-purple-300">Explore Plans →</button>
          </div>
          <p className="mt-10 text-xs text-gray-600">PROJECT 45S INITIATIVE</p>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-5 md:px-9">
            <div>
              <div className="text-xl font-black tracking-widest md:hidden">CREO<span className="text-cyan-400">VIA.</span></div>
              <p className="hidden text-xs text-gray-500 md:block">CREATOR WORKSPACE</p>
              <h1 className="mt-1 text-lg font-bold md:text-xl">{page}</h1>
            </div>
            <button onClick={() => {setSignup(true); setAuth(true);}} className="rounded-xl border border-white/15 px-4 py-2 text-sm hover:border-cyan-400">Account ↗</button>
          </header>

          <div className="border-b border-white/10 px-4 py-3 md:hidden">
            <div className="flex gap-2 overflow-x-auto">
              {menu.map(item => <button key={item} onClick={() => setPage(item)} className={`shrink-0 rounded-lg px-3 py-2 text-xs ${page === item ? "bg-cyan-400 text-black" : "bg-white/5 text-gray-300"}`}>{item}</button>)}
            </div>
          </div>

          <div className="mx-auto max-w-7xl p-5 md:p-9">
            {page === "Dashboard" && <>
              <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-7 md:p-10">
                <p className="text-sm font-semibold tracking-widest text-cyan-300">CREATE. CONNECT. GROW.</p>
                <h2 className="mt-4 text-3xl font-black md:text-5xl">Welcome to your<br/>Creator Universe.</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">One workspace for your ideas, content creation, publishing and growth.</p>
                <button onClick={() => setPage("AI Assistant")} className="mt-7 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black">Start Creating →</button>
              </div>
              <h2 className="mb-5 mt-10 text-xl font-bold">Your Creative Tools</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {modules.map(m => <button key={m.name} onClick={() => setPage(m.name as Module)} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.05]">
                  <div className="text-3xl text-cyan-300">{m.icon}</div><h3 className="mt-4 font-bold">{m.name}</h3><p className="mt-2 text-sm text-gray-400">{m.desc}</p><p className="mt-5 text-xs text-cyan-300">Open module →</p>
                </button>)}
              </div>
            </>}

            {["AI Assistant", "Content Generator", "Lyrics Generator", "Content Studio"].includes(page) && <>
              <div className="mb-7">
                <p className="text-sm text-cyan-300">CREOVIA CREATIVE LAB</p>
                <h2 className="mt-2 text-3xl font-black">{page}</h2>
                <p className="mt-3 text-gray-400">Describe your idea and prepare it for your creative workflow.</p>
              </div>
              <div className="max-w-3xl rounded-3xl border border-white/10 bg-white/[0.035] p-6">
                <label className="text-sm font-semibold">Your creative idea</label>
                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder={page === "Lyrics Generator" ? "Describe your song theme, mood and language..." : "Describe what you want to create..."} className="mt-3 min-h-40 w-full rounded-xl border border-white/10 bg-[#101329] p-4 text-white outline-none focus:border-cyan-400" />
                <button onClick={generate} className="mt-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-bold text-black">Prepare Request ✦</button>
                {result && <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-sm leading-7 text-gray-300">{result}</div>}
              </div>
            </>}

            {page === "Smart Publish" && <>
              <h2 className="text-3xl font-black">Smart Publish</h2>
              <p className="mt-3 text-gray-400">Manage your multi-platform publishing workflow.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {["YouTube", "Instagram", "Facebook", "TikTok", "X", "Other Platforms"].map(p => <div key={p} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5"><span className="font-semibold">{p}</span><span className="text-xs text-amber-300">Not connected</span></div>)}
              </div>
              <p className="mt-6 text-sm text-gray-500">Platform connections and automatic publishing require official API access and user authorization.</p>
            </>}

            {page === "Analytics" && <>
              <h2 className="text-3xl font-black">Creator Analytics</h2>
              <p className="mt-3 text-gray-400">Your performance overview will appear here after connecting supported platforms.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {["Views", "Engagement", "Followers"].map(x => <div key={x} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-sm text-gray-400">{x}</p><p className="mt-4 text-3xl font-black">—</p><p className="mt-2 text-xs text-gray-500">Awaiting platform connection</p></div>)}
              </div>
            </>}

            {page === "Plans" && <>
              <h2 className="text-3xl font-black">Choose Your Journey</h2>
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {["Free", "Premium"].map((p,i) => <div key={p} className="rounded-3xl border border-cyan-400/20 bg-white/[0.035] p-8"><h3 className="text-2xl font-bold">{p}</h3><p className="mt-3 text-gray-400">{i === 0 ? "Start your creative journey." : "Unlock advanced creator possibilities."}</p><p className="mt-7 text-3xl font-black">{i === 0 ? "Free" : "Coming Soon"}</p><button onClick={() => alert("Plan activation will be added later.")} className="mt-7 rounded-xl border border-cyan-400/40 px-5 py-3 text-cyan-300">{i === 0 ? "Current Preview" : "Learn More"}</button></div>)}
              </div>
            </>}
          </div>
          <footer className="border-t border-white/10 px-6 py-7 text-center text-xs text-gray-600">CREOVIA · CREATE. CONNECT. GROW. · A PROJECT 45S INITIATIVE</footer>
        </section>
      </div>
    </main>
  );
}

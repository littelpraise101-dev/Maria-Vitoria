import React from "react";

export default function App() {
  const year = new Date().getFullYear();
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
      <header className="bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 sticky top-0 z-40 border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-indigo-500 flex items-center justify-center text-white font-black">JL</div>
            <h1 className="text-lg font-semibold">Jo — Topliner / Singer‑Songwriter</h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#music" className="hover:text-indigo-600">Music</a>
            <a href="#credits" className="hover:text-indigo-600">Credits</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href="#music" className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">Listen</a>
            <a href="/epk/jo-topliner-epk.pdf" className="inline-block px-4 py-2 rounded-lg border text-sm font-semibold hover:bg-zinc-50">EPK</a>
          </div>
          <button className="md:hidden p-2" aria-label="Open menu">☰</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase text-zinc-500">From Belém, Brazil → Seoul, Korea</p>
            <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold leading-tight">
              Melodies that stick. Words that feel.
            </h2>
            <p className="mt-4 text-lg text-zinc-600">
              Brazilian‑Korean based topliner, songwriter and vocalist crafting catchy hooks and heartfelt stories in
              <span className="font-semibold"> Korean • Portuguese • English</span>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#music" className="px-5 py-3 rounded-md bg-indigo-600 text-white font-semibold">▶ Listen now</a>
              <a href="#contact" className="px-5 py-3 rounded-md border border-zinc-200">Work with me</a>
            </div>
            <div className="mt-8 flex items-center gap-5 text-zinc-500">
              <a className="hover:text-zinc-900" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
              <a className="hover:text-zinc-900" href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
              <a className="hover:text-zinc-900" href="https://open.spotify.com/" target="_blank" rel="noreferrer" aria-label="Spotify">SP</a>
            </div>
          </div>
          <div>
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white">
              <div className="aspect-video bg-gradient-to-br from-fuchsia-200 via-rose-100 to-indigo-200" />
            </div>
            <p className="mt-4 text-xs text-zinc-500">Drop your press photo/cover here.</p>
          </div>
        </section>

        <section id="about" className="py-10">
          <h3 className="text-2xl font-bold">About</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-8 text-zinc-700">
            <p>
              안녕하세요. 브라질 출신으로 한국에서 활동 중인 싱어송라이터이자 탑라이너 Jo 입니다. K‑Pop과 R&B, Afrobeats에서 영감을 받아
              멜로디 중심의 훅과 스토리텔링 가사를 씁니다. 한국어·포르투갈어·영어로 작업 가능하며, 보컬 가이드/더블/하모니까지 제공합니다.
            </p>
            <p>
              Olá! Sou compositor(a) e topliner brasileiro(a) morando em Seul. Escrevo e canto em <em>português, coreano e inglês</em>, com foco em hooks
              marcantes e letras sinceras. Aberto(a) a colabs com produtores(as), labels e artistas independentes.
            </p>
          </div>
        </section>

        <section id="music" className="py-14">
          <h3 className="text-2xl font-bold">Latest Music</h3>
          <p className="mt-2 text-sm text-zinc-600">Demos & releases — replace these embeds with your links.</p>

          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white p-0 shadow-sm overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4">
                <div className="font-semibold">Honey (demo)</div>
                <div className="text-sm text-zinc-600">Topline • EN/KR hook • Afro‑pop vibe</div>
              </div>
            </div>

            <div className="rounded-xl bg-white p-0 shadow-sm overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://open.spotify.com/embed/track/3Ji3kL5C0C8x0KpGJ2Yz7H?utm_source=generator"
                  title="Spotify player"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                />
              </div>
              <div className="p-4">
                <div className="font-semibold">Love Me Not (ref)</div>
                <div className="text-sm text-zinc-600">Guide vocal • KR/PT bilingual version</div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {["Blue Hour (demo)", "Seoul Nights (hook)", "Belém to Seoul (full)"]?.map((t) => (
              <div key={t} className="rounded-xl bg-white p-4 shadow-sm">
                <div className="font-medium">{t}</div>
                <audio className="mt-3 w-full" controls preload="none">
                  <source src="/audio/placeholder.mp3" type="audio/mpeg" />
                </audio>
                <div className="mt-2 text-xs text-zinc-500">Replace /audio/placeholder.mp3</div>
              </div>
            ))}
          </div>
        </section>

        <section id="credits" className="py-14">
          <h3 className="text-2xl font-bold">Selected Credits</h3>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {role: "Topline / Lyrics", artist: "Indie Artist A", note: "#1 track on campus radio"},
              {role: "Vocal", artist: "Producer B", note: "Ad jingle (KR/PT)"},
              {role: "Songwriting", artist: "Group C", note: "EP track 02"},
            ].map((c) => (
              <div key={c.artist} className="rounded-xl bg-white p-5 shadow-sm">
                <div className="text-sm text-zinc-500">{c.role}</div>
                <div className="mt-1 font-semibold">{c.artist}</div>
                <div className="mt-1 text-sm text-zinc-600">{c.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h3 className="text-2xl font-bold">Press & Testimonials</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-zinc-700">“Hook 감각이 탁월하고, 발음/딕션이 깔끔해서 가이드가 바로 전달돼요.”</p>
              <div className="mt-3 text-sm text-zinc-500">— Producer, Seoul</div>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-zinc-700">“Toplines cativantes e letras sinceras. Ótima para colabs rápidas.”</p>
              <div className="mt-3 text-sm text-zinc-500">— Artista, São Paulo</div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="mt-2 text-sm text-zinc-600">Collabs, topline/vocal bookings, writing camps.</p>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Name</label>
                  <input className="mt-1 block w-full rounded-md border-zinc-200 shadow-sm focus:ring-1 focus:ring-indigo-500" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Email</label>
                  <input className="mt-1 block w-full rounded-md border-zinc-200 shadow-sm focus:ring-1 focus:ring-indigo-500" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Message</label>
                  <textarea className="mt-1 block w-full rounded-md border-zinc-200 shadow-sm focus:ring-1 focus:ring-indigo-500" rows="4" placeholder="Project details, references, deadlines" />
                </div>
                <div className="text-right">
                  <button type="button" className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold">Send</button>
                </div>
              </form>
              <p className="mt-3 text-xs text-zinc-500">This form is a static demo. Hook it up to Formspree/Getform or your API.</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm text-sm text-zinc-700">
              <div className="font-semibold">Direct</div>
              <div className="mt-2">Email: <a className="underline" href="mailto:hello@yourname.com">hello@yourname.com</a></div>
              <div className="mt-1">Instagram: <a className="underline" href="https://instagram.com/yourhandle" target="_blank" rel="noreferrer">@yourhandle</a></div>
              <div className="mt-1">Kakao: <span className="font-medium">your-kakao-id</span></div>
              <div className="mt-6">
                <div className="font-semibold">EPK</div>
                <p className="mt-1">Download a one‑page PDF: <a className="underline" href="/epk/jo-topliner-epk.pdf">jo-topliner-epk.pdf</a></p>
                <ul className="mt-3 list-disc list-inside text-zinc-600">
                  <li>Short bio (KR/PT/EN)</li>
                  <li>Selected credits & genres</li>
                  <li>Links to 3–5 best tracks</li>
                  <li>Press photo (landscape)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-6">
        <div className="max-w-6xl mx-auto px-6 text-sm text-zinc-600 flex items-center justify-between">
          <div>© {year} Jo — Topliner / Singer‑Songwriter</div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// This file contains the ViruBirthdayTimeline component and renders it to the 'root' element.

const { useState, useRef } = React;

// ViruBirthdayTimeline Component
function ViruBirthdayTimeline() {
  const [selected, setSelected] = useState(null);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [page, setPage] = useState(0); // 0..4 (4 is final long letter)

  // Pages data — NOTE: Paths adjusted to exactly match the deep "virens timeline" folder and file extensions you uploaded.
  const pages = [
    {
      id: 0,
      titleLarge: 'Happy Birthday, My Love ❤️',
      subtitle: '',
      images: [],
      note: `From tiny steps to skies so wide,
Your heart has always held its light inside.
Today I celebrate the soul you grew—
My love, my Viru, forever true.`
    },
    {
      id: 1,
      titleLarge: 'Happy Birthday Baby Viru',
      subtitle: "Baby photos",
      // CORRECTED PATHS
      images: ['public/virens timeline/virenbaby.jpg.jpg', 'public/virens timeline/virenbaby_2.jpg.jpg'], 
      note: `You were always meant to be loved, meri jaan.
Every phase of you is precious.
I'm lucky I get to love you now.`
    },
    {
      id: 2,
      titleLarge: 'Happiest Birthday Teen Viru',
      subtitle: "Teenage memories",
      // CORRECTED PATHS
      images: ['public/virens timeline/virenteen.jpg.jpg', 'public/virens timeline/virenteen_2.jpg.jpg'],
      note: `You carried so much silently, didn't you?
I wish I was there earlier to hold your hand.
But I'm here now, and I'm not going anywhere.`
    },
    {
      id: 3,
      titleLarge: "Happiest Birthday To My Sweetest, Finest, Most Good Looking, Most Amazing, Dearest Viru",
      subtitle: "Now — 19",
      // CORRECTED PATHS
      images: ['public/virens timeline/virennow.jpg.jpg', 'public/virens timeline/virennow_2.jpg.jpg'],
      note: `You've grown beautifully, my love.
I wish I could hug every version of you.
I'm so proud of the boy you were, and the man you're becoming.`
    },
    {
      id: 4,
      titleLarge: 'A Letter For You',
      subtitle: 'Why I love you — from the bottom of my heart',
      images: [],
      note: `My dearest Viru,

Today, as we celebrate you, I want to tell you something you already know, but deserve to hear every day: you are the most precious person in my life.

Looking back through these pages, seeing the boy you were and the man you’ve become, fills my heart with an overwhelming pride. You have a kindness that makes the world a better place, a quiet strength that inspires me, and a smile that can instantly dissolve any tough day. You handle life with such grace and resilience.

I treasure the small, ordinary moments most: the silence we share while watching a movie, the way you always know when I need a hug without me asking, and the comfort of just existing side-by-side. You are not just my partner; you are my safe place, my best friend, and my greatest adventure.

Thank you for being you—for your patience, your dreams, and for trusting me with your heart. You deserve all the happiness, success, and love in the universe. I promise to spend every day trying to give you as much joy as you give me.

Happy 19th Birthday, my love. Let's make this year the best one yet.

— Yours forever, Palak`
    }
  ];

  function toggleAudio() {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }

  function nextPage() {
    setPage((p) => Math.min(p + 1, pages.length - 1));
  }

  function prevPage() {
    setPage((p) => Math.max(p - 1, 0));
  }

  function openModal(img, caption) {
    setSelected({ img, caption });
  }

  function closeModal() {
    setSelected(null);
  }

  return (
    // Soft gradient background
    <div className="min-h-screen relative overflow-hidden text-gray-800 bg-gradient-to-br from-pink-50 to-purple-100">
      
      <div className="absolute inset-0 backdrop-blur-sm bg-white/10"></div>
      <div className="max-w-4xl mx-auto relative z-10 py-10 px-6">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-['Dancing_Script'] font-bold tracking-wide">Viru — A Birthday Story</h1>
            <p className="text-sm text-gray-600 mt-1">Click Next to open each page. Music plays across all pages.</p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleAudio} className="px-3 py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-sm">
              {playing ? 'Pause music' : 'Play Preet Re'}
            </button>
            {/* CORRECTED PATH FOR AUDIO */}
            <audio ref={audioRef} src="public/preet_re.mp3.mp3" loop /> 
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[50vh] bg-white/30 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-['Dancing_Script'] font-semibold tracking-tight leading-tight text-gray-800" style={{ textShadow: '0 2px 6px rgba(255,255,255,0.7)' }}>{pages[page].titleLarge}</h2>
            {pages[page].subtitle && <p className="text-sm text-gray-700">{pages[page].subtitle}</p>}

            {/* Images grid */}
            {pages[page].images.length > 0 && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {pages[page].images.map((src, i) => (
                  <div key={i} className="cursor-pointer bg-white p-3 shadow-xl rounded-lg rotate-[-2deg] hover:rotate-0 transition-transform" onClick={() => openModal(src, pages[page].note)}>
                    <img src={src} alt={`memory-${i}`} className="w-full h-56 object-cover rounded-md brightness-110 saturate-125" />
                  </div>
                ))}
              </div>
            )}

            {/* Short note */}
            {pages[page].note && page !== pages.length - 1 && (
              <div className="mt-6 max-w-2xl mx-auto text-left">
                <p className="whitespace-pre-line text-gray-800">{pages[page].note}</p>
              </div>
            )}

            {/* Final long letter page shows larger text area */}
            {page === pages.length - 1 && (
              <div className="mt-6 max-w-3xl mx-auto text-left bg-white/50 p-6 rounded-lg shadow-inner">
                <p className="whitespace-pre-line text-gray-800">{pages[page].note}</p>
              </div>
            )}

          </div>
        </main>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button onClick={prevPage} className="px-4 py-2 rounded-xl bg-white/30 hover:bg-white/50 disabled:opacity-50 transition" disabled={page === 0}>Previous</button>
          <div className="flex gap-2 items-center">
            <span className="text-sm text-gray-800 font-medium">Page {page + 1} / {pages.length}</span>
            <button onClick={nextPage} className="px-4 py-2 rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-300 hover:bg-rose-600 transition" disabled={page === pages.length - 1}>
                {page === pages.length - 1 ? 'End' : 'Next'}
            </button>
          </div>
        </div>

      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4">
              <img src={selected.img} alt="enlarged" className="w-full h-96 object-cover rounded-lg shadow-inner" />
              {selected.caption && <p className="mt-3 whitespace-pre-line text-gray-700 p-2 border-t border-gray-100">{selected.caption}</p>}
              <div className="mt-4 text-right">
                <button onClick={closeModal} className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-400">Made with love ❤️ — drop your images into /public/images and audio into /public/audio</div>
    </div>
  );
}

// Render the component
ReactDOM.render(<ViruBirthdayTimeline />, document.getElementById('root'));
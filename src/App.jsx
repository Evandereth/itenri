// App.jsx
import { useState } from "react";

const WHATSAPP = "2349167286850";

const CATEGORIES = [
  { id: "popular", short: "Popular", title: "Popular Right Now", note: "What Lekki is ordering today" },
  { id: "soups", short: "Soups", title: "Soups & Swallows", note: "Rich, slow-cooked and proper" },
  { id: "rice", short: "Rice & Grills", title: "Rice & Grills", note: "Smoky, fiery, fresh off the flame" },
  { id: "boxes", short: "Boxes", title: "Boxes & Platters", note: "Made for sharing" },
  { id: "sides", short: "Sides", title: "Sides & Extras", note: "Little things that make the meal" },
];

// Put your images in /public/images/ and use the file names below
const ITEMS = [
  { id: 1, cat: "popular", name: "Catfish Pepper Soup", desc: "Hot bowl with yam or plantain", price: 6500, img: "/images/catfish-pepper-soup.jpg", emoji: "🍲" },
  { id: 2, cat: "popular", name: "Pineapple Fried Rice", desc: "Served with chicken", price: 5500, img: "/images/pineapple-fried-rice.jpg", emoji: "🍍" },
  { id: 3, cat: "popular", name: "Classic Christmas Box", desc: "Jollof, chicken, plantain, salad", price: 12000, img: "/images/christmas-box.jpg", emoji: "🎁" },
  { id: 4, cat: "soups", name: "Egusi & Pounded Yam", desc: "With assorted meat", price: 7000, img: "/images/egusi-pounded-yam.jpg", emoji: "🍛" },
  { id: 5, cat: "soups", name: "Ofada & Ayamase", desc: "Spicy green pepper stew", price: 6500, img: "/images/ofada-ayamase.jpg", emoji: "🌶️" },
  { id: 6, cat: "rice", name: "Smoky Party Jollof", desc: "With grilled chicken", price: 5000, img: "/images/party-jollof.jpg", emoji: "🍚" },
  { id: 7, cat: "boxes", name: "Family Platter", desc: "Feeds 4 to 5", price: 28000, img: "/images/family-platter.jpg", emoji: "🍗" },
  { id: 8, cat: "sides", name: "Fried Plantain", desc: "Golden and sweet", price: 1500, img: "/images/fried-plantain.jpg", emoji: "🍌" },
  { id: 9, cat: "sides", name: "Extra Pepper Sauce", desc: "House blend", price: 500, img: "/images/pepper-sauce.jpg", emoji: "🥫" },
];

const naira = (n) => "₦" + n.toLocaleString();

function FoodImg({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-red-600 to-red-700">
      {failed ? (
        <span className="text-5xl">{item.emoji}</span>
      ) : (
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [active, setActive] = useState("popular");
  const [open, setOpen] = useState(false);

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) - 1 };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const lines = ITEMS.filter((i) => cart[i.id]);
  const count = lines.reduce((s, i) => s + cart[i.id], 0);
  const total = lines.reduce((s, i) => s + cart[i.id] * i.price, 0);

  const jump = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const checkout = () => {
    const msg =
      "Hello Ite Nri, I'd like to order:\n" +
      lines.map((i) => `${cart[i.id]} x ${i.name} (${naira(i.price * cart[i.id])})`).join("\n") +
      `\n\nTotal: ${naira(total)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black tracking-tight">ite nri</span>
          <span className="font-serif italic text-amber-600">by Splitters</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white"
        >
          Cart <span className="ml-1 rounded-full bg-white px-2 text-xs text-red-600">{count}</span>
        </button>
      </header>

      {/* Hero */}
      <section className="mx-4 mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-amber-500 p-6 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-200">Fast food · Orchid, Lekki</p>
        <h1 className="mt-2 text-4xl font-black leading-tight md:text-6xl">
          Good food.<br />Good vibes.
        </h1>
        <p className="mt-3 max-w-md text-white/90">Fresh, fiery and made to order. Pick up or get it delivered.</p>
        <button onClick={() => jump("popular")} className="mt-5 rounded-full bg-black px-6 py-3 font-bold">
          Order now
        </button>
      </section>

      {/* Location bar */}
      <div className="mx-4 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs">
        <span>📍 Plot 15, Oba Akinloye Drive, Orchid Road, Lagos</span>
        <span className="rounded-full bg-black px-3 py-1 font-bold text-amber-400">Change</span>
      </div>

      {/* Category tabs */}
      <nav className="sticky top-[57px] z-20 mt-4 flex gap-2 overflow-x-auto border-b border-neutral-200 bg-white px-4 py-3">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => jump(c.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
              active === c.id ? "bg-red-600 text-white" : "bg-neutral-100 text-neutral-700"
            }`}
          >
            {c.short}
          </button>
        ))}
      </nav>

      {/* Menu */}
      <main className="px-4 pb-28">
        {CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-32 pt-8">
            <h2 className="text-2xl font-extrabold text-red-600">{c.title}</h2>
            <p className="text-sm text-neutral-500">{c.note}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {ITEMS.filter((i) => i.cat === c.id).map((i) => (
                <article key={i.id} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                  <FoodImg item={i} />
                  <div className="p-3">
                    <h3 className="font-bold leading-tight">{i.name}</h3>
                    <p className="mt-1 text-xs text-neutral-500">{i.desc}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-red-600">{naira(i.price)}</span>
                      <button
                        onClick={() => add(i.id)}
                        className="h-8 w-8 rounded-full bg-black text-lg font-bold text-white"
                        aria-label={`Add ${i.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Floating cart bar */}
      {count > 0 && !open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-full bg-red-600 px-6 py-4 font-bold text-white shadow-xl shadow-red-600/40"
        >
          <span>{count} item{count > 1 && "s"}</span>
          <span>{naira(total)} · View cart</span>
        </button>
      )}

      {/* Cart drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setOpen(false)}>
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white"
          >
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-xl font-extrabold">Your order</h2>
              <button onClick={() => setOpen(false)} className="text-2xl leading-none">×</button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {lines.length === 0 && <p className="text-neutral-500">Your cart is empty.</p>}
              {lines.map((i) => (
                <div key={i.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-sm text-red-600">{naira(i.price * cart[i.id])}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => remove(i.id)} className="h-8 w-8 rounded-full bg-neutral-100 font-bold">−</button>
                    <span>{cart[i.id]}</span>
                    <button onClick={() => add(i.id)} className="h-8 w-8 rounded-full bg-black font-bold text-white">+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t p-4">
              <div className="mb-3 flex justify-between font-bold">
                <span>Total</span>
                <span>{naira(total)}</span>
              </div>
              <button
                disabled={!count}
                onClick={checkout}
                className="w-full rounded-full bg-red-600 py-3 font-bold text-white disabled:opacity-40"
              >
                Order on WhatsApp
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0b0e14] px-4 py-10 text-sm text-white/70">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-xl font-black text-white">
              ite nri <span className="font-serif italic text-amber-400">by Splitters</span>
            </p>
            <p className="mt-2">Good food. Good vibes.</p>
          </div>
          <div>
            <p className="font-semibold text-amber-400">Find us</p>
            <p className="mt-2">Plot 15, Oba Akinloye Drive, Orchid Road, Lagos</p>
            <p>+234 916 728 6850</p>
          </div>
          <div>
            <p className="font-semibold text-amber-400">Our family</p>
            <p className="mt-2">@grillnmorebysplitters</p>
            <p>@cafebysplitters</p>
          </div>
        </div>
        <p className="mt-8 text-xs text-white/40">© 2026 Ite Nri by Splitters</p>
      </footer>
    </div>
  );
}
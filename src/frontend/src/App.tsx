import { Toaster } from "@/components/ui/sonner";
import {
  ExternalLink,
  Gem,
  Loader2,
  Send,
  Trophy,
  Twitter,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiTelegram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { GemGame } from "./components/GemGame";
import {
  useGetLeaderboard,
  useHasSubmittedScore,
  useSubmitScore,
} from "./hooks/useQueries";

const CA = "7iJAhcdb7FfiLoL6dwCFLf9nVPXnN47yaEJVxSorbonk";
const JUPITER_URL = `https://jup.ag/swap/SOL-${CA}`;
const DEXSCREENER_URL = `https://dexscreener.com/solana/${CA}`;
const TELEGRAM_URL = "https://t.me/bagworkersportal";
const X_URL = "https://x.com/bagworkeronbonk?s=21";

const NAV_LINKS = [
  { label: "LORE", href: "#lore" },
  { label: "HOW TO BUY", href: "#buy" },
  { label: "GAME", href: "#game" },
  { label: "MEMES", href: "#memes" },
  { label: "LEADERBOARD", href: "#leaderboard" },
];

const HOW_TO_BUY = [
  { step: "1️⃣", title: "Create Wallet", desc: "Download Phantom Wallet" },
  { step: "2️⃣", title: "Fund SOL", desc: "Send SOL to your wallet" },
  { step: "3️⃣", title: "Swap", desc: "Use Jupiter to swap SOL for BAGWORKER" },
  { step: "4️⃣", title: "Hold", desc: "Become a Bagworker 🎒" },
];

const MEME_IMAGES = [
  "/assets/uploads/img_3927-019d2573-609a-74c6-bdbe-1176a81fa5dd-1.jpeg",
  "/assets/uploads/img_3924-019d2573-6163-743b-9684-174318d7fb56-2.jpeg",
  "/assets/uploads/img_3922-019d2573-6553-718f-9bc6-1687cfa882af-3.jpeg",
  "/assets/uploads/img_3925-019d2573-6545-71e4-b798-dbf1334e4c5e-4.jpeg",
  "/assets/uploads/img_3928-019d2573-65ab-764b-9062-43c7173606ba-5.jpeg",
  "/assets/uploads/img_3926-019d2573-66a3-7250-9c0d-a70d57f9b4b7-6.jpeg",
];

interface TickerData {
  price: string;
  change: number;
  volume: string;
  name: string;
}

function LiveTicker() {
  const [data, setData] = useState<TickerData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${CA}`,
        );
        const json = await res.json();
        const pair = json?.pairs?.[0];
        if (pair) {
          setData({
            name: pair.baseToken?.symbol || "BAGWORKER",
            price: Number(pair.priceUsd).toFixed(8),
            change: Number(pair.priceChange?.h24 || 0),
            volume: Number(pair.volume?.h24 || 0).toLocaleString("en-US", {
              maximumFractionDigits: 0,
            }),
          });
        }
      } catch (_e) {
        // silent fail
      } finally {
        setLoading(false);
      }
    };
    fetchPrice();
    const interval = setInterval(fetchPrice, 30000);
    return () => clearInterval(interval);
  }, []);

  const changeColor =
    data && data.change >= 0 ? "text-green-400" : "text-red-400";
  const changeSign = data && data.change >= 0 ? "+" : "";

  const tickerContent =
    loading || !data ? (
      <span className="font-orbitron text-xs text-muted-foreground px-8">
        🎒 BAGWORKER · Fetching price...
      </span>
    ) : (
      <span className="font-orbitron text-xs px-8 whitespace-nowrap">
        <span className="text-primary font-bold">🎒 {data.name}</span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className="text-foreground">${data.price}</span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className={changeColor}>
          {changeSign}
          {data.change.toFixed(2)}% (24h)
        </span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className="text-muted-foreground">
          Vol: <span className="text-foreground">${data.volume}</span>
        </span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className="text-primary font-bold">🎒 {data.name}</span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className="text-foreground">${data.price}</span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className={changeColor}>
          {changeSign}
          {data.change.toFixed(2)}% (24h)
        </span>
        <span className="mx-3 text-muted-foreground">|</span>
        <span className="text-muted-foreground">
          Vol: <span className="text-foreground">${data.volume}</span>
        </span>
      </span>
    );

  return (
    <div
      className="border-b border-primary/30 bg-black/80 py-1.5 overflow-hidden"
      style={{ borderTop: "1px solid rgba(225,29,46,0.2)" }}
      data-ocid="ticker.panel"
    >
      <div className="ticker-track">{tickerContent}</div>
    </div>
  );
}

function RedButton({
  href,
  children,
  className = "",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-orbitron font-bold text-sm uppercase glow-red hover:opacity-90 transition-opacity cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

function HowToPlayCard() {
  return (
    <div
      className="card-red-border rounded-2xl bg-card p-5 mb-8"
      data-ocid="game.panel"
    >
      <h3 className="font-orbitron font-black text-lg text-primary mb-4 flex items-center gap-2">
        🕹️ HOW TO PLAY
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <div className="font-orbitron text-xs text-primary uppercase tracking-widest mb-1">
            🎮 Controls
          </div>
          <div className="font-orbitron text-xs text-muted-foreground">
            Desktop: Use <span className="text-foreground">↑ ↓ Arrow Keys</span>{" "}
            to move your bag
          </div>
          <div className="font-orbitron text-xs text-muted-foreground">
            Mobile: Tap <span className="text-foreground">▲ ▼ buttons</span>{" "}
            below the game
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="font-orbitron text-xs text-primary uppercase tracking-widest mb-1">
            🎯 Goal
          </div>
          <div className="font-orbitron text-xs text-muted-foreground">
            Collect as many <span className="text-accent">💎 gems</span> as
            possible before they scroll off screen
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="font-orbitron text-xs text-primary uppercase tracking-widest mb-1">
            🏆 Leaderboard
          </div>
          <div className="font-orbitron text-xs text-muted-foreground">
            Submit your score using your{" "}
            <span className="text-foreground">X (Twitter) username</span> to
            appear on the leaderboard!
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaderboardSection({ gameScore }: { gameScore: number }) {
  const { data: entries, isLoading } = useGetLeaderboard();
  const { data: hasSubmitted } = useHasSubmittedScore();
  const { mutate: submitScore, isPending } = useSubmitScore();
  const [playerName, setPlayerName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [tweeted, setTweeted] = useState(false);

  const tweetUrl = `https://twitter.com/intent/tweet?text=I%20just%20scored%20${gameScore}%20gems%20in%20%40bagworkeronbonk%20Gem%20Game!%20%F0%9F%8E%92%F0%9F%8E%92%20%23BAGWORKER%20%23Solana`;

  const handleTweet = () => {
    window.open(tweetUrl, "_blank", "noopener,noreferrer");
    setTweeted(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    const cleanName = playerName.trim().replace(/^@/, "");
    submitScore(
      { playerName: `@${cleanName}`, gems: BigInt(gameScore) },
      {
        onSuccess: () => {
          toast.success("Score submitted! 🎒");
          setSubmitted(true);
        },
        onError: () => {
          toast.error("Failed to submit score.");
        },
      },
    );
  };

  return (
    <section
      id="leaderboard"
      className="py-12 sm:py-20 px-4 sm:px-5 section-gradient"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-12 glow-red-text flex items-center justify-center gap-3">
          <Trophy className="text-primary" size={36} />
          LEADERBOARD
        </h2>

        {isLoading ? (
          <div
            className="flex justify-center py-12"
            data-ocid="leaderboard.loading_state"
          >
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        ) : (
          <div
            className="card-red-border rounded-2xl bg-card overflow-hidden"
            data-ocid="leaderboard.table"
          >
            {entries?.slice(0, 10).map((entry, i) => (
              <div
                key={entry.playerName}
                className={`flex items-center gap-4 px-6 py-4 border-b border-border last:border-0 ${
                  i === 0 ? "bg-primary/10" : i % 2 === 0 ? "bg-muted/20" : ""
                }`}
                data-ocid={`leaderboard.item.${i + 1}`}
              >
                <div
                  className={`font-orbitron font-black text-xl w-8 ${
                    i === 0
                      ? "text-yellow-400"
                      : i === 1
                        ? "text-gray-300"
                        : i === 2
                          ? "text-amber-600"
                          : "text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </div>
                <div className="font-orbitron font-bold text-foreground flex-1">
                  {entry.playerName}
                </div>
                <div className="font-orbitron text-accent font-bold flex items-center gap-1">
                  <Gem size={14} /> {entry.gems.toString()}
                </div>
              </div>
            ))}
            {(!entries || entries.length === 0) && (
              <div
                className="px-6 py-12 text-center text-muted-foreground font-orbitron"
                data-ocid="leaderboard.empty_state"
              >
                NO SCORES YET. BE THE FIRST BAGWORKER! 🎒
              </div>
            )}
          </div>
        )}

        {!hasSubmitted && !submitted && gameScore > 0 && (
          <div
            className="mt-8 card-red-border rounded-2xl bg-card p-6"
            data-ocid="leaderboard.panel"
          >
            {!tweeted ? (
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="text-3xl">🎒</div>
                <div className="font-orbitron font-black text-lg text-foreground">
                  You scored <span className="text-accent">{gameScore} 💎</span>
                  !
                </div>
                <p className="font-orbitron text-xs text-muted-foreground max-w-md">
                  To submit your score to the leaderboard, tweet about your game
                  with your @username and we'll track it!
                </p>
                <button
                  type="button"
                  onClick={handleTweet}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#1DA1F2] text-white font-orbitron font-bold text-sm uppercase hover:opacity-90 transition-opacity"
                  data-ocid="leaderboard.primary_button"
                >
                  <Twitter size={16} /> TWEET YOUR SCORE
                </button>
                <p className="font-orbitron text-xs text-muted-foreground/60">
                  After tweeting, come back to enter your @username below
                </p>
                <button
                  type="button"
                  onClick={() => setTweeted(true)}
                  className="font-orbitron text-xs text-primary underline hover:opacity-80"
                  data-ocid="leaderboard.secondary_button"
                >
                  Already tweeted? Click here
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4 items-end"
              >
                <div className="flex-1">
                  <label
                    htmlFor="lb-name"
                    className="block font-orbitron text-xs text-muted-foreground mb-2 uppercase tracking-widest"
                  >
                    YOUR X USERNAME
                  </label>
                  <input
                    id="lb-name"
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="@yourusername"
                    maxLength={30}
                    className="w-full bg-muted/40 border border-border rounded-xl px-4 py-3 font-orbitron text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    data-ocid="leaderboard.input"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="font-orbitron text-xs text-muted-foreground">
                    SCORE: <span className="text-accent">{gameScore} 💎</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isPending || !playerName.trim()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-orbitron font-bold text-sm uppercase glow-red hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    data-ocid="leaderboard.submit_button"
                  >
                    {isPending ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {isPending ? "SUBMITTING..." : "SUBMIT TO LEADERBOARD"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memeIdea, setMemeIdea] = useState("");
  const [gameScore, setGameScore] = useState(0);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const copyCA = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Contract address copied! 🎒");
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Orbitron', monospace" }}
    >
      <Toaster />

      {/* STICKY NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a
            href="/"
            className="font-orbitron font-black text-lg text-foreground glow-red-text hover:text-primary transition-colors"
            data-ocid="nav.link"
          >
            🎒 BAGWORKER
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-orbitron text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <RedButton
              href={TELEGRAM_URL}
              className="hidden sm:inline-flex"
              data-ocid="nav.primary_button"
            >
              <SiTelegram size={14} /> JOIN
            </RedButton>
            <button
              type="button"
              className="lg:hidden text-foreground p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="nav.toggle"
            >
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground mb-1" />
              <div className="w-5 h-0.5 bg-foreground" />
            </button>
          </div>
        </div>

        {/* LIVE TICKER */}
        <LiveTicker />

        {mobileMenuOpen && (
          <div className="lg:hidden bg-card border-b border-border px-4 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-orbitron text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 mt-2">
              <RedButton
                href={TELEGRAM_URL}
                className="flex-1 justify-center"
                data-ocid="nav.primary_button"
              >
                <SiTelegram size={14} /> TELEGRAM
              </RedButton>
              <RedButton
                href={X_URL}
                className="flex-1 justify-center"
                data-ocid="nav.secondary_button"
              >
                <SiX size={14} /> X
              </RedButton>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        className="pt-36 pb-16 sm:pb-24 px-4 sm:px-5 text-center"
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, #0d0004 50%, #1a0000 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <img
              src="/assets/uploads/img_3922-019d2573-6553-718f-9bc6-1687cfa882af-3.jpeg"
              alt="BAGWORKER Mascot"
              className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 mx-auto rounded-full card-red-border object-cover"
            />
          </div>
          <h1
            className="font-orbitron font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-4 animate-flicker"
            style={{
              textShadow:
                "0 0 30px rgba(225,29,46,0.6), 0 0 60px rgba(225,29,46,0.2)",
            }}
          >
            🎒 BAGWORKER
          </h1>
          <p className="font-orbitron text-sm md:text-base text-muted-foreground mb-2 max-w-2xl mx-auto">
            The Backbone of Every Pump
          </p>
          <p className="font-orbitron text-lg md:text-xl text-accent mb-10 max-w-2xl mx-auto">
            Carry the Bags. Earn the Gems.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <RedButton href={JUPITER_URL} data-ocid="hero.primary_button">
              BUY ON JUPITER
            </RedButton>
            <RedButton href={DEXSCREENER_URL} data-ocid="hero.secondary_button">
              VIEW CHART
            </RedButton>
            <RedButton href={TELEGRAM_URL} data-ocid="hero.secondary_button">
              <SiTelegram size={14} /> TELEGRAM
            </RedButton>
          </div>

          <div className="mt-10 inline-flex items-center gap-3 bg-card card-red-border rounded-2xl px-4 sm:px-5 py-3 max-w-full overflow-hidden">
            <span className="font-orbitron text-xs text-muted-foreground shrink-0">
              CA:
            </span>
            <span className="font-orbitron text-xs text-foreground truncate">
              {CA}
            </span>
            <button
              type="button"
              onClick={copyCA}
              className="font-orbitron text-xs text-primary hover:opacity-80 transition-opacity shrink-0"
              data-ocid="hero.secondary_button"
            >
              {copied ? "COPIED!" : "COPY"}
            </button>
          </div>
        </div>
      </section>

      {/* LORE */}
      <section id="lore" className="py-12 sm:py-20 px-4 sm:px-5 section-dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black mb-10 glow-red-text">
            🎒 BAGWORKER LORE
          </h2>
          <div className="font-orbitron text-sm md:text-base text-muted-foreground leading-loose space-y-4">
            <p>
              Bagworker represents the unsung heroes of the Solana trenches —
              the holders who grind, shill, create, and carry the bags.
            </p>
            <p>
              Born from SolportTom&apos;s rallying tweet, Bagworkers became the
              loyal soldiers behind every pump.
            </p>
            <p className="text-primary font-bold text-lg">
              Hidden backpack emojis began appearing in dev bios.
            </p>
            <div className="flex flex-col gap-2 my-6">
              <span className="text-accent text-xl font-bold">A signal.</span>
              <span className="text-accent text-xl font-bold">A cult.</span>
              <span className="text-accent text-xl font-bold">A movement.</span>
            </div>
            <p className="text-foreground font-bold text-lg">
              Every gem must be carried.
            </p>
          </div>
        </div>
      </section>

      {/* HOW TO BUY */}
      <section
        id="buy"
        className="py-12 sm:py-20 px-4 sm:px-5 section-gradient"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-12 glow-red-text">
            🛒 HOW TO BUY
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_TO_BUY.map((item, i) => (
              <div
                key={item.title}
                className="card-red-border rounded-2xl bg-card p-6 flex flex-col gap-3 text-center"
                data-ocid={`buy.item.${i + 1}`}
              >
                <div className="text-4xl">{item.step}</div>
                <div className="font-orbitron font-bold text-sm text-foreground">
                  {item.title}
                </div>
                <div className="font-orbitron text-xs text-muted-foreground">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <RedButton
              href={JUPITER_URL}
              className="text-lg px-10 py-4"
              data-ocid="buy.primary_button"
            >
              BUY BAGWORKER NOW
            </RedButton>
          </div>
        </div>
      </section>

      {/* LIVE CHART */}
      <section className="py-12 sm:py-20 px-4 sm:px-5 section-gradient">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-10 glow-red-text">
            📈 LIVE CHART
          </h2>
          <div className="card-red-border rounded-2xl overflow-hidden h-[350px] sm:h-[500px] md:h-[600px]">
            <iframe
              src={`${DEXSCREENER_URL}?embed=1`}
              width="100%"
              height="100%"
              title="BAGWORKER DEX Chart"
              className="block"
            />
          </div>
        </div>
      </section>

      {/* SWAP */}
      <section className="py-12 sm:py-20 px-4 sm:px-5 section-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-10 glow-red-text">
            🔄 BUY BAGWORKER
          </h2>
          <div className="card-red-border rounded-2xl overflow-hidden h-[350px] sm:h-[500px] md:h-[600px]">
            <iframe
              src={JUPITER_URL}
              width="100%"
              height="100%"
              title="Jupiter Swap"
              className="block"
            />
          </div>
        </div>
      </section>

      {/* MEME GALLERY */}
      <section
        id="memes"
        className="py-12 sm:py-20 px-4 sm:px-5 section-gradient"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-12 glow-red-text">
            🖼️ MEME GALLERY
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-8">
            {MEME_IMAGES.map((src, i) => (
              <div
                key={src}
                className="card-red-border rounded-lg overflow-hidden aspect-square"
                data-ocid={`memes.item.${i + 1}`}
              >
                <img
                  src={src}
                  alt={`BAGWORKER meme ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-center font-orbitron text-sm text-muted-foreground">
            Upload community memes soon.
          </p>
        </div>
      </section>

      {/* GEM GAME */}
      <section id="game" className="py-12 sm:py-20 px-4 sm:px-5 section-dark">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black text-center mb-8 glow-red-text">
            🎮 BAGWORKER GEM GAME
          </h2>
          <HowToPlayCard />
          <div className="w-full overflow-x-hidden">
            <GemGame onScoreUpdate={setGameScore} />
          </div>
        </div>
      </section>

      {/* PFP MAKER */}
      <section className="py-12 sm:py-20 px-4 sm:px-5 section-gradient">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black mb-8 glow-red-text">
            🎒 PFP MAKER
          </h2>
          <div className="card-red-border rounded-2xl bg-card p-10 flex flex-col items-center gap-5">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary flex items-center justify-center text-4xl">
              🎒
            </div>
            <p className="font-orbitron text-sm text-muted-foreground">
              Add backpack overlays soon.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-foreground font-orbitron font-bold text-sm uppercase border border-border hover:border-primary transition-colors"
              data-ocid="pfp.upload_button"
            >
              UPLOAD PHOTO
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              data-ocid="pfp.dropzone"
            />
          </div>
        </div>
      </section>

      {/* AI MEME GENERATOR */}
      <section className="py-12 sm:py-20 px-4 sm:px-5 section-dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-orbitron text-3xl md:text-4xl font-black mb-8 glow-red-text">
            🤖 AI MEME GENERATOR
          </h2>
          <div className="card-red-border rounded-2xl bg-card p-8 flex flex-col gap-5">
            <input
              type="text"
              value={memeIdea}
              onChange={(e) => setMemeIdea(e.target.value)}
              placeholder="Enter meme idea..."
              className="w-full bg-muted/40 border border-border rounded-xl px-4 py-3 font-orbitron text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              data-ocid="meme.input"
            />
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-orbitron font-bold text-sm uppercase glow-red hover:opacity-90 transition-opacity"
              onClick={() => toast.info("AI integration coming soon! 🤖")}
              data-ocid="meme.primary_button"
            >
              GENERATE MEME
            </button>
            <p className="font-orbitron text-xs text-muted-foreground">
              AI integration coming.
            </p>
          </div>
        </div>
      </section>

      {/* LEADERBOARD */}
      <LeaderboardSection gameScore={gameScore} />

      {/* FOOTER */}
      <footer className="py-16 px-4 sm:px-5 border-t border-border section-dark">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6">
          <div className="font-orbitron font-black text-2xl glow-red-text">
            🎒 BAGWORKER
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 font-orbitron text-xs text-muted-foreground">
            <span>CA:</span>
            <button
              type="button"
              onClick={copyCA}
              className="text-primary hover:opacity-80 transition-opacity break-all"
            >
              {CA}
            </button>
          </div>
          <div className="flex items-center justify-center gap-6">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-orbitron text-sm text-muted-foreground hover:text-primary transition-colors"
              data-ocid="footer.link"
            >
              <SiX size={16} /> X
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-orbitron text-sm text-muted-foreground hover:text-primary transition-colors"
              data-ocid="footer.link"
            >
              <SiTelegram size={16} /> TELEGRAM
            </a>
            <a
              href="https://x.com/i/communities/2036560274480578967"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-orbitron text-sm text-muted-foreground hover:text-primary transition-colors"
              data-ocid="footer.link"
            >
              <ExternalLink size={16} /> COMMUNITY
            </a>
          </div>
          <p className="font-orbitron text-xs text-muted-foreground/60">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:opacity-80 transition-opacity"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

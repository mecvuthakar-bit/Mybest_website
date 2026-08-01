import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  fetchSiteContent,
  recordVisit,
  saveGiftOpen,
  saveLoveMessage,
  saveQuizAnswer,
  saveQuizComplete,
} from "./api.js";

const CONFIG = {
  girlfriendName: "Tuze agau Karte",
  yourName: "Your baccha",
  relationshipStart: "2024-09-15T00:00:00",
  heroMessage: "From every little smile to every crazy memory, you made my world feel softer, warmer, and completely yours.",
};

const pickupLines = [
  "Are you made of stardust? Because the whole universe feels jealous when you smile.",
  "I was going to flirt with you… but honestly, your eyes already made me forget the line.",
  "You are dangerously attractive — my heart keeps losing all self-control around you.",
  "Forget butterflies. You give my entire soul a system overload.",
  "If kisses were stars, I would give you the entire sky — and still ask for one more.",
  "You are the reason ‘good night’ feels incomplete without one slightly shameless thought.",
  "I do not need a favourite place. Anywhere close to you becomes one.",
  "Your smile should come with a warning: highly addictive and impossible to ignore.",
];

const gifts = [
  {
    icon: "💌",
    title: "A Little Letter",
    text: "You are not just my girlfriend. You are my safest place, my favourite notification, and the most beautiful part of my everyday life.",
  },
  {
    icon: "💋",
    title: "A Dangerous Coupon",
    text: "Redeem this for unlimited forehead kisses, tight hugs, one long date, and one kiss that lasts a little longer than planned.",
  },
  {
    icon: "🌙",
    title: "Midnight Promise",
    text: "Even on difficult days, I will choose communication, effort, patience, and us. Always us.",
  },
  {
    icon: "🎁",
    title: "Secret Surprise",
    text: "Your real gift is currently loading… meanwhile, please accept one boyfriend who is completely obsessed with you.",
  },
];

const questions = [
  "Do you love me?",
  "Will you keep stealing my hoodies and my heart?",
  "Am I still your favourite human?",
  "Will you go on a romantic date with me?",
  "Can I keep flirting with you forever?",
];

const romanticSong = {
  title: "In Every Lifetime",
  subtitle: "An original little love song made only for this website",
  lyrics: [
    "Stay close, the night feels softer with you.",
    "Your hand can turn any place into home.",
    "Every road in my heart leads back to you.",
    "Even silence sounds beautiful beside you.",
    "When the whole world changes, I will still choose us.",
    "In every lifetime, my favourite hello will be you.",
    "So keep this melody whenever you miss me.",
    "My love, you are the song I never want to end.",
  ],
};

const loveLetter = [
  `Soooo…. Finally it is timee to havee something special for youu babdyaa…. Itsss my baby’s dayyy, my Girlfriend Day… Happiest Girlfriend Day my sweetheart 💗👉👈🫶😚😚. From where do I even start, yaarr… my little sweet cream pie… ky sanguu babdu tuza baddlee ge raja… tuzeee dole madhee je sukh ahee naa te kadhich kuthe milnar nahi malaa bacchu.` ,
  `Tuzee premmm abhala sarkhe mothee ahee ani ragg tr sun peksha garam ahee 🤭. Ani tuzee lipsss babduu… apn jevha movie la gelo hoto na Spider-Man la, tikade Burger King la tuzee lipsss baghunn mi melt zhaloo ge piludii… kase etkee chotuse pan etkee goad aheett tee… ekdam tasty ahet ani te 👉👈🫣🤭💕.` ,
  `Tuze kauthuk kona sobatch karu nahi shakt mi piluu… karann China ni fake sun banavlaa, tya peksha tr tu hot ahess… ani chandra vr dag ahet… pan maza chandre tr saglyatt goad distoo ani etkaa cham cham to ki saglee stars peksha tohch glow karto mala… mg ase hote ki tuu mazi chandre ani tya varche mi dag 🤭🤭🫣👉👈💕.` ,
  `Apn bhetloo tya divashi jevha gharat kon navhte tevha… tr mi vedach zhalo hotoo. That timee tuzi khup athwan yet hotii babdya, ani tu alisss yaarr, tee mi kadhi nahi visru shaknarr. Tuzii kisss, tu hug kelele… kadhich mi nahi visru shaknarr. Jevha tu kiss kartos na, sagle asa vatte ki time stop zhalay… tevha fakte tuu diste. Dole bande kele tarii tuch astee raja.` ,
  `Ani piluu, mi tuza angavr aloo, tula javall gheun zoploo… it was something like mi khupp crave karat hoto pilu tuza touch, tuzii mayaa… 😭🥹. Every thing you have done for mee is like the MOST PERFECT THING FOR ME.` ,
  `Even on my bday you surprised me with the Hotwheels, Kinderjoys, and your presence, bacchudi. Aplii pretek bhet kahinakahi tarii shikavte babdyaa. Sagle problems solve hotat piluu jevha tu bhetiss tevhaa. You are my most safest place, my comfort place, my person, and my everything.` ,
  `My lovee for you is beyond this universe. I act weird like a child when you are with me. The only thing that makes me happy and keeps me motivated is youu, my darling. Apn bhandtoo bacchudii… pan shevtii aplyala aplya doghan shivay konach nahiye ge raja. It is not just a bond of girlfriend and boyfriend… it is a bond of love between us, just like eternity, my gudiya.` ,
  `My best gift from God is youu. Even God knows we are meant to be together for eternity. The souls of us will never be separated. The thing I have — you — is the biggest flex of mine, baby. Even though we fight, we do not have the option of breaking up. The first kiss, holding hands, and holding your waist for the first time… all of that is soo precious for me.` ,
  `Talking about your beauty, my love… the cute smile, those small twinkling eyes, that little nose piercing which shines so much 🤭… it feels like having a precious diamond in my life ❤️. In this huge world where everyone is lost in their own world, I am just lost in you and in those beautiful eyes.` ,
  `The last but not the least, my love — be happy. I am always there for you in every situation, in every high and low, even on the days we are apart. I am just so happy because God gave a beautiful and loving heart and soul in my life with the name Tuze agau Karte ❤️💗👉👈🤭😚.` ,
  `Babdyaa, the most precious thing in the world for me is your smile. Tere bina jindagii adhuri lagti haii… jaise Radha Krishna ke bina kahaani adhuri hai. I am soooo grateful for you being with me in everything — even in highs and lows. I will be there with youu for everyy thing, whatever happens, I am there by your side.` ,
  `This is just a little part of what I want to tell youu. I want too tell you more by kissing, hugging you like a babyyy, having fun with you, spending timeless hours together, cuddling with youu, and what not mazi gondu. Tu mazya ayushta alya pasunn itss everything like a miracle… like an asteroid entering in my life that is one in a billion.` ,
  `And yeahh babdyaa, last but not the least, I appreciate youu for choosing me in this whole world. Even in the best handsome guys, you still found me. ITS US, ITS UNIQUE, ITS YOU AND ME 💓💕🥹🫶.` ,
  `I loveeeeeee youuuuu choooo muchhh mazii baykooo, mazi mommy, mazi sexyy curvy pogiii, mazi piluu, mazi gonduuu, mazi rasmalaii, mazi kuchu puchu, mazi sweetheart, mazi babduuu… my everything, my universe bacchaa. I fuckingggggg loveeeeeee youuuuuuuuuuuuuuuu soooo muchhh bacchudiiii 💋💞💖.`
];

const memoryCaptions = [
  "One selfie, one bouquet, and my whole world smiling beside me.",
  "This lakeside moment looked calm, but my heart was going crazy for you.",
  "You holding flowers while I held the luck of my life.",
  "If love had a picture-perfect frame, it would look like us here.",
  "Even a simple moment becomes special when it is you and me together.",
  "Birthday girl energy with flowers, cake, and the prettiest smile ever.",
  "That happy little selfie where your smile made the whole evening glow.",
  "Mirror mirror on the wall… how am I supposed to behave when you look this hot at all?",
  "You looked way too tempting here, and I was exactly where I wanted to be — close to you.",
  "A quiet mirror moment, but my mind was definitely having not-so-quiet thoughts about you.",
  "That hug made me forget the whole world… and made me want to pull you even closer.",
  "Standing beside you anywhere already feels like reaching my destination.",
  "One more mirror memory where keeping my eyes off you was completely impossible.",
  "You in my arms like that felt dangerously perfect… exactly where I always want you.",
  "Even your normal little expressions become my favourite thing to look at.",
  "Those eyes deserved a close-up because they trap me every single time.",
  "This smile of yours should honestly be protected like treasure.",
  "The way you leaned in here had me thinking about stealing one more kiss from you.",
  "Even in black and white, your beauty still outshines everything.",
  "This cuddle looks innocent, but you know how badly I wanted to keep kissing you there.",
  "Two sleepy faces, one very full heart.",
  "Your head on my shoulder is my favourite view… and your closeness is my favourite addiction.",
  "A tiny monochrome moment, but still a lifetime memory for me.",
  "Your smile here is sweeter than the ice cream in your hand.",
  "Caught in the mirror… but honestly I was caught staring at how insanely attractive you looked.",
  "That close hug in the dark made me want the moment — and you — all to myself.",
  "Even the smallest close-up of you feels more beautiful than a whole movie.",
  "This selfie feels like sunshine, blush, and the kind of chemistry I can never hide around you.",
  "A princess in pink, and somehow still my favourite person ever.",
  "Traditional clothes, happy smiles, and my heart completely stolen.",
  "This picture feels like softness, sweetness, and forever.",
  "One cute selfie, one thumbs-up, and one very lucky boyfriend.",
  "That birthday setup was lovely, but nothing there was prettier than you.",
  "Flowers in your hands looked beautiful, but still not as beautiful as you.",
  "Even through a phone screen, you still managed to steal all my attention.",
  "Walking around with you is enough to turn an ordinary road into a memory.",
  "A city night, pretty lights, and you making everything feel magical.",
  "One fun event photo and one more reason I adore us.",
  "You and that dog both looked too precious for one frame.",
  "That outfit, those curves, that glow — honestly, how was I supposed to look anywhere else?",
  "Holding you close in a busy place made me want to whisper all my naughty little thoughts only to you.",
  "This mirror picture is giving soft-girl magic, dangerous curves, and full boyfriend obsession.",
  "You looked unreal here… the kind of unreal that makes me want one long hug and an even longer kiss.",
  "A full-length memory of elegance, hotness, and every bit of my attention stuck on you.",
  "This little candid is full of comfort, chaos, love… and the chemistry we both pretend is innocent.",
  "Sitting together like this made forever feel very possible.",
  "Nighttime selfies hit different when the person beside you is also the reason for your late-night thoughts.",
  "Your reflection here looks like a secret little invitation for me to come closer.",
  "Ending the gallery with you and a flower… exactly my kind of perfection."
];

const memories = Array.from({ length: 49 }, (_, index) => ({
  id: index + 1,
  src: `/photos/memory-${String(index + 1).padStart(2, "0")}.webp`,
  label: `Memory ${String(index + 1).padStart(2, "0")}`,
  caption: memoryCaptions[index] || "Another little us moment I never want to lose.",
}));

function getElapsed(startDate) {
  const now = new Date();
  const start = new Date(startDate);
  const diff = Math.max(0, now - start);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

function App() {
  const [content, setContent] = useState({
    ...CONFIG,
    pickupLines,
    gifts,
    questions,
    songTitle: romanticSong.title,
    songLyrics: romanticSong.lyrics,
  });
  const [elapsed, setElapsed] = useState(() => getElapsed(CONFIG.relationshipStart));
  const [activeGift, setActiveGift] = useState(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [yesCount, setYesCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ left: 390, top: 50 });
  const [flowers, setFlowers] = useState([]);
  const [introOpen, setIntroOpen] = useState(true);
  const [finalOpen, setFinalOpen] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeLyric, setActiveLyric] = useState(0);
  const [connectionState, setConnectionState] = useState("connecting");
  const [secretName, setSecretName] = useState("");
  const [secretMessage, setSecretMessage] = useState("");
  const [messageStatus, setMessageStatus] = useState("");
  const [activeMemory, setActiveMemory] = useState(null);
  const gardenRef = useRef(null);
  const quizPlaygroundRef = useRef(null);
  const yesButtonRef = useRef(null);
  const audioRef = useRef(null);

  const pickupLineList = Array.isArray(content.pickupLines) && content.pickupLines.length
    ? content.pickupLines
    : pickupLines;
  const giftList = Array.isArray(content.gifts) && content.gifts.length
    ? content.gifts
    : gifts;
  const questionList = Array.isArray(content.questions) && content.questions.length
    ? content.questions
    : questions;
  const songTitle = typeof content.songTitle === "string" && content.songTitle.trim()
    ? content.songTitle
    : romanticSong.title;
  const songLyrics = Array.isArray(content.songLyrics) && content.songLyrics.length
    ? content.songLyrics
    : romanticSong.lyrics;
  const relationshipStart = content.relationshipStart || CONFIG.relationshipStart;


  const moveNoButton = useCallback(() => {
    const playground = quizPlaygroundRef.current;
    if (!playground || quizCompleted) return;

    const buttonWidth = window.innerWidth <= 600 ? 104 : 118;
    const buttonHeight = window.innerWidth <= 600 ? 48 : 54;
    const padding = 12;
    const maxX = Math.max(padding, playground.clientWidth - buttonWidth - padding);
    const maxY = Math.max(padding, playground.clientHeight - buttonHeight - padding);
    const yesRect = yesButtonRef.current?.getBoundingClientRect();
    const parentRect = playground.getBoundingClientRect();

    let candidate = { left: padding, top: padding };
    for (let attempt = 0; attempt < 40; attempt += 1) {
      candidate = {
        left: Math.floor(padding + Math.random() * Math.max(1, maxX - padding)),
        top: Math.floor(padding + Math.random() * Math.max(1, maxY - padding)),
      };

      if (!yesRect) break;
      const yesBox = {
        left: yesRect.left - parentRect.left - 14,
        right: yesRect.right - parentRect.left + 14,
        top: yesRect.top - parentRect.top - 14,
        bottom: yesRect.bottom - parentRect.top + 14,
      };
      const overlaps = !(
        candidate.left + buttonWidth < yesBox.left ||
        candidate.left > yesBox.right ||
        candidate.top + buttonHeight < yesBox.top ||
        candidate.top > yesBox.bottom
      );
      if (!overlaps) break;
    }

    setNoPosition(candidate);
  }, [quizCompleted]);

  useEffect(() => {
    let mounted = true;

    fetchSiteContent()
      .then((result) => {
        if (!mounted) return;
        const backendContent = result?.content;
        if (backendContent && typeof backendContent === "object") {
          setContent((current) => ({ ...current, ...backendContent, girlfriendName: CONFIG.girlfriendName }));
        }
        setConnectionState("connected");
      })
      .catch(() => {
        if (mounted) setConnectionState("offline");
      });

    recordVisit().catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setElapsed(getElapsed(relationshipStart));
    const id = setInterval(
      () => setElapsed(getElapsed(relationshipStart)),
      1000
    );
    return () => clearInterval(id);
  }, [relationshipStart]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setActiveGift(null);
        setActiveMemory(null);
        setFinalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const updateLyrics = () => {
      const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 48;
      const segment = duration / songLyrics.length;
      setActiveLyric(Math.min(songLyrics.length - 1, Math.floor(audio.currentTime / segment)));
    };
    const markPlaying = () => setIsMusicPlaying(true);
    const markPaused = () => setIsMusicPlaying(false);

    audio.addEventListener("timeupdate", updateLyrics);
    audio.addEventListener("play", markPlaying);
    audio.addEventListener("pause", markPaused);
    return () => {
      audio.removeEventListener("timeupdate", updateLyrics);
      audio.removeEventListener("play", markPlaying);
      audio.removeEventListener("pause", markPaused);
    };
  }, [songLyrics.length]);

  useEffect(() => {
    const resetNoButton = () => {
      window.requestAnimationFrame(moveNoButton);
    };
    resetNoButton();
    window.addEventListener("resize", resetNoButton);
    return () => window.removeEventListener("resize", resetNoButton);
  }, [moveNoButton]);

  const stars = useMemo(
    () =>
      Array.from({ length: 65 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        top: `${(index * 53) % 100}%`,
        size: `${1 + (index % 3)}px`,
        delay: `${(index % 12) * 0.35}s`,
      })),
    []
  );

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setIsMusicPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const closeIntroAndPlay = async () => {
    setIntroOpen(false);
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    try {
      await audio.play();
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const handleYes = () => {
    const nextCount = yesCount + 1;
    const currentQuestion = questionList[questionIndex];
    setYesCount(nextCount);
    saveQuizAnswer(currentQuestion, "YES").catch(() => {});

    if (questionIndex < questionList.length - 1) {
      setQuestionIndex((current) => current + 1);
      window.requestAnimationFrame(moveNoButton);
    } else {
      saveQuizComplete(nextCount).catch(() => {});
      setQuizCompleted(true);
      setFinalOpen(true);
    }
  };

  const handleGiftOpen = (gift) => {
    setActiveGift(gift);
    saveGiftOpen(gift.title).catch(() => {});
  };

  const handleSecretMessage = async (event) => {
    event.preventDefault();
    setMessageStatus("Saving your reply...");

    try {
      const result = await saveLoveMessage(secretName || content.girlfriendName, secretMessage);
      setMessageStatus(result.message);
      setSecretMessage("");
    } catch (error) {
      setMessageStatus(error.message);
    }
  };

  const growFlower = (event) => {
    if (!gardenRef.current) return;
    const rect = gardenRef.current.getBoundingClientRect();
    const point = event.touches?.[0] ?? event;
    const x = point.clientX - rect.left;
    const y = point.clientY - rect.top;
    const flowerTypes = ["🌹", "🌷", "🌻", "🌸", "🪻", "🌺", "💐", "🌼"];
    const flower = {
      id: `${Date.now()}-${Math.random()}`,
      x,
      y,
      icon: flowerTypes[Math.floor(Math.random() * flowerTypes.length)],
      scale: 0.7 + Math.random() * 0.7,
      rotate: -18 + Math.random() * 36,
    };
    setFlowers((current) => [...current.slice(-79), flower]);
  };

  return (
    <div className="app-shell">
      <div className="star-field" aria-hidden="true">
        {stars.map((star) => (
          <span
            className="star"
            key={star.id}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="floating-characters" aria-hidden="true">
        <span className="character character-one">🐈‍⬛</span>
        <span className="character character-two">🦋</span>
        <span className="character character-three">🐰</span>
        <span className="character character-four">💘</span>
      </div>

      <nav className="glass-nav">
        <a href="#home" className="brand">L♡VE MODE</a>
        <span className={`api-status ${connectionState}`}>
          {connectionState === "connected" ? "● LOVE SYNCED" : connectionState === "offline" ? "● LOCAL MODE" : "● CONNECTING"}
        </span>
        <div>
          <a href="#memories">Memories</a>
          <a href="#song">Our Song</a>
          <a href="#gifts">Gifts</a>
          <a href="#quiz">Questions</a>
          <a href="#garden">Flower Garden</a>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="moon-orbit" aria-hidden="true">
            <div className="moon">☾</div>
            <span className="orbit-heart">♥</span>
          </div>

          <div className="eyebrow">A LITTLE WEBSITE FOR MY FAVOURITE GIRL</div>
          <h1>
            Happy Girlfriend Day,
            <span>{content.girlfriendName}.</span>
          </h1>
          <p className="hero-copy">{content.heroMessage}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#gifts">Open your surprises</a>
            <a className="ghost-button" href="#garden">Grow us a garden</a>
          </div>

          <div className="counter-card">
            <p>We have been choosing each other for</p>
            <div className="counter-grid">
              {Object.entries(elapsed).map(([label, value]) => (
                <div key={label}>
                  <strong>{String(value).padStart(2, "0")}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <small>Since {new Date(relationshipStart).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</small>
          </div>

          <div className="scroll-cue">Scroll slowly, beautiful ↓</div>
        </section>

        <section className="section pickup-section">
          <div className="section-heading">
            <span>FLIRT ALERT</span>
            <h2>One line at a time…</h2>
          </div>
          <div className="pickup-card">
            <span className="quote-mark">“</span>
            <p>{pickupLineList[lineIndex % pickupLineList.length]}</p>
            <button
              type="button"
              onClick={() => setLineIndex((current) => (current + 1) % pickupLineList.length)}
            >
              Give me another one 😏
            </button>
          </div>
        </section>

        <section className="section memories-section" id="memories">
          <div className="memories-heading">
            <div className="section-heading">
              <span>OUR LITTLE UNIVERSE</span>
              <h2>49 moments, each one used only once.</h2>
            </div>
            <p>Tap any photo to see it properly. No repeated cards, no endless duplicate slider — just our memories.</p>
          </div>
          <div className="memory-wall">
            {memories.map((memory, index) => (
              <button
                className={`memory-card memory-card-${(index % 7) + 1}`}
                type="button"
                key={memory.id}
                onClick={() => setActiveMemory(memory)}
                style={{ "--memory-delay": `${(index % 12) * 0.05}s` }}
                aria-label={`Open ${memory.label}`}
              >
                <img
                  src={memory.src}
                  alt={`${content.girlfriendName} and me — ${memory.label}`}
                  loading={index < 6 ? "eager" : "lazy"}
                  decoding="async"
                />
                <span>{memory.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section song-section" id="song">
          <div className="song-player-card">
            <div className={`vinyl-wrap ${isMusicPlaying ? "playing" : ""}`} aria-hidden="true">
              <div className="vinyl-disc">
                <span>♡</span>
              </div>
              <div className="tone-arm" />
            </div>
            <div className="song-copy">
              <span>OUR ORIGINAL LOVE SONG</span>
              <h2>{songTitle}</h2>
              <p>{romanticSong.subtitle}</p>
              <button className="song-play-button" type="button" onClick={toggleMusic}>
                {isMusicPlaying ? "Pause our song ❚❚" : "Play our song ▶"}
              </button>
            </div>
          </div>
          <div className="lyrics-card" aria-live="polite">
            <span className="lyrics-label">LYRICS FOR YOU</span>
            {songLyrics.map((line, index) => (
              <p className={index === activeLyric && isMusicPlaying ? "active" : ""} key={line}>
                {line}
              </p>
            ))}
          </div>
        </section>

        <section className="section" id="gifts">
          <div className="section-heading">
            <span>TOUCH TO OPEN</span>
            <h2>Four tiny gifts for you</h2>
          </div>
          <div className="gift-grid">
            {giftList.map((gift, index) => (
              <button
                className="gift-box"
                type="button"
                onClick={() => handleGiftOpen(gift)}
                key={gift.title}
                style={{ animationDelay: `${index * 0.18}s` }}
              >
                <span className="gift-ribbon" />
                <span className="gift-icon">{gift.icon}</span>
                <strong>Gift {index + 1}</strong>
                <small>Tap me</small>
              </button>
            ))}
          </div>
        </section>

        <section className="section quiz-section" id="quiz">
          <div className="section-heading">
            <span>THE MOST SERIOUS TEST</span>
            <h2>Choose carefully 😌</h2>
          </div>
          <div className="quiz-card">
            <div className="progress-dots">
              {questionList.map((_, index) => (
                <span className={index <= questionIndex ? "active" : ""} key={index} />
              ))}
            </div>
            <div className="question-character">(˶ᵔ ᵕ ᵔ˶)♡</div>
            <h3>{questionList[questionIndex]}</h3>
            <p>The “No” button is a little shy. Try catching it.</p>
            <div className="quiz-playground" ref={quizPlaygroundRef}>
              <button
                className="yes-button"
                ref={yesButtonRef}
                type="button"
                onClick={handleYes}
              >
                YES, OBVIOUSLY ❤️
              </button>
              {!quizCompleted && (
                <button
                  className="no-button"
                  type="button"
                  style={{ left: noPosition.left, top: noPosition.top }}
                  onPointerEnter={moveNoButton}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    moveNoButton();
                  }}
                  onClick={moveNoButton}
                  aria-label="No button that runs away only inside the question area"
                >
                  NO 🙄
                </button>
              )}
            </div>
          </div>
        </section>

        <section
          className="section garden-section"
          id="garden"
          ref={gardenRef}
          onPointerDown={growFlower}
        >
          <div className="garden-copy">
            <span>OUR MAGIC GARDEN</span>
            <h2>Touch anywhere and grow a flower</h2>
            <p>Every tap becomes one more little thing I would bring you.</p>
          </div>
          <div className="garden-ground" aria-hidden="true" />
          {flowers.map((flower) => (
            <div
              className="grown-flower"
              key={flower.id}
              style={{
                left: flower.x,
                top: flower.y,
                transform: `translate(-50%, -95%) scale(${flower.scale}) rotate(${flower.rotate}deg)`,
              }}
              aria-hidden="true"
            >
              <span className="flower-head">{flower.icon}</span>
              <span className="flower-stem" />
              <span className="flower-leaf left" />
              <span className="flower-leaf right" />
            </div>
          ))}
          <button className="clear-garden" type="button" onClick={(event) => {
            event.stopPropagation();
            setFlowers([]);
          }}>
            Clear garden
          </button>
        </section>

        <section className="section reply-section" id="reply">
          <div className="section-heading">
            <span>SAVED IN OUR SECRET VAULT</span>
            <h2>Leave me a little reply</h2>
          </div>
          <form className="reply-card" onSubmit={handleSecretMessage}>
            <label>
              Your name
              <input
                type="text"
                value={secretName}
                onChange={(event) => setSecretName(event.target.value)}
                placeholder={content.girlfriendName}
                maxLength={60}
              />
            </label>
            <label>
              Your secret message
              <textarea
                value={secretMessage}
                onChange={(event) => setSecretMessage(event.target.value)}
                placeholder="Write something only we should know..."
                minLength={2}
                maxLength={1200}
                required
              />
            </label>
            <button type="submit">Save my reply 💌</button>
            {messageStatus && <p className="message-status">{messageStatus}</p>}
          </form>
        </section>

        <section className="section final-letter" id="letter">
          <div className="letter-card real-letter">
            <span className="wax-seal">♥</span>
            <p>ONE LAST THING</p>
            <h2>A Letter For You</h2>
            <div className="letter-body">
              {loveLetter.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <p className="letter-note">This is only one little part of everything I still want to tell you in person.</p>
            <div className="signature">— {content.yourName}</div>
          </div>
        </section>
      </main>

      <audio ref={audioRef} src="/music/ours-forever.mp3" loop preload="auto" />
      <button
        className={`music-fab ${isMusicPlaying ? "playing" : ""}`}
        type="button"
        onClick={toggleMusic}
        aria-label={isMusicPlaying ? "Pause romantic music" : "Play romantic music"}
      >
        <span>{isMusicPlaying ? "♫" : "♪"}</span>
        {isMusicPlaying ? "Our song is playing" : "Play our song"}
      </button>

      {introOpen && (
        <div className="modal-backdrop intro-modal">
          <div className="modal-card intro-card">
            <div className="intro-hearts">♥ ♥ ♥</div>
            <p>PRIVATE MESSAGE FOR</p>
            <h2>{content.girlfriendName}</h2>
            <span>This website contains dangerous levels of love, flirting, and boyfriend obsession.</span>
            <button type="button" onClick={closeIntroAndPlay}>I can handle it ❤️</button>
          </div>
        </div>
      )}

      {activeMemory && (
        <div className="modal-backdrop memory-lightbox" onClick={() => setActiveMemory(null)}>
          <div className="memory-lightbox-card" onClick={(event) => event.stopPropagation()}>
            <button
              className="memory-close"
              type="button"
              onClick={() => setActiveMemory(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <img src={activeMemory.src} alt={`${content.girlfriendName} and me — ${activeMemory.label}`} />
            <div className="memory-lightbox-copy">
              <span>OUR MEMORY</span>
              <strong>{activeMemory.label}</strong>
              <p>{activeMemory.caption}</p>
            </div>
          </div>
        </div>
      )}

      {activeGift && (
        <div className="modal-backdrop" onClick={() => setActiveGift(null)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setActiveGift(null)}>×</button>
            <div className="modal-gift-icon">{activeGift.icon}</div>
            <p>A gift just for you</p>
            <h2>{activeGift.title}</h2>
            <span>{activeGift.text}</span>
            <button type="button" onClick={() => setActiveGift(null)}>Keep it forever</button>
          </div>
        </div>
      )}

      {finalOpen && (
        <div className="modal-backdrop celebration-modal" onClick={() => setFinalOpen(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="confetti">💖 ✨ 💋 🌹 ✨ 💖</div>
            <p>TEST RESULT</p>
            <h2>Correct answer: You are mine forever.</h2>
            <span>You said yes {yesCount} times. Screenshot this as legally binding proof 😌</span>
            <button type="button" onClick={() => setFinalOpen(false)}>Seal it with a kiss</button>
          </div>
        </div>
      )}

      <footer>Made with dangerous amounts of love · {new Date().getFullYear()}</footer>
    </div>
  );
}

export default App;

"use client"

import React, { useEffect, useRef, useState } from "react";
import { playSoundEffect } from "@/lib/sound-effects";
import { createConfetti } from "@/lib/confetti";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";

type Phase = "menu" | "draw" | "race" | "celebrate" | "quiz";

interface GameData {
  coins: number;
  bestTime: number | null;
}

// Expanded pool of educational concepts
const concepts = {
  speed: {
    title: "Formula: Speed",
    text: "Speed = Distance ÷ Time. This tells you how fast you're going! It's used in cars, planes, and even to measure how fast you can run.",
    quiz: [{ question: "If a car travels 120 miles in 2 hours, what is its speed?", options: ["60 mph", "120 mph", "240 mph"], correct: 0 }],
  },
  area: {
    title: "Formula: Area of a Rectangle",
    text: "Area = Length × Width. This is used to calculate the space inside a shape, like figuring out how much carpet you need for a room!",
    quiz: [{ question: "A room is 10 feet long and 8 feet wide. What is its area?", options: ["18 sq ft", "80 sq ft", "40 sq ft"], correct: 1 }],
  },
  pythagoras: {
    title: "Pythagorean Theorem",
    text: "a² + b² = c². For a right-angled triangle, this helps find the length of the longest side. Game developers use it to calculate the direct distance between players!",
    quiz: [{ question: "If side 'a' is 3 and side 'b' is 4, what is side 'c'?", options: ["5", "7", "25"], correct: 0 }],
  },
  percentage: {
    title: "Formula: Percentages",
    text: "To find a percentage, divide the part by the whole and multiply by 100. It's used for everything from store discounts to your phone's battery level!",
    quiz: [{ question: "What is 50% of 200?", options: ["50", "200", "100"], correct: 2 }],
  },
  volume: {
    title: "Formula: Volume of a Box",
    text: "Volume = Length × Width × Height. This measures the space inside a 3D object, like how much water can fit in a fish tank.",
    quiz: [{ question: "A box is 2ft long, 3ft wide, and 4ft high. What is its volume?", options: ["9 cubic ft", "24 cubic ft", "12 cubic ft"], correct: 1 }],
  },
  average: {
    title: "Concept: Average",
    text: "The average is the 'middle' value of a set of numbers. Add all the numbers together, then divide by how many numbers there are. It's used for calculating average test scores!",
    quiz: [{ question: "What is the average of 2, 4, and 6?", options: ["4", "6", "12"], correct: 0 }],
  },
  ratio: {
    title: "Concept: Ratios",
    text: "A ratio compares two quantities. If a recipe needs 2 cups of flour for every 1 cup of sugar, the ratio is 2:1. This is essential in cooking and engineering.",
    quiz: [{ question: "If the ratio of red to blue marbles is 3:1 and there are 4 blue marbles, how many red ones are there?", options: ["3", "8", "12"], correct: 2 }],
  },
};

// --- Main Component ---
export default function MathRacers() {
  const [phase, setPhase] = useState<Phase>("menu");
  const [carDataUrl, setCarDataUrl] = useState<string | null>(null);
  const [coins, setCoins] = useState<number>(0);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [lastScore, setLastScore] = useState<number>(0);
  const [user, setUser] = useState<User | null>(null);
  const [conceptsLearned, setConceptsLearned] = useState<string[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        getGameData().then((data) => {
          if (data) {
            setCoins(data.coins);
            setBestTime(data.bestTime);
          }
        });
      }
    });
    return () => unsubscribe();
  }, []);

  const getGameData = async (): Promise<GameData | null> => {
    if (!user) return null;
    const docRef = doc(db, "math-racers", user.uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as GameData) : null;
  };

  const saveGameData = async (data: GameData) => {
    if (!user) return;
    const docRef = doc(db, "math-racers", user.uid);
    await setDoc(docRef, data, { merge: true });
  };

  const onDrawingDone = (dataUrl: string) => {
    setCarDataUrl(dataUrl);
    setPhase("race");
    setConceptsLearned([]);
  };

  const onFinishRace = async (time: number, learned: string[]) => {
    setLastScore(learned.length); // Score is how many concepts were learned
    setConceptsLearned(learned);
    const earned = learned.length * 5; // 5 coins per concept
    const newCoins = coins + earned;
    let newBestTime = bestTime;

    if (!bestTime || time < bestTime) {
      newBestTime = time;
    }

    setCoins(newCoins);
    setBestTime(newBestTime);
    await saveGameData({ coins: newCoins, bestTime: newBestTime });
    setPhase("celebrate");
  };

  const renderPhase = () => {
    switch (phase) {
      case "menu":
        return <StartMenu coins={coins} bestTime={bestTime} onStart={() => setPhase("draw")} />;
      case "draw":
        return <DrawCanvas onDone={onDrawingDone} onCancel={() => setPhase("menu")} />;
      case "race":
        return <RaceTrack carImage={carDataUrl} onFinish={onFinishRace} />;
      case "celebrate":
        return <CelebrationScreen coins={coins} score={lastScore} onContinue={() => setPhase("menu")} onQuiz={() => setPhase("quiz")} />;
      case "quiz":
        return <QuizScreen concepts={conceptsLearned} onDone={() => setPhase("menu")} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#A0E7E5] to-[#FFEDB5] p-6">
      <div className="max-w-5xl mx-auto">{renderPhase()}</div>
    </div>
  );
}

// --- UI Components ---

function StartMenu({ coins, bestTime, onStart }: any) {
    return (
      <div className="bg-white/80 rounded-xl p-6 shadow-lg text-center">
        <h1 className="text-3xl font-extrabold text-[#034f4f]">Math Racers: Learning Lane</h1>
        <p className="mt-2 text-[#034f4f]">Draw your car, then race and hit the Learning Stones to discover new math concepts!</p>
        <div className="mt-6">
          <button className="px-8 py-4 rounded-lg bg-[#B4F8C8] font-bold text-xl text-[#034f4f] transform hover:scale-105 transition-transform" onClick={onStart}>Start Drawing!</button>
        </div>
        <div className="mt-6 flex gap-6 items-center justify-center">
          <div className="text-sm text-[#034f4f]">Coins: <span className="font-bold">{coins}</span></div>
          <div className="text-sm text-[#034f4f]">Best time: {bestTime ? `${bestTime}s` : '—'}</div>
        </div>
        <div className="mt-4 text-xs text-[#034f4f]">Use the Right Arrow Key to accelerate!</div>
      </div>
    )
}

function DrawCanvas({ onDone, onCancel }: any) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const drawingRef = useRef(false)
    const lastRef = useRef<{ x: number; y: number } | null>(null)
  
    useEffect(() => {
      const c = canvasRef.current
      if (!c) return
      const dpr = window.devicePixelRatio || 1
      c.width = Math.floor(c.clientWidth * dpr)
      c.height = Math.floor(c.clientHeight * dpr)
      const ctx = c.getContext('2d')!
      ctx.fillStyle = '#fff7e6'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineWidth = 8 * dpr
      ctx.strokeStyle = '#034f4f'
    }, [])
  
    const getPos = (e: PointerEvent | TouchEvent | MouseEvent) => {
      const c = canvasRef.current
      if (!c) return { x: 0, y: 0 }
      const rect = c.getBoundingClientRect()
      const touch = (e as TouchEvent).touches?.[0]
      const clientX = touch ? touch.clientX : (e as MouseEvent).clientX;
      const clientY = touch ? touch.clientY : (e as MouseEvent).clientY;
      const dpr = window.devicePixelRatio || 1;
      return { x: (clientX - rect.left) * dpr, y: (clientY - rect.top) * dpr }
    }
  
    useEffect(() => {
      const c = canvasRef.current
      if (!c) return
      const ctx = c.getContext('2d')!
  
      function start(e: PointerEvent) {
        drawingRef.current = true
        const p = getPos(e as any)
        lastRef.current = p
      }
      function move(e: PointerEvent) {
        if (!drawingRef.current) return
        const p = getPos(e as any)
        if (!lastRef.current) return
        ctx.beginPath()
        ctx.moveTo(lastRef.current.x, lastRef.current.y)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        lastRef.current = p
      }
      function end() {
        drawingRef.current = false
        lastRef.current = null
      }
  
      c.addEventListener('pointerdown', start as any)
      window.addEventListener('pointermove', move as any)
      window.addEventListener('pointerup', end)
  
      return () => {
        c.removeEventListener('pointerdown', start as any)
        window.removeEventListener('pointermove', move as any)
        window.removeEventListener('pointerup', end)
      }
    }, [])
  
    const clearCanvas = () => {
      const c = canvasRef.current
      if (!c) return
      const ctx = c.getContext('2d')!
      ctx.clearRect(0, 0, c.width, c.height)
      ctx.fillStyle = '#fff7e6'
      ctx.fillRect(0, 0, c.width, c.height)
    }
  
    const finish = () => {
      const c = canvasRef.current
      if (!c) return
      const data = c.toDataURL('image/png')
      onDone(data)
    }
  
    return (
      <div className="bg-white/90 rounded-xl p-4 shadow-lg">
        <h2 className="font-bold text-xl text-[#034f4f]">Draw Your Car</h2>
        <div className="mt-3 flex gap-3">
          <div className="flex-1">
            <div className="bg-gray-100 border rounded-lg overflow-hidden" style={{ height: 280 }}>
              <canvas ref={canvasRef} className="w-full h-full block" />
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={clearCanvas} className="px-4 py-2 bg-[#B4F8C8] rounded">Clear</button>
              <button onClick={finish} className="px-4 py-2 bg-[#A0E7E5] rounded font-bold">Done Drawing</button>
              <button onClick={onCancel} className="ml-auto px-3 py-2 bg-white/50 rounded">Cancel</button>
            </div>
          </div>
          <div className="w-56 p-3 bg-white rounded-lg">
            <p className="text-sm text-[#034f4f]">Tips</p>
            <ul className="text-xs mt-2 text-[#034f4f] list-disc list-inside">
              <li>Draw a roof and two wheels.</li>
              <li>Keep shapes simple and bold.</li>
            </ul>
          </div>
        </div>
      </div>
    )
}

function CelebrationScreen({ coins, score, onContinue, onQuiz }: any) {
    return (
      <div className="bg-white/90 rounded-xl p-6 text-center">
        <h2 className="text-3xl font-extrabold text-[#034f4f]">Race Finished!</h2>
        <p className="mt-2">You discovered {score} new concepts!</p>
        <p className="mt-1">Total Coins: {coins}</p>
        <div className="mt-6 flex gap-4 justify-center">
          <button onClick={onContinue} className="px-6 py-3 bg-[#B4F8C8] rounded font-bold">Back to Menu</button>
          <button onClick={onQuiz} className="px-6 py-3 bg-[#A0E7E5] rounded font-bold">Test Your Knowledge</button>
        </div>
      </div>
    )
}

function QuizScreen({ concepts: learned, onDone }: { concepts: string[], onDone: () => void }) {
    const questions = learned.flatMap(key => concepts[key as keyof typeof concepts].quiz);
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
  
    const handleAnswer = (choiceIndex: number) => {
      setSelected(choiceIndex);
      if (choiceIndex === questions[current].correct) {
        setScore(s => s + 1);
        playSoundEffect('success');
      } else {
        playSoundEffect('click');
      }
      setTimeout(() => {
        setSelected(null);
        setCurrent(c => c + 1);
      }, 1200);
    }
  
    if (questions.length === 0) {
      return (
         <div className="bg-white/90 rounded-xl p-6 text-center">
          <h2 className="text-2xl font-bold text-[#034f4f]">No new concepts were discovered in that race.</h2>
          <p className="mt-2">Try racing again to find more Learning Stones!</p>
          <button onClick={onDone} className="mt-4 px-6 py-3 bg-[#B4F8C8] rounded font-bold">Back to Menu</button>
        </div>
      )
    }
  
    if (current >= questions.length) {
      return (
        <div className="bg-white/90 rounded-xl p-6 text-center">
          <h2 className="text-3xl font-extrabold text-[#034f4f]">Quiz Complete!</h2>
          <p className="mt-2 text-xl">You scored: {score} / {questions.length}</p>
          <button onClick={onDone} className="mt-4 px-6 py-3 bg-[#B4F8C8] rounded font-bold">Back to Menu</button>
        </div>
      )
    }
  
    const q = questions[current];
    
    // Debugging output
    console.log("Current question object (q):", q);
    console.log("Total questions:", questions.length);
    console.log("Current question index:", current);

    if (!q) {
      return (
        <div className="bg-white/90 rounded-xl p-6 text-center text-red-500">
          <h2 className="text-2xl font-bold">Error: Question data missing!</h2>
          <p>Please report this bug.</p>
          <button onClick={onDone} className="mt-4 px-6 py-3 bg-[#B4F8C8] rounded font-bold">Back to Menu</button>
        </div>
      );
    }

    return (
      <div className="bg-white/90 rounded-xl p-6 text-[#034f4f]">
        <h2 className="text-2xl font-bold mb-4 text-center">Test Your Knowledge!</h2>
        <div className="text-lg mb-4">{q.question}</div>
        <div className="flex flex-col gap-3">
          {q.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={selected !== null}
              className={`p-3 rounded text-left transition-colors ${
                selected !== null
                  ? (i === q.correct ? 'bg-green-400' : (i === selected ? 'bg-red-400' : 'bg-gray-200'))
                  : 'bg-white hover:bg-[#A0E7E5]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        {/* Temporary Debug Info */}
        <div className="mt-4 text-xs text-gray-500">
          Debug: Q Length: {questions.length}, Current: {current}, Q: {JSON.stringify(q)}
        </div>
      </div>
    )
}

// --- Game Logic and Rendering ---

const useKeys = () => {
  const [keys, setKeys] = useState({ forward: false });
  useEffect(() => {
    const keyMap = { ArrowRight: 'forward' };
    const onKey = (e: KeyboardEvent) => {
      if (Object.keys(keyMap).includes(e.key)) {
        e.preventDefault();
        setKeys(k => ({ ...k, [keyMap[e.key as keyof typeof keyMap]]: e.type === 'keydown' }));
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
    };
  }, []);
  return keys;
};

function RaceTrack({ carImage, onFinish }: { carImage: string | null; onFinish: (time: number, learned: string[]) => void; }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const keys = useKeys();
  const keysRef = useRef(keys);

  const worldOffsetRef = useRef(0);
  const speedRef = useRef(0);
  const elapsedRef = useRef(0);
  const conceptsLearnedRef = useRef<string[]>([]);
  
  const [explanation, setExplanation] = useState<{title: string, text: string} | null>(null);
  const [stones, setStones] = useState<any[]>([]);
  const stonesRef = useRef(stones);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        window.speechSynthesis.cancel(); // Cancel any previous speech
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.error("Speech synthesis failed.", e);
      }
    }
  };

  useEffect(() => {
    if (explanation) {
      const textToSpeak = `${explanation.title}. ${explanation.text}`;
      speak(textToSpeak);
    }
  }, [explanation]);

  useEffect(() => {
    if (carImage) {
      const img = new Image();
      img.src = carImage;
      imgRef.current = img;
    }
    
    const allConceptKeys = Object.keys(concepts);
    const shuffled = allConceptKeys.sort(() => 0.5 - Math.random());
    const selectedKeys = shuffled.slice(0, 4 + Math.floor(Math.random() * 2));
    
    const stoneArr = [];
    let last = 1500;
    for (const key of selectedKeys) {
      stoneArr.push({ id: key, x: last, y: 285, conceptKey: key });
      last += 1500 + Math.random() * 1000;
    }
    setStones(stoneArr);

  }, [carImage]);

  useEffect(() => {
    keysRef.current = keys;
  }, [keys]);

  useEffect(() => {
    stonesRef.current = stones;
  }, [stones]);

  useEffect(() => {
    const c = canvasRef.current;
    if (c) {
      c.width = c.clientWidth * window.devicePixelRatio;
      c.height = c.clientHeight * window.devicePixelRatio;
    }
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [explanation]);

  const loop = (time: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = time;
    const dt = (time - lastTimeRef.current) / 1000;
    lastTimeRef.current = time;

    if (explanation) {
        rafRef.current = requestAnimationFrame(loop);
        return;
    }
    
    elapsedRef.current += dt;

    const acceleration = 600;
    const friction = 0.98;
    const maxSpeed = 1200;

    if (keysRef.current.forward) {
        speedRef.current += acceleration * dt;
    }
    speedRef.current *= friction;
    speedRef.current = Math.min(maxSpeed, Math.max(0, speedRef.current));
    worldOffsetRef.current += speedRef.current * dt;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const g = ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#A0E7E5');
    g.addColorStop(1,'#FFEDB5');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h);

    const mountainOffset = (worldOffsetRef.current * 0.1) % w;
    ctx.fillStyle = '#b0c4b1';
    ctx.beginPath();
    ctx.moveTo(-w + mountainOffset, h * 0.6);
    for (let x = -w; x < w * 2; x += 120) {
      ctx.lineTo(x + mountainOffset, h * 0.6 - 40 * Math.sin(x / 120));
      ctx.lineTo(x + 60 + mountainOffset, h * 0.6);
    }
    ctx.fill();

    const treeOffset = (worldOffsetRef.current * 0.4);
    for (let i = 0; i < 15; i++) {
      const treeX = (i * 200 - treeOffset) % (w + 200);
      ctx.fillStyle = '#2d8f65';
      ctx.fillRect((treeX + w + 200) % (w + 200) - 100, h * 0.55, 16, 60);
    }

    const roadY = h * 0.75;
    ctx.fillStyle = '#3b3b3b';
    ctx.fillRect(0, roadY - 100, w, 150);

    const carScreenX = w * 0.25;

    stonesRef.current.forEach(stone => {
      if (stone.hit) return;
      const screenX = stone.x - worldOffsetRef.current;
      if (screenX < -50 || screenX > w + 50) return;
      
      ctx.fillStyle = '#8a8a8a';
      ctx.beginPath();
      ctx.ellipse(screenX, stone.y, 30, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', screenX, stone.y + 8);

      if (Math.abs(screenX - carScreenX) < 50) {
          stone.hit = true;
          speedRef.current *= 0.1;
          playSoundEffect('success');
          const concept = concepts[stone.conceptKey as keyof typeof concepts];
          if (concept) {
              setExplanation(concept);
              if (!conceptsLearnedRef.current.includes(stone.conceptKey)) {
                  conceptsLearnedRef.current.push(stone.conceptKey);
              }
          }
      }
    });

    const carY = 285;
    ctx.save();
    ctx.translate(carScreenX, carY + Math.sin(elapsedRef.current * (speedRef.current/100)) * 2);
    if (imgRef.current) {
        ctx.drawImage(imgRef.current, -80, -40, 160, 80);
    }
    ctx.restore();

    const finishX = (stonesRef.current[stonesRef.current.length - 1]?.x || 10000) + 600;
    if (worldOffsetRef.current >= finishX) {
        createConfetti();
        onFinish(Math.round(elapsedRef.current), conceptsLearnedRef.current);
        return;
    }
    
    const progress = (worldOffsetRef.current / finishX) * 100;
    drawHUD(ctx, w, h, progress);

    rafRef.current = requestAnimationFrame(loop);
  };

  function drawHUD(ctx: CanvasRenderingContext2D, w: number, h: number, lap: number) {
    const dpr = window.devicePixelRatio || 1;
    const barW = Math.min(480, w - 160);
    const x = (w - barW) / 2;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    roundRect(ctx, x, 16, barW, 18, 9);
    ctx.fill();
    ctx.fillStyle = '#34c6b5';
    roundRect(ctx, x + 4, 20, Math.max(0, (barW - 8) * (lap / 100)), 10, 5);
    ctx.fill();
  
    ctx.fillStyle = '#034f4f';
    ctx.font = `bold ${14 * dpr}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`Progress: ${Math.floor(lap)}%`, x + 8, 30);
  }
  
  function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-lg">
      <div className="relative">
        <div className="rounded-lg overflow-hidden" style={{ height: 380 }}>
          <canvas ref={canvasRef} className="w-full h-full block bg-transparent" />
        </div>
        {explanation && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
              <ExplanationPopup title={explanation.title} text={explanation.text} onClose={() => setExplanation(null)} />
            </div>
        )}
      </div>
      <div className="mt-2 text-center text-sm text-[#034f4f]">Hold the Right Arrow Key to accelerate!</div>
    </div>
  );
}

function ExplanationPopup({ title, text, onClose }: { title: string, text: string, onClose: () => void }) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center animate-fade-in border-4 border-yellow-400">
        <h3 className="text-2xl font-bold text-[#034f4f] mb-3">{title}</h3>
        <p className="text-[#034f4f] mb-4">{text}</p>
        <button onClick={onClose} className="px-6 py-2 bg-[#B4F8C8] rounded font-bold">Continue Race!</button>
      </div>
    )
}
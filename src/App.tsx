import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { LangProvider } from './lib/lang';
import { Header } from './components/Header';
import { Threshold } from './components/Threshold';
import { Corridor } from './components/Corridor';
import { Covenant, Films } from './components/Films';
import { Archive } from './components/Archive';
import { Rooms } from './components/Rooms';
import { Close } from './components/Close';
import { Narrator } from './components/Narrator';
import { useRevealOnScroll, useStill } from './lib/motion';

export default function App() {
  const [listening, setListening] = useState(false);
  const still = useStill();
  useRevealOnScroll();

  // Weighted, fluid scrolling on desktop pointers. Touch keeps the phone's own native scroll.
  useEffect(() => {
    if (still || !matchMedia('(pointer: fine)').matches) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: -72 },
      // the menu and the photo viewer lock the page through body overflow: respect it
      prevent: () => document.body.style.overflow === 'hidden',
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let id = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [still]);
  const listen = () => setListening(true);
  return (
    <LangProvider>
      <Header onListen={listen} />
      <main id="main">
        <Threshold onListen={listen} />
        <Corridor />
        <Rooms />
        <Covenant />
        <Films />
        <Archive />
      </main>
      <Close />
      <Narrator open={listening} onClose={() => setListening(false)} />
    </LangProvider>
  );
}

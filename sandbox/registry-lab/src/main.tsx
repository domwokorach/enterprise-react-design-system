import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import './index.css';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { AnimatedNumber } from '@/components/ui/animated-number';
import { TextEffect } from '@/components/ui/text-effect';

function App() {
  const [n, setN] = useState(1200);
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-8">
      <TextEffect preset="fade-in-blur" per="word" as="h1" className="text-2xl font-bold">Registry lab: shadcn and Motion Primitives on enterprise tokens</TextEffect>
      <div className="flex items-center gap-3"><Switch id="s" aria-label="Notifications" /><label htmlFor="s">Notifications</label></div>
      <div className="flex items-center gap-4"><Button onClick={() => setN((v) => v + 800)}>Add 800</Button><AnimatedNumber className="text-xl tabular-nums" value={n} /></div>
    </main>
  );
}
createRoot(document.getElementById('root')!).render(<App />);

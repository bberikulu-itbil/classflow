// «Компьютерге орнату»: Chrome / Edge offer an install prompt for the PWA; Safari and iPhone install from the Share menu.
import { useEffect, useState } from 'react';
import { Card } from './index';

let saved: any = null;
addEventListener('beforeinstallprompt', (e: any) => { e.preventDefault(); saved = e; dispatchEvent(new Event('cf-installable')); });

export function InstallCard() {
  const [can, setCan] = useState(!!saved);
  const installed = matchMedia('(display-mode: standalone)').matches;
  useEffect(() => { const f = () => setCan(!!saved); addEventListener('cf-installable', f); addEventListener('appinstalled', f); return () => { removeEventListener('cf-installable', f); removeEventListener('appinstalled', f); }; }, []);
  return (
    <Card className="space-y-2">
      <h2 className="font-semibold">Компьютерге орнату</h2>
      {installed ? <p className="text-sm text-text-secondary">ClassFlow қолданба ретінде ашылып тұр. Жаңартулар өзі келеді.</p> : <>
        <p className="text-sm text-text-secondary">ClassFlow бөлек терезеде, өз белгішесімен ашылады. Жаңартулар өзі келеді, қайта орнату керек емес.</p>
        {can ? <button type="button" onClick={async () => { await saved.prompt(); saved = null; setCan(false); }} className="min-h-[44px] rounded-md bg-accent px-4 font-semibold text-on-accent hover:opacity-90">Орнату</button>
          : <p className="text-sm">Chrome / Edge: мекенжай жолының оң жағындағы ⊕ белгішесі → «Орнату». Safari (Mac): File → Add to Dock. iPhone: Бөлісу → «Home экранына қосу».</p>}
      </>}
    </Card>
  );
}

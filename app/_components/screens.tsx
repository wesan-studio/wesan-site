import Image from 'next/image';

export interface Shot { src: string; alt: string; width: number; height: number }

/** Phone screens, whole, inside a drawn device. */
export function Phones({ screens }: { screens: Shot[] }) {
  return (
    <div className="phones">
      {screens.map((s) => (
        <div key={s.src} className="phone"><Image unoptimized src={s.src} alt={s.alt} width={s.width} height={s.height} /></div>
      ))}
    </div>
  );
}

/** A desktop capture, running off the right edge of the window. */
export function Window({ screen }: { screen: Shot }) {
  return <div className="window"><Image unoptimized src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} /></div>;
}

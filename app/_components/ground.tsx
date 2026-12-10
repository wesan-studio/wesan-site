import type { CSSProperties } from 'react';
import { textureImage, type Texture } from '@/lib/posts';
import { LiveGround } from './live-ground';

/**
 * The home page's one ground: the contour texture fixed behind the whole page, so the sections run over a
 * single drawing instead of each sitting in its own picture. It is one live canvas the size of the screen
 * (live-ground.tsx decides whether it runs), with the static texture as its poster.
 */
export function Ground({ texture }: { texture: Texture }) {
  return (
    <div className="ground" aria-hidden="true" style={{ '--tex': textureImage(texture), '--tex-paper': textureImage(texture, true) } as CSSProperties}>
      <LiveGround texture={texture} />
    </div>
  );
}

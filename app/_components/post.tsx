'use client';

import { usePathname } from 'next/navigation';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { BIO, postFor, textureImage, type Texture } from '@/lib/posts';
import { LiveGround } from './live-ground';

interface PostProps {
  as?: ElementType;
  /** The texture; without one the page's own from lib/posts.ts. */
  texture?: Texture;
  /** Corner labels inside the frame. Without a top left one the page's number and name stand there; null
      leaves the corner empty. */
  tl?: ReactNode;
  tr?: ReactNode;
  /** The bottom right corner; the bio line unless set to null. */
  br?: ReactNode;
  /** The page's own name after its number, for a page under a section (a product, a release), where a back
      link already names the section. */
  name?: string;
  /** The lockup row at the foot. One per page is enough: the hero or the opening carries it. */
  foot?: boolean;
  /** The live ground follows the cursor (the home hero only). */
  interactive?: boolean;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * A composition of the Instagram set: a graded photographic texture full bleed, a warm light leak in the
 * top left corner, grain, an inset hairline frame, mono labels in its corners and the W lockup at the foot.
 * Everything behind the content is decoration and hidden from assistive technology. The ground may come
 * alive (live-ground.tsx) over the static texture, which stays as its poster.
 */
export function Post({ as: Tag = 'div', texture, tl, tr, br = BIO, name: own, foot = true, interactive, className, id, style, children }: PostProps) {
  const page = postFor(usePathname() || '/');
  const name = texture ?? page.texture;
  const vars = { '--tex': textureImage(name), '--tex-paper': textureImage(name, true), ...style } as CSSProperties;
  const left = tl === undefined ? `N° ${page.n} · ${own ?? page.label}` : tl;
  return (
    <Tag className={`post${className ? ` ${className}` : ''}`} id={id} style={vars}>
      <div className="post-ground" aria-hidden="true"><LiveGround texture={name} interactive={interactive} /></div>
      <span className="post-frame" aria-hidden="true" />
      {(left || tr) && (
        <div className="post-top lbl" aria-hidden="true">
          {left && <span>{left}</span>}
          {tr && <span>{tr}</span>}
        </div>
      )}
      {children}
      {foot && (
        <div className="post-foot lbl" aria-hidden="true">
          <span className="lockup"><span className="brand-mark" />Wesan</span>
          {br && <span className="post-br">{br}</span>}
        </div>
      )}
    </Tag>
  );
}

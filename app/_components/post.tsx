'use client';

import { usePathname } from 'next/navigation';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { BIO, postFor, textureImage, type Texture } from '@/lib/posts';

interface PostProps {
  as?: ElementType;
  /** The texture; without one the page's own from lib/posts.ts. */
  texture?: Texture;
  /** Corner labels inside the frame. Without a top left one the page's number and name stand there. */
  tl?: ReactNode;
  tr?: ReactNode;
  /** The bottom right corner; the bio line unless set to null. */
  br?: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * A composition of the Instagram set: a graded photographic texture full bleed, a warm light leak in the
 * top left corner, grain, an inset hairline frame, mono labels in its corners and the W lockup at the foot.
 * Everything behind the content is decoration and hidden from assistive technology.
 */
export function Post({ as: Tag = 'div', texture, tl, tr, br = BIO, className, id, style, children }: PostProps) {
  const page = postFor(usePathname() || '/');
  const name = texture ?? page.texture;
  const vars = { '--tex': textureImage(name), '--tex-paper': textureImage(name, true), ...style } as CSSProperties;
  return (
    <Tag className={`post${className ? ` ${className}` : ''}`} id={id} style={vars}>
      <span className="post-ground" aria-hidden="true" />
      <span className="post-frame" aria-hidden="true" />
      <div className="post-top lbl" aria-hidden="true">
        <span>{tl ?? `N° ${page.n} · ${page.label}`}</span>
        {tr && <span>{tr}</span>}
      </div>
      {children}
      <div className="post-foot lbl" aria-hidden="true">
        <span className="lockup"><span className="brand-mark" />Wesan</span>
        {br && <span className="post-br">{br}</span>}
      </div>
    </Tag>
  );
}

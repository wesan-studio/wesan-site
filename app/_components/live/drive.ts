/**
 * A multiplier on the topo engine's drift that the page can steer without remounting the engine: the home
 * story (story.tsx) lowers it as the hero scrolls away, so the ground calms under the reading. Read once a
 * frame by topo.tsx; 1 is the engine's own speed.
 */
export const drive = { speed: 1 };

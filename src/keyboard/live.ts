/**
 * What changes on every frame, shared by the keyboard and the camera rig: the current (animated)
 * size of the key area, and the seconds the keyboard has been running. Time stops while a panel
 * covers the scene and goes on afterwards. three-fiber's own clock would start again from zero,
 * and the keys would arrive all over again.
 */
export const live = { w: 5, d: 3, time: 0 }

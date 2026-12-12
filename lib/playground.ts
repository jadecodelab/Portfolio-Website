/** Size of the desk scene's viewBox in content/playground/desk.svg. */
export const deskScene = { width: 1200, height: 620 } as const;

export type DeskBox = { x: number; y: number; w: number; h: number };

/**
 * Where each clickable object sits in the scene, in viewBox units, taken from
 * the object's bounds in the Figma file. A post's `demo.object` names one of
 * these. `label` puts the hover tag above or below the object.
 */
export const deskObjects: Record<string, DeskBox & { label: "above" | "below" }> = {
  "sticky-note": { x: 89, y: 92, w: 118, h: 127, label: "above" },
  sketchbook: { x: 61, y: 257, w: 212, h: 199, label: "above" },
  calculator: { x: 275, y: 291, w: 115, h: 165, label: "above" },
  tv: { x: 833, y: 252, w: 159, h: 204, label: "below" },
  window: { x: 851, y: 45, w: 279, h: 195, label: "below" },
};

/** The plant opens no app; clicking it just makes it happy. */
export const deskPlant: DeskBox = { x: 1030, y: 296, w: 100, h: 162 };

/** The laptop screen, where apps will open from in a later step. */
export const deskScreen: DeskBox = { x: 444, y: 164, w: 332, h: 208 };

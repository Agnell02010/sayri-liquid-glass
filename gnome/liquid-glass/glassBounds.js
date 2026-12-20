import { setClipIfChanged, setPositionIfChanged, setSizeIfChanged } from './writes.js';
export const GLASS_CLIP_PADDING = 200;
export const GLASS_SHADOW_MAX_RADIUS = GLASS_CLIP_PADDING - 20;
export function placeScreenGlass(glass, x, y, screenW, screenH, clip) {
    // The glass covers the whole monitor; the clip limits drawing to the glass
    // rect plus room for its shadow.
    // Only a real change of the monitor rect may write position and size:
    // Clutter queues a relayout even for the same values, and an actor with a
    // pending allocation cannot update its stage views while the frame is
    // painted, so the glass disappears for a frame.
    glass.remove_transition('position');
    glass.remove_transition('size');
    setPositionIfChanged(glass, x, y);
    setSizeIfChanged(glass, screenW, screenH);
    setClipIfChanged(glass, clip.x - GLASS_CLIP_PADDING, clip.y - GLASS_CLIP_PADDING, clip.w + GLASS_CLIP_PADDING * 2, clip.h + GLASS_CLIP_PADDING * 2);
}
// The content actor's stage position. It can be NaN on the first frame of an
// animation, so fall back to the last good position, then to the caller's
// prediction.
export function resolveGlassOrigin(actor, memory, fallback) {
    const [x, y] = actor.get_transformed_position();
    if (!Number.isNaN(x) && !Number.isNaN(y)) {
        memory._lastValidAnimAbsX = x;
        memory._lastValidAnimAbsY = y;
        return [x, y];
    }
    if (memory._lastValidAnimAbsX !== undefined && memory._lastValidAnimAbsY !== undefined)
        return [memory._lastValidAnimAbsX, memory._lastValidAnimAbsY];
    return fallback();
}
export function applyGlassScale(effect, cornerRadius, scaleX, scaleY) {
    if (!effect)
        return;
    // The smaller scale keeps the corners round while the menu scales unevenly.
    const currentScale = Math.min(scaleX, scaleY);
    effect.setCornerRadius(cornerRadius * currentScale);
    effect.setAnimationScale(currentScale);
}

import { HorseOverlay } from "./HorseOverlay.js";
export const inject = ['slots'];
export function apply(ctx) {
    ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'dsh-horse-terrarium',
        order: 90,
        label: 'Horse companion',
    }, HorseOverlay));
}
//# sourceMappingURL=index.js.map
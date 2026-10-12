import os

css_path = 'src/components/bencho/bencho.css'

css_content = """

/* ── glass navigation ──────────────────────────────────────
   Same recipe as .gcard: 60% white, 2px frost, refraction,
   lit inner edge. Shapes differ, the material does not. */

/* The bare pane. Same recipe as .gnav and .gdock, with no
   layout of its own — for components that are just a surface
   and want to arrange themselves. A card with a title in one
   corner and a chip in the other is a house style, not a
   requirement, and most things do not need either. */
.gpane, .gnav, .gdock {
  position: relative;
  background: var(--pane);
  -webkit-backdrop-filter:
    blur(var(--g-blur, 2px)) saturate(var(--g-sat, 150%)) brightness(var(--g-bright, 100%));
  backdrop-filter:
    blur(var(--g-blur, 2px)) saturate(var(--g-sat, 150%)) brightness(var(--g-bright, 100%));
  isolation: isolate;
  color: var(--ink);}

.gpane::before, .gnav::before, .gdock::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  /* transparent unless Stroke says otherwise — see the
     stroke block below */
  border: 1px solid transparent;
  pointer-events: none;
  z-index: 3;}

/* ── flat panes ────────────────────────────────────────────
   Set data-surface="flat" on any ancestor and every glass
   surface under it becomes a solid fill with a hairline. The
   inner buttons already sit on rgba(var(--ink-rgb), 0.05)
   with no border, which is what flat wants anyway, so they
   need nothing.

   The frost is switched off at the element rather than through
   a token. A var() holding a url() filter cannot be validated
   at parse time, so the browser would treat it as invalid at
   computed-value time and drop the property outright — which
   breaks the two-declaration fallback the glass depends on. */
/* ══ stroke ═════════════════════════════════════════════════
   Whether a component draws a hairline round itself. OFF by
   default, which is the change: every glass surface carried
   one unconditionally, and a grey line round everything makes
   a wall of components look like a wall of boxes rather than
   a wall of things.

   The line is not load-bearing. A flat pane is a fill against
   a different fill and reads on its own; the ring was there
   to sharpen an edge that was already there.

   Placed ABOVE the glass rules on purpose. Glass draws its
   own lit rim, and that rim is the material rather than a
   stroke — it is what gives a pane thickness. So glass wins
   the border wherever the two meet, and Stroke governs the
   drawn line that flat surfaces would otherwise have. */
[data-stroke="on"] .lab::before,
[data-stroke="on"] .gcard::before,
[data-stroke="on"] .gpane::before,
[data-stroke="on"] .gnav::before,
[data-stroke="on"] .gdock::before,
/* the playful blocks. None of them is glass, so none has a
   lit rim for the stroke to lose to — the hairline is the
   only edge they can have, and it is the whole of what this
   control does for them. */
[data-stroke="on"] .esc-btn::before,
[data-stroke="on"] .slo-track::before,
[data-stroke="on"] .sek-skin::before {
  border-color: var(--pane-edge);}

/* ── the rest of them ────────────────────────────────────────
   Not every block has a ::before to hang a border on, and
   giving each one a pseudo-element it does not otherwise need
   is a lot of stylesheet for a hairline. A 1px spread shadow
   is the same mark by another means — the create menu has
   used exactly this since it was written, for exactly this
   reason — and it composites without touching layout.

   This is what makes Stroke honest on every entry rather than
   on the dozen that happened to be built on a glass pane. */
[data-stroke="on"] .bal,
[data-stroke="on"] .bar-rail,
[data-stroke="on"] .fan-core,
[data-stroke="on"] .step-pill,
[data-stroke="on"] .liq-sw,
[data-stroke="on"] .deck-card,
[data-stroke="on"] .tick-row,
/* NOT the rows. Stroke is a question about the block's own
   edge, and hanging it on every row inside drew four
   hairlines in the middle of a panel that still had none
   round it. `.lab` already carries the ::before this control
   was built for, and the roster's box is a .lab. */

/* ── a ring on a metaball ────────────────────────────────────
   The reorder list's rows are blobs on a filtered layer, and a
   spread shadow drawn there does not survive: the blur smears
   it and the alpha row then crushes what is left to nothing,
   so Stroke appeared to do nothing on this block in either
   theme.

   The ring goes on the UNFILTERED twin instead. Every row is
   drawn twice — a blob that merges and an ink layer above it
   that carries the avatar and the name — and the two share
   their geometry exactly, so an outline on the top one traces
   the shape of the bottom one for free. */
/* ── and the node card ─────────────────────────────────────
   It drew its hairline unconditionally for a revision, which
   is the one thing a block with a Stroke control must not do:
   the control then reads as broken in the Off position,
   because the edge it promises to remove is still there. The
   ring follows the card's own corner, which is a knob. */
[data-stroke="on"] .nod-card {
  box-shadow: 0 0 0 1px var(--pane-edge);
  border-radius: var(--nod-r, 20px);}

/* ── the rim ─────────────────────────────────────────────────
   Every glass surface already drew a 1px ring in one flat
   colour. A flat rim is the single clearest tell that a thing
   is a rectangle with a border rather than a pane with
   thickness: real edges are lit unevenly, and evenly lit ones
   read as ink.

   So the ring becomes a gradient — bright at the corner
   facing the light, almost nothing along the sides that run
   edge-on to it, and a second weaker catch at the far corner
   where the light has come through the pane and out again.

   Painting a gradient in a border needs the border box filled
   and the padding box punched out of it, which is what the
   two masks do: one covers the whole element, one covers only
   the inside, and compositing them apart leaves the rim. It
   is the only way to get a gradient into a border without a
   second element to draw it on.

   Only under glass. Flat keeps its honest hairline, which is
   what a solid pane should have. */
[data-surface="glass"] .lab::before,
[data-surface="glass"] .gcard::before,
[data-surface="glass"] .cmd::before,
[data-surface="glass"] .gpane::before,
[data-surface="glass"] .gnav::before,
[data-surface="glass"] .gdock::before {
  border-color: transparent;
  background:
    linear-gradient(
      142deg,
      rgba(255, 255, 255, var(--g-edge-hi, 0)) 0%,
      rgba(255, 255, 255, var(--g-edge-lo, 0)) 26%,
      rgba(255, 255, 255, var(--g-edge-lo, 0)) 62%,
      rgba(255, 255, 255, var(--g-edge-far, 0)) 100%
    ) border-box;
  -webkit-mask:
    linear-gradient(#000 0 0) padding-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#000 0 0) padding-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;}

/* ── thickness ───────────────────────────────────────────────
   Three marks, and between them they are the difference
   between a pane and a wash.

   The lit line along the top is where light enters the edge of
   a real sheet. The ring is the sheet's own thickness seen
   from straight on. The shadow underneath says the pane is
   ABOVE the page rather than painted onto it — which is the
   one thing a backdrop-filter alone can never say, because a
   filter has no depth.

   All three ride on --glass and are gone at zero, where the
   fallbacks take over and the surface is flat. */
[data-surface="glass"] .lab,
[data-surface="glass"] .gcard,
[data-surface="glass"] .cmd,
[data-surface="glass"] .gpane,
[data-surface="glass"] .gnav,
[data-surface="glass"] .gdock {
  box-shadow: var(--g-shadow,
    /* the top face, catching light through the thickness of
       the pane — inside the rim, not on it */
    inset 0 1px 0 rgba(255, 255, 255, var(--g-spec, 0)),
    /* And what it casts on the page below — wide and soft
       rather than tight and close. It is a different claim
       about how far the pane floats, and the softer one is
       what reads as a sheet resting above the page instead of
       a card stuck to it. */
    0 10px 40px rgba(var(--shadow-rgb), var(--g-lift, 0)));}

[data-surface="flat"] .lab,
[data-surface="flat"] .gcard,
[data-surface="flat"] .cmd,
[data-surface="flat"] .gnav,
[data-surface="flat"] .gdock {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;}

/* .gpane paints the fill and the edge. What is left here is
   only the drop shadow, which the pane does not carry — a
   stack needs it or the three cards read as one sheet. */
.deck-card {
  position: absolute;
  left: 0; right: 0;
  height: 248px;
  /* the wall's gap — see .lab */
  padding: 12px;
  /* nothing to lay out any more — the one child centres itself */
  display: block;
  border-radius: var(--deck-r, 20px);
  box-shadow:
    0 1px 2px rgba(var(--shadow-rgb), 0.05),
    0 10px 26px rgba(var(--shadow-rgb), 0.09);
  touch-action: none;
  will-change: transform;
  transform-origin: 50% 60%;
  /* the resting stack is CSS, keyed off depth. --pull is how
     far the top card has been dragged, so the ones behind rise
     to meet the gap as it clears them. */
  transform:
    translate3d(0, calc(var(--depth) * 13px * (1 - var(--pull, 0) * 0.55)), 0)
    scale(calc(1 - var(--depth) * 0.045 + var(--pull, 0) * var(--depth) * 0.026));
  transition:
    transform 560ms cubic-bezier(0.24, 1.34, 0.38, 1),
    opacity 280ms ease;}

/* ════ the kit ══════════════════════════════════════════════
   Four components with no card chrome. Prefixes bar-, fan-,
   step-, say-. Each lays itself out for what it is rather
   than wearing a title in one corner and a chip in the other. */

/* ── 1 · canvas toolbar ──────────────────────────────────── */
/* One stage for every horizontal bar. The wall scales a
   component by its longest side, so a bar that reserves room
   for a flyout measures larger than a bare one and gets shrunk
   further — which is why the toolbar's glyphs came out smaller
   than the icon bar's despite both being 38px slots.

   Same stage, same measurement, same glyph size on the page.
   150 is the floor: the bar sits centred, and the palette
   needs 74px above that centre line to clear the top. */
.bar-well {
  position: relative;
  width: 264px; height: 150px;
  display: flex; align-items: center; justify-content: center;}

.bar-rail {
  display: inline-flex; align-items: center; gap: var(--bar-gap);
  padding: var(--bar-pad);
  border-radius: var(--bar-r, 14px);}

.bar-tool {
  position: relative;
  width: var(--bar-slot); height: var(--bar-slot);
  display: grid; place-items: center;
  border: 0; /* the rail's corner less the 4px between them */
  border-radius: var(--bar-tool-r, 10px);
  background: transparent;
  /* ── full ink, every tool ────────────────────────────────
     They sat at 45% and the whole rail read as disabled — a
     toolbar where every tool looks unavailable is one nobody
     trusts to do anything. The tools are all live, so they
     are all ink, and the selected one is told apart by its
     pad rather than by the others being dimmed. */
  color: var(--ink);
  cursor: pointer;
  transition: color 200ms ease, background 200ms ease;}

.bar-tool:hover { background: var(--inlay); }

/* ── THE SELECTED PAD ARRIVES ───────────────────────────────
   It was `background: var(--pane-thumb)` on the button, which
   can only cross-fade — the slot was lit or it was not, and
   picking a tool read as a value being set rather than as
   anything happening.

   A pseudo-element can be scaled where the button cannot: the
   button holds the glyph, and scaling it would take the icon
   with it. So the pad is its own layer, opening from 0.72 on a
   curve that goes just past 1. The glyph lifts a hair with it,
   which is what ties the two together — 1.05, small enough to
   be felt rather than watched. */
.bar-tool::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  /* the canvas's selection blue — the colour every design tool
     uses for "this is the tool in your hand" */
  background: var(--pick);
  opacity: 0;
  scale: 0.72;
  transition: opacity 140ms ease, scale 300ms cubic-bezier(0.3, 1.42, 0.4, 1);
  pointer-events: none;}

/* the mark rides over its own pad */
.bar-tool > svg {
  position: relative;
  z-index: 1;
  transition: scale 300ms cubic-bezier(0.3, 1.42, 0.4, 1);}

.bar-tool[data-on="true"] { color: #ffffff; }

.bar-tool[data-on="true"]:hover { background: transparent; }

.bar-tool[data-on="true"]::before { opacity: 1; scale: 1; }

.bar-tool[data-on="true"] > svg { scale: 1.05; }

/* pressed, it yields before it lights */
.bar-tool:active > svg { scale: 0.92; transition-duration: 90ms; }

/* the shortcut letter, only while hovering */
/* the shape slot carries its own notch */
.bar-slot { position: relative; display: inline-flex; }

.bar-notch {
  position: absolute;
  right: 3px; bottom: 3px;
  width: 9px; height: 9px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;}

/* a corner wedge, the universal "there is more here" */
.bar-notch::after {
  content: "";
  position: absolute;
  right: 0; bottom: 0;
  border-left: 5px solid transparent;
  border-bottom: 5px solid var(--ink);
  opacity: 0.4;
  transition: opacity 160ms ease, transform 200ms cubic-bezier(0.28, 1.3, 0.36, 1);}

.bar-notch:hover::after, .bar-notch[data-open="true"]::after { opacity: 0.9; }

/* on the blue pad the wedge goes white with the glyph */
.bar-slot[data-on="true"] .bar-notch::after { border-bottom-color: #ffffff; opacity: 0.85; }

.bar-notch[data-open="true"]::after { transform: scale(1.3); }

.bar-split {
  width: 1px; height: 20px;
  margin: 0 5px;
  background: rgba(var(--ink-rgb), 0.12);}

/* the palette opens as a row above the bar, matching its
   shape — a column read as a dropdown from a toolbar that has
   no dropdowns anywhere else in it */
.bar-flyout {
  position: absolute;
  left: 50%;
  bottom: calc(50% + 33px);
  display: flex; gap: 2px;
  padding: 6px;
  /* the flyout is the rail's own shape, opened */
  border-radius: var(--bar-r, 14px);
  /* A rise you can follow. 240ms on a curve overshooting to
     1.34 is a pop — the panel was at full size before the eye
     had found it, which is why it read as simply being there.
     Longer, gentler, and the opacity given its own slower
     ramp so the fade is the part you notice and the movement
     is what carries it. */
  animation: bar-rise 300ms cubic-bezier(0.22, 1.14, 0.36, 1) both;}

@media (prefers-reduced-motion: reduce) {
  .bar-flyout { animation-duration: 1ms; }
}

/* the toolbar's own well paints a ground; here the ground has
   to be whatever is behind it */
.gtry-over .bar-well { background: transparent; width: auto; height: auto; }

/* ── a flat rim, for comparison ──────────────────────────────
   Reverts the graded rim to one colour all the way round —
   which is what almost every published glass snippet does,
   Apple's own included. It is here so the two can be judged
   against each other on the same ground rather than taken on
   trust, and it applies only inside a test board. */
.gtry[data-rim="flat"] .lab::before,
.gtry[data-rim="flat"] .gcard::before,
.gtry[data-rim="flat"] .cmd::before,
.gtry[data-rim="flat"] .gpane::before,
.gtry[data-rim="flat"] .gnav::before,
.gtry[data-rim="flat"] .gdock::before {
  border-color: var(--try-edge, transparent);
  background: none;
  -webkit-mask: none;
  mask: none;}

@keyframes bar-rise {
  from { opacity: 0; transform: translateX(-50%) translateY(9px) scale(0.965); }
  55%  { opacity: 1; }
  to   { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }}

/* ── 2 · radial ──────────────────────────────────────────── */
.fan-well {
  position: relative;
  width: 300px; height: 210px;
  display: grid; place-items: center;}

/* the arc springs from the core's own centre, so wherever the
   core sits the fan is measured from it */
.fan-arc {
  position: absolute;
  left: 50%; top: 50%;
  width: 0; height: 0;}

.fan-opt {
  position: absolute;
  left: -24px; top: -24px;
  width: 48px; height: 48px;
  display: grid; place-items: center;
  border: 0; border-radius: 999px;
  color: var(--ink);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transition:
    transform 420ms cubic-bezier(0.24, 1.34, 0.38, 1),
    opacity 200ms ease,
    box-shadow 200ms ease;}

.fan-arc[data-open="true"] .fan-opt { opacity: 1; pointer-events: auto; }

/* the one the drag is pointing at */
.fan-opt[data-live="true"] {
  box-shadow: 0 0 0 2px var(--ink);
  z-index: 2;}

.fan-label {
  position: absolute;
  top: calc(100% + 5px);
  font-family: var(--font-mono);
  font-size: 8px; letter-spacing: 0.06em; text-transform: uppercase;
  font-style: normal;
  color: var(--ink-4);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 160ms ease;}

.fan-opt:hover .fan-label,
.fan-opt[data-live="true"] .fan-label { opacity: 1; color: var(--ink-2); }

.fan-core {
  position: relative;
  z-index: 3;
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border: 0; border-radius: 999px;
  /* the other large filled block on the bench, and the one
     CLAUDE.md flags as still riding --ink at 2355px² */
  background: var(--fill-slab, var(--ink));
  color: var(--fill-on, var(--on-ink));
  cursor: pointer;
  touch-action: none;
  /* no shadow: the core is a filled disc and a filled disc is
     already its own edge */
  transition: transform 380ms cubic-bezier(0.24, 1.34, 0.38, 1);}

.fan-core[data-open="true"] { transform: rotate(135deg); }

.fan-core:active { transform: scale(0.94); }

.fan-core[data-open="true"]:active { transform: rotate(135deg) scale(0.94); }

@media (prefers-reduced-motion: reduce) {
  .fan-opt, .fan-core, .say-body, .step-pill { transition-duration: 1ms; }
}

/* dock */
.gdock {
  display: inline-flex;
  align-items: flex-end;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 26px;
  /* sideways is the dock's, up and down stays the page's — a
     finger passing over this on the way down the wall is
     scrolling, not picking. See .tick-row. */
  touch-action: pan-y;}

/* no tile behind the icon: scaling a translucent rectangle over
   glass is what made this look cheap. The glyph scales instead,
   and SVG scales cleanly at any size. */
.gdock-item {
  position: relative;
  width: 44px; height: 44px;
  border: 0;
  background: none;
  color: var(--ink);
  opacity: 0.42;
  display: grid; place-items: center;
  cursor: pointer;
  transition: opacity 220ms ease;}

/* the magnification lives here, so the dot and the label keep
   their own size and their own distance from the bar */
.gdock-glyph {
  display: grid; place-items: center;
  transform-origin: center bottom;
  transition: transform 320ms cubic-bezier(0.24, 1.2, 0.32, 1);}

.gdock-item[data-near="1"] { opacity: 0.66; }

.gdock-item[data-near="0"] { opacity: 1; }

.gdock-item[data-active="true"] { opacity: 1; }

.gdock-item:focus-visible { outline: 1.5px solid var(--ink); outline-offset: 3px; border-radius: 10px; }

/* the running dot, the only persistent mark in the dock */
.gdock-dot {
  position: absolute;
  /* inside the item, not slung underneath it. The glyph is
     20px in a 44px box, so anything hung off the bottom edge
     lands 17px from the mark it belongs to. */
  left: 50%; bottom: 3px;
  width: 3px; height: 3px;
  margin-left: -1.5px;
  border-radius: 50%;
  background: var(--ink);
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 240ms ease, transform 360ms cubic-bezier(0.28, 1.4, 0.36, 1);}

.gdock-dot[data-on="true"] { opacity: 0.55; transform: scale(1); }

/* A 44px button around a 20px glyph leaves 12px of dead space
   at the top, so the offset is measured to clear the dock's
   own edge by 2px rather than the button's. */
.gdock-tip {
  position: absolute;
  bottom: calc(100% + 20px);
  left: 50%;
  transform: translate(-50%, 4px);
  padding: 5px 9px;
  border-radius: 999px;
  background: var(--ink); color: var(--on-ink);
  font-family: var(--font-mono);
  font-size: 8px; line-height: 1.2;
  letter-spacing: 0.06em; text-transform: uppercase;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms ease, transform 260ms cubic-bezier(0.28, 1.3, 0.36, 1);}

.gdock-tip[data-on="true"] { opacity: 1; transform: translate(-50%, 0); }

/* ── 5 · create ──────────────────────────────────────────── */
/* ── back to 244 ────────────────────────────────────────────
   The stage, the panel and the rows are the numbers this was
   drawn at. They had been shrunk three times chasing a
   request that was only ever about the PILL — and shrinking
   the panel with it was wrong twice over: the open state is
   sized by the four rows it has to hold, so taking it down
   crushed the rows, and the stage is sized by the panel plus
   the room the blobs need to travel, so taking THAT down left
   the metaball nowhere to go.

   One number is smaller than it was, and it is the one that
   was asked about. */
.crt-stage {
  position: relative;
  width: 244px; height: 244px;
  /* the two states, as two sets of numbers. One attribute
     picks between them and everything else follows. */
  /* The pill, and only the pill. Its WIDTH is set inline from
     the measured label — see Liquid.tsx — so this is the
     fallback for the frame before that measurement lands, and
     the height is the part that lives here. 46 before. */
  --pill-w: 120px;
  --pill-h: 38px;
  --panel-w: 212px;
  --panel-h: 166px;    /* four rows and the padding; no header any more */
  --w: var(--pill-w);
  --h: var(--pill-h);
  --r: var(--crt-shut-r, 999px);}

.crt-stage[data-open="true"] {
  --w: var(--panel-w);
  --h: var(--panel-h);
  /* 28 outside against a 10px inset leaves 18 for the rows to
     nest in, and a 34px row rounds fully at 17 — so the two
     curves are concentric rather than merely both round. The
     Corner knob moves all three together; see Liquid.tsx. */
  --r: var(--crt-r, 28px);}

/* No metaball filter on this one, and that is the point. The
   other studies have two or more shapes that have to fuse;
   this has exactly one, so a blur can only damage it — at the
   radius the others use, a fifth of this shape's height, the
   corners came back bulged and uneven instead of at the
   radius they were given. The liquid here is entirely in the
   timing. */
.crt-blobs {
  position: absolute; inset: 0;
  pointer-events: none;}

/* one shape, dead centre, in both states */
/* ── CENTRED BY AUTO MARGINS, and it has been three things ──
   A negative margin first, which had to be animated alongside
   the size — two axes on different clocks, and the box drifted
   34px above centre halfway through the morph.

   Then `left: 50%` with `translate(-50%, -50%)`, which fixed
   that: a percentage translate is always half of whatever the
   box is right now, so there is nothing to keep in step.

   And now auto margins, which are self-correcting in the same
   way and use NO TRANSFORM AT ALL. That is the whole reason
   for the third version. This box is a motion.div whose width
   and height Framer writes inline on every frame of the open,
   and a CSS transform on a Framer-managed element is the trap
   this codebase has hit before — CSS `translate` and `scale`
   resolve BEFORE `transform`, and anything the library decides
   to write into `transform` takes the centring with it.
   Reported on iOS as the menu jumping to one side as it opens,
   which is exactly what a lost -50% looks like.

   `inset: 0` plus `margin: auto` centres an absolutely
   positioned box against its containing block whatever size
   the box currently is — no transform to lose, nothing to
   animate, and the same answer every frame. */
.crt-body {
  position: absolute;
  inset: 0;
  margin: auto;
  width: var(--w); height: var(--h);
  border-radius: var(--r);

  background: var(--slab);

  /* No shadow. It had four stacked ones, added when this
     became a white panel on the argument that a white panel on
     a white page has no edge — which was true, and was still
     the wrong fix: it made the menu read as a card lifted off
     the page rather than as the page opening up. Stroke is the
     way to give it an edge now, and it is off by default. */
  /* One move: width, height and the corner all run the same
     curve for the same time. Staggering the axes made the
     open read as two animations queued up rather than one
     thing changing size.

     And no overshoot. A spring past the target takes the
     corner radius with it — the corners dipped under 28 and
     came back, which is a wobble, not a bounce. This curve is
     quick off the mark and lands without ever passing the
     number it is going to. */
  /* width, height and the corner are Framer's now; `scale` stays
     here because the press beat is a discrete state, not a value
     being interpolated from JS. */
  transition: scale 340ms cubic-bezier(0.22, 1, 0.36, 1);}

/* The first beat: pressed down. A plain uniform shrink — the
   button gets smaller, nothing squashes and nothing spreads.
   In fast, because a press should be felt at once and not
   eased into. */
.crt-stage[data-sink="true"] .crt-body,
.crt-stage[data-sink="true"] .crt-pill {
  scale: 0.94;
  /* 120 against a 95ms handoff: the spread starts while this
     is still running, so there is never a frame where nothing
     is moving */
  transition: scale 120ms cubic-bezier(0.35, 0, 0.5, 1);}

/* and closing is the same single move, run down */
.crt-stage:not([data-open="true"]) .crt-body {
  transition: scale 260ms cubic-bezier(0.22, 1, 0.36, 1);}

/* ── a panel, not a slab of ink ───────────────────────────
   `--slab` is redefined for this component rather than
   changed at the root, because exactly two things read it and
   the other is the overlay's Copy button — a primary action
   that should stay filled.

   On the STAGE, not on the body. The shape and the type are
   deliberately two layers here — opaque blobs on a filtered
   one, text riding above on an unfiltered one — and they are
   siblings, so tokens set on the body reach the fill and
   none of the words. The stage is the first element that is
   an ancestor of both.

   `--board` and `--ink` both flip with the theme, so one
   definition covers both: white with dark type in light,
   #212429 with light type in dark — which is what dark
   already had. Only the light theme changes. */
.crt-stage {
  /* the fill layer first, and what this was before it as the
     fallback — so Auto is genuinely unchanged rather than a
     third value that happens to look similar */
  --slab: var(--fill-slab, var(--board));
  --on-slab: var(--fill-on, var(--ink));
  --on-slab-rgb: var(--fill-on-rgb, var(--ink-rgb));}

.crt-ink { position: absolute; inset: 0; }

/* the pill. It does not move aside, it is simply not there
   once the shape has spread. */
/* the same auto-margin centring as .crt-body above, and for
   the second reason given there: three boxes stacked on one
   stage, centred by two different mechanisms, can round a
   sub-pixel apart. One mechanism, one answer. */
.crt-pill {
  position: absolute;
  inset: 0;
  margin: auto;
  width: var(--pill-w); height: var(--pill-h);
  display: flex; align-items: center; justify-content: center; gap: 8px;
  border: 0; background: none;
  color: var(--on-slab);
  font-family: var(--font-ui);
  font-size: 13.5px;
  cursor: pointer;
  transition:
    width 380ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 160ms ease,
    scale 340ms cubic-bezier(0.22, 1, 0.36, 1);}

.crt-stage[data-open="true"] .crt-pill {
  opacity: 0;
  pointer-events: none;
  transition: opacity 120ms ease;}

/* held at full strength through the press: fading it during
   the squash would hide the beat that the squash is for */
.crt-stage[data-sink="true"] .crt-pill { opacity: 1; }

.crt-glyph { display: grid; place-items: center; }

/* the pill takes the width of whatever it is saying, so the
   label can change without it jumping */
.crt-say {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-align: left;
  transition: width 380ms cubic-bezier(0.22, 1, 0.36, 1);}

/* inline-block so it has an offsetWidth to be measured by */
.crt-say > span { display: inline-block; }

/* the window, in the same place */
.crt-panel {
  position: absolute;
  inset: 0;
  margin: auto;
  width: var(--panel-w); height: var(--panel-h);
  padding: 11px 10px;
  color: var(--on-slab);
  pointer-events: none;}

.crt-stage[data-open="true"] .crt-panel { pointer-events: auto; }

.crt-menu {
  margin: 0; padding: 0;
  list-style: none;
  display: grid; align-content: start; gap: 2px;}

.crt-item {
  opacity: 0;
  transform: translateY(6px);
  /* the same curve as the shell, and no overshoot either: a
     row that slides past its resting line and comes back is
     the same wobble at a smaller size. Shortened with it —
     320ms of travel on a box that lands in 180 left the rows
     still moving after the shape had stopped. */
  transition: opacity 150ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);}

.crt-stage[data-open="true"] .crt-item { opacity: 1; transform: none; }

.crt-item button {
  position: relative;
  width: 100%;
  display: flex; align-items: center; gap: 10px;
  height: 34px; padding: 0 14px;
  /* fully round, so a row nests inside the card's own corners
     instead of squaring off against them */
  border: 0; border-radius: var(--crt-row-r, 999px);
  background: none;
  /* 0.78, not the 0.72 this carried when the slab was dark.
     The same fraction is not the same contrast once the ink
     and the ground swap ends: light type at 0.72 on near
     black measured comfortably, dark type at 0.72 on white
     lands at 4.6:1 — over the line but only just, and this is
     the menu's only body text. */
  color: rgba(var(--on-slab-rgb), 0.78);
  font-family: var(--font-ui);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: color 200ms ease;}

.crt-item button:hover { color: var(--on-slab); }

/* ── the hover wash, one per row ───────────────────────────
   It was one pill that travelled between rows and stretched
   on the way. Each row now fades its own in and out; nothing
   moves between them. */
.crt-item button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: rgba(var(--on-slab-rgb), 0.08);
  opacity: 0;
  transition: opacity 220ms ease;
  pointer-events: none;}

@media (hover: hover) {
  .crt-item button:hover::before { opacity: 1; transition-duration: 140ms; }
}

.crt-item button:focus-visible::before { opacity: 1; }

/* the wash sits behind the label, inside its own row */
.crt-item button { isolation: isolate; }

@media (prefers-reduced-motion: reduce) {
  .crt-body, .crt-pill, .crt-item, .crt-say { transition-duration: 1ms; }
}

@media (prefers-reduced-motion: reduce) {
  .crt-stage[data-sink="true"] .crt-body,
    .crt-stage[data-sink="true"] .crt-pill { scale: 1; }
}

"""

with open(css_path, 'a', encoding='utf-8') as f:
    f.write(css_content)

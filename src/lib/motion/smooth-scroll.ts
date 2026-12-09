import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollInputTracker, type WheelDecision } from './scroll-input.ts';

/*
 * Smooth Scrolling mit Lenis – Werte übernommen von thementaledgeteam.com.
 *
 * Lenis nutzt kein Kurven-Easing, sondern lineare Interpolation pro Frame:
 * Jede Frame legt der Scroll `lerp` (11 %) der Reststrecke zum Ziel zurück.
 * Dadurch startet die Bewegung direkt und läuft weich aus. `wheelMultiplier`
 * verkürzt die Strecke pro Mausrad-Raste leicht, was das Ganze ruhiger macht.
 */
export const SMOOTH_SCROLL_OPTIONS = {
	lerp: 0.11,
	wheelMultiplier: 0.9,
	anchors: true,
	// Klick auf einen Link zu einer anderen Seite bricht den laufenden Nachlauf ab.
	stopInertiaOnNavigate: true
} satisfies ConstructorParameters<typeof Lenis>[0];

let instance: Lenis | undefined;

export function getLenis(): Lenis | undefined {
	return instance;
}

/**
 * Startet Lenis und treibt es über den GSAP-Ticker an, damit ScrollTrigger
 * (Reveals, Parallax) im selben Frame wie der Scroll aktualisiert wird.
 * Gibt eine Cleanup-Funktion zurück.
 */
export function initSmoothScroll(): () => void {
	if (typeof window === 'undefined' || instance) return () => {};

	gsap.registerPlugin(ScrollTrigger);

	/*
	 * Mausrad → Lenis glättet. Trackpad → nativer Scroll (das Trackpad hat
	 * eigenes Momentum, Lenis' Glättung darüber fühlt sich schwammig an).
	 *
	 * Ablauf pro wheel-Event:
	 *   1. Capture-Listener (läuft vor Lenis' eigenem Listener) klassifiziert
	 *      das Event und merkt sich die Entscheidung.
	 *   2. Lenis' `virtualScroll`-Hook liest sie aus:
	 *      - smooth:  `smoothWheel = true`  → Lenis animiert wie bisher
	 *      - native:  `smoothWheel = false` → Lenis stoppt eine laufende
	 *        Animation an der aktuellen Position, lässt den Browser scrollen
	 *        und synchronisiert sein Ziel über das native scroll-Event
	 *      - swallow: Nachläufer des alten Geräts → verwerfen
	 *   Stop (Overlays) und `data-lenis-prevent` greifen weiter für beide Geräte.
	 */
	const root = document.documentElement;
	const tracker = new ScrollInputTracker((input) => {
		root.dataset.scrollInput = input;
		if (import.meta.env.DEV) console.debug(`[scroll-input] ${input}`);
	});
	const decisions = new WeakMap<Event, WheelDecision>();
	const onWheel = (event: WheelEvent) => decisions.set(event, tracker.handle(event));
	window.addEventListener('wheel', onWheel, { capture: true, passive: true });

	const lenis: Lenis = new Lenis({
		...SMOOTH_SCROLL_OPTIONS,
		virtualScroll: ({ event }) => {
			if (!(event instanceof WheelEvent)) return true;
			const decision = decisions.get(event) ?? 'smooth';
			if (decision === 'swallow') {
				// Bei gestopptem Lenis (Overlay offen) nichts verschlucken, damit
				// Scroll-Bereiche mit data-lenis-prevent normal funktionieren.
				if (lenis.isStopped) return true;
				if (event.cancelable) event.preventDefault();
				return false;
			}
			lenis.options.smoothWheel = decision === 'smooth';
			return true;
		}
	});
	const tick = (time: number) => lenis.raf(time * 1000);

	lenis.on('scroll', () => ScrollTrigger.update());
	gsap.ticker.add(tick);
	gsap.ticker.lagSmoothing(0);
	instance = lenis;

	return () => {
		window.removeEventListener('wheel', onWheel, { capture: true });
		delete root.dataset.scrollInput;
		gsap.ticker.remove(tick);
		gsap.ticker.lagSmoothing(500, 33);
		lenis.destroy();
		instance = undefined;
	};
}

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
	const lenis = new Lenis(SMOOTH_SCROLL_OPTIONS);
	const tick = (time: number) => lenis.raf(time * 1000);

	lenis.on('scroll', () => ScrollTrigger.update());
	gsap.ticker.add(tick);
	gsap.ticker.lagSmoothing(0);
	instance = lenis;

	return () => {
		gsap.ticker.remove(tick);
		gsap.ticker.lagSmoothing(500, 33);
		lenis.destroy();
		instance = undefined;
	};
}

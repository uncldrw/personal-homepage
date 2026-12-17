import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Attachment } from 'svelte/attachments';

export { gsap, ScrollTrigger };

let registered = false;

function setup() {
	if (registered || typeof window === 'undefined') return;
	gsap.registerPlugin(ScrollTrigger);
	registered = true;
}

export type MotionTools = { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger };

export type AnimateOptions = {
	respectReducedMotion?: boolean;
	media?: string;
};

export function animate(
	setupAnimation: (element: HTMLElement, tools: MotionTools) => void | (() => void),
	{ respectReducedMotion = true, media }: AnimateOptions = {}
): Attachment<HTMLElement> {
	return (element) => {
		setup();
		const conditions = [media, respectReducedMotion && '(prefers-reduced-motion: no-preference)']
			.filter(Boolean)
			.join(' and ');
		const mm = gsap.matchMedia();
		mm.add(conditions || 'all', () => setupAnimation(element, { gsap, ScrollTrigger }), element);
		return () => mm.revert();
	};
}

export type RevealOptions = AnimateOptions & {
	targets?: string;
	x?: number;
	y?: number;
	scale?: number;
	duration?: number;
	delay?: number;
	stagger?: number;
	ease?: string;
	start?: string;
	once?: boolean;
};

export function reveal({
	targets,
	x = 0,
	y = 32,
	scale = 1,
	duration = 0.8,
	delay = 0,
	stagger = 0.08,
	ease = 'power2.out',
	start = 'top 85%',
	once = true,
	...options
}: RevealOptions = {}): Attachment<HTMLElement> {
	return animate((element) => {
		const items = targets ? element.querySelectorAll<HTMLElement>(targets) : element;
		gsap.from(items, {
			autoAlpha: 0,
			x,
			y,
			scale,
			duration,
			delay,
			ease,
			stagger: targets ? stagger : 0,
			scrollTrigger: { trigger: element, start, once }
		});
	}, options);
}

export type ParallaxOptions = AnimateOptions & { speed?: number; axis?: 'x' | 'y' };

export function parallax({
	speed = 0.2,
	axis = 'y',
	...options
}: ParallaxOptions = {}): Attachment<HTMLElement> {
	return animate((element) => {
		gsap.to(element, {
			[axis === 'y' ? 'yPercent' : 'xPercent']: -speed * 100,
			ease: 'none',
			scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true }
		});
	}, options);
}

export function timeline(
	build: (tl: gsap.core.Timeline, element: HTMLElement) => void,
	{ scroll, ...options }: AnimateOptions & { scroll?: ScrollTrigger.Vars | boolean } = {}
): Attachment<HTMLElement> {
	return animate((element) => {
		const scrollTrigger =
			scroll === true ? { trigger: element, start: 'top 80%' } : scroll || undefined;
		const tl = gsap.timeline({ scrollTrigger });
		build(tl, element);
	}, options);
}

/** Baut eine Timeline, die eine ScrollScene über ihre Strecke scrubbt. `q` sucht nur in der Stage. */
export type SceneTimeline = (
	tl: gsap.core.Timeline,
	ctx: { stage: HTMLElement; q: (selector: string) => HTMLElement[] }
) => void;

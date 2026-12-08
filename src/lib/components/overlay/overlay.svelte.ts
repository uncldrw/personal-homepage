import { browser } from '$app/env';
import { getLenis } from '#lib/motion/smooth-scroll.ts';

class OverlayManager {
	#named = $state<Record<string, boolean>>({});
	stack = $state<string[]>([]);

	get top(): string | undefined {
		return this.stack.at(-1);
	}

	isOpen(id: string): boolean {
		return Boolean(this.#named[id]);
	}

	open(id: string) {
		this.#named[id] = true;
	}

	close(id?: string) {
		const target = id ?? this.top;
		if (target) this.#named[target] = false;
	}

	toggle(id: string) {
		this.#named[id] = !this.#named[id];
	}

	closeAll() {
		for (const id of Object.keys(this.#named)) this.#named[id] = false;
	}

	register(key: string) {
		if (!this.stack.includes(key)) this.stack.push(key);
		this.#lockScroll();
	}

	unregister(key: string) {
		this.stack = this.stack.filter((k) => k !== key);
		this.#lockScroll();
	}

	#lockScroll() {
		if (!browser) return;
		const root = document.documentElement;
		if (this.stack.length > 0) {
			const gap = window.innerWidth - root.clientWidth;
			root.style.overflow = 'hidden';
			if (gap > 0) root.style.paddingRight = `${gap}px`;
			getLenis()?.stop();
		} else {
			root.style.overflow = '';
			root.style.paddingRight = '';
			getLenis()?.start();
		}
	}
}

export const overlay = new OverlayManager();

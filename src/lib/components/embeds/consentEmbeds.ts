import { mount, unmount } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import IFrame from './IFrame.svelte';

const passthrough = ['allow', 'allowfullscreen', 'referrerpolicy', 'sandbox', 'width', 'height'];

export function consentEmbeds(): Attachment<HTMLElement> {
	return (root) => {
		const mounted: ReturnType<typeof mount>[] = [];
		for (const placeholder of root.querySelectorAll<HTMLElement>('[data-consent-embed]')) {
			const { src, title = 'Eingebetteter Inhalt', service } = placeholder.dataset;
			if (!src) continue;
			const props: Record<string, unknown> = { src, title, service };
			for (const name of passthrough) {
				const value = placeholder.dataset[name];
				if (value !== undefined) props[name] = name === 'allowfullscreen' ? true : value;
			}
			placeholder.replaceChildren();
			mounted.push(mount(IFrame, { target: placeholder, props: props as never }));
		}
		return () => {
			for (const component of mounted) void unmount(component);
		};
	};
}

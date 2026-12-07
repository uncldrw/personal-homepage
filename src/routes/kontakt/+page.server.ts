import { fail } from '@sveltejs/kit';
import { z } from 'zod';
import { sendContactMessage } from '#lib/server/contact.ts';
import type { Actions } from './$types';

export const prerender = false;

const schema = z.object({
	// Der Name landet im Betreff, deshalb Zeilenumbrüche und Steuerzeichen entfernen.
	name: z
		.string()
		.transform((value) => value.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ').trim())
		.pipe(
			z
				.string()
				.min(1, 'Bitte gib deinen Namen an.')
				.max(100, 'Der Name darf höchstens 100 Zeichen lang sein.')
		),
	email: z
		.email('Bitte gib eine gültige E-Mail-Adresse an.')
		.max(254, 'Die E-Mail-Adresse ist zu lang.'),
	message: z
		.string()
		.trim()
		.min(10, 'Die Nachricht sollte mindestens 10 Zeichen lang sein.')
		.max(5000, 'Die Nachricht darf höchstens 5000 Zeichen lang sein.'),
	privacy: z.literal('on', 'Bitte bestätige, dass du die Datenschutzerklärung gelesen hast.')
});

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		// Honeypot: Bots füllen das versteckte Feld aus – so tun, als wäre alles gut.
		if (formData.get('website')) return { success: true };

		const text = (key: string) => {
			const value = formData.get(key);
			return typeof value === 'string' ? value : '';
		};
		const values = { name: text('name'), email: text('email'), message: text('message') };

		const result = schema.safeParse({ ...values, privacy: formData.get('privacy') ?? undefined });

		if (!result.success) {
			return fail(400, { errors: z.flattenError(result.error).fieldErrors, values });
		}

		const { name, email, message } = result.data;
		try {
			await sendContactMessage({ name, email, message });
		} catch (error) {
			console.error('Kontaktanfrage konnte nicht gesendet werden:', error);
			return fail(500, { sendError: true, values });
		}

		return { success: true };
	}
};

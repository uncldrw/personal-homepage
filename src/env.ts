import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		schema: z.string().min(1).optional(),
		description: 'API-Key von Resend für den Versand des Kontaktformulars.'
	},
	CONTACT_FROM_EMAIL: {
		schema: z.string().min(1).optional(),
		description:
			'Absender, z. B. "Kontaktformular <kontakt@deine-domain.de>". Domain muss bei Resend verifiziert sein.'
	},
	CONTACT_TO_EMAIL: {
		schema: z.string().min(1).optional(),
		description: 'Empfänger der Kontaktanfragen.'
	}
});

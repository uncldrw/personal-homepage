import { Resend } from 'resend';
import { dev } from '$app/env';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from '$app/env/private';

export type ContactMessage = {
	name: string;
	email: string;
	message: string;
};

export async function sendContactMessage(message: ContactMessage): Promise<void> {
	if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
		// Keine Formulardaten loggen. Außerhalb der Entwicklung darf kein Erfolg gemeldet werden.
		if (!dev) throw new Error('Resend ist nicht konfiguriert.');
		console.warn('Resend ist nicht konfiguriert, Kontaktanfrage wird nicht versendet.');
		return;
	}

	const resend = new Resend(RESEND_API_KEY);
	const { error } = await resend.emails.send({
		from: CONTACT_FROM_EMAIL,
		to: CONTACT_TO_EMAIL,
		replyTo: message.email,
		subject: `Kontaktanfrage von ${message.name}`,
		text: `Name: ${message.name}\nE-Mail: ${message.email}\n\n${message.message}`
	});

	if (error) throw new Error(`Resend: ${error.name} – ${error.message}`);
}

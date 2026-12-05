export type ContactMessage = {
	name: string;
	email: string;
	message: string;
};

// eslint-disable-next-line @typescript-eslint/require-await -- wird mit echtem Mail-Versand ohnehin async
export async function sendContactMessage(message: ContactMessage): Promise<void> {
	// TODO: Mail-Provider anbinden (z. B. Resend, Postmark)
	console.log('Neue Kontaktanfrage:', message);
}

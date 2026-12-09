/*
 * Erkennt, ob gerade mit Mausrad oder Trackpad gescrollt wird, und entscheidet
 * pro `wheel`-Event, wie Lenis damit umgehen soll.
 *
 * Erkennung (pro Event):
 *   - `deltaMode` ≠ Pixel (Zeilen/Seiten)          → Mausrad (v. a. Firefox)
 *   - Chromium/Safari: Trackpads liefern exakt `wheelDelta === -3 * delta`,
 *     Mausräder liefern Raster-Ticks (Vielfache von 120), die dazu nicht passen
 *   - sonst Pixel-Modus ohne `wheelDelta`          → Trackpad
 *
 * Übergabe beim Gerätewechsel (Handoff):
 *   Wechselt das Gerät, gewinnt sofort das neue. Das alte Gerät feuert aber oft
 *   noch nach – das Trackpad sendet nach dem Loslassen bis zu ~2 s Momentum-
 *   Events, ein Freilauf-Mausrad dreht weiter. Diese Nachläufer würden mit dem
 *   neuen Gerät um die Scrollposition kämpfen, deshalb werden sie verschluckt,
 *   bis der alte Event-Strom verstummt (QUIET_MS Pause) oder deutlich anwächst
 *   (= neue, echte Geste statt abklingendem Momentum).
 */

export type ScrollInput = 'mouse' | 'trackpad';

/** `smooth` = Lenis glättet, `native` = Browser scrollt selbst, `swallow` = Event verwerfen. */
export type WheelDecision = 'smooth' | 'native' | 'swallow';

/** Pause, nach der ein alter Event-Strom als beendet gilt (Momentum kommt alle ~8–16 ms). */
const QUIET_MS = 150;
/** Wächst ein verschluckter Strom um diesen Faktor (und mind. FRESH_MIN_PX), ist es eine neue Geste. */
const FRESH_FACTOR = 2;
const FRESH_MIN_PX = 6;

type LegacyWheelEvent = WheelEvent & { wheelDeltaX?: number; wheelDeltaY?: number };

/** Klassifiziert ein einzelnes Event. `null` = keine Aussage möglich (Pinch-Zoom, Null-Delta). */
export function classifyWheel(event: WheelEvent): ScrollInput | null {
	// `deltaMode` MUSS vor `deltaX/Y` gelesen werden: Firefox meldet sonst
	// immer Pixel, und das Mausrad wäre nicht mehr unterscheidbar.
	const { deltaMode } = event;
	// Ctrl + Wheel = Pinch-Zoom auf dem Trackpad bzw. Browser-Zoom – kein Scrollen.
	if (event.ctrlKey) return null;

	const { deltaX, deltaY } = event;
	if (deltaX === 0 && deltaY === 0) return null;
	if (deltaMode !== 0) return 'mouse';

	const { wheelDeltaX, wheelDeltaY } = event as LegacyWheelEvent;
	if (typeof wheelDeltaX === 'number' && typeof wheelDeltaY === 'number') {
		// `wheelDelta` ist ganzzahlig, `delta` kann gebrochen sein → 1 px Toleranz.
		const precise =
			Math.abs(wheelDeltaY + 3 * deltaY) <= 1 && Math.abs(wheelDeltaX + 3 * deltaX) <= 1;
		return precise ? 'trackpad' : 'mouse';
	}

	return 'trackpad';
}

type Stream = { input: ScrollInput; lastTime: number; lastAbs: number };

export class ScrollInputTracker {
	/** Aktuell aktives Gerät, `null` bis zum ersten Scroll. */
	input: ScrollInput | null = null;

	#active: Stream | null = null;
	/** Nachlaufender Strom des zuletzt abgelösten Geräts. */
	#stale: Stream | null = null;
	#onChange?: (input: ScrollInput) => void;

	constructor(onChange?: (input: ScrollInput) => void) {
		this.#onChange = onChange;
	}

	handle(event: WheelEvent, now = event.timeStamp): WheelDecision {
		const detected = classifyWheel(event);
		if (!detected) return this.#decide(this.input);

		const abs = Math.max(Math.abs(event.deltaX), Math.abs(event.deltaY));

		if (this.#stale && now - this.#stale.lastTime > QUIET_MS) this.#stale = null;

		if (this.#stale?.input === detected) {
			const { lastAbs } = this.#stale;
			const freshGesture = abs > lastAbs * FRESH_FACTOR && abs - lastAbs >= FRESH_MIN_PX;
			if (!freshGesture) {
				this.#stale.lastTime = now;
				this.#stale.lastAbs = abs;
				return 'swallow';
			}
			// Echte neue Geste des alten Geräts → normaler Wechsel zurück.
			this.#stale = null;
		}

		if (detected !== this.input) {
			this.#stale = this.#active;
			this.input = detected;
			this.#onChange?.(detected);
		}

		this.#active = { input: detected, lastTime: now, lastAbs: abs };
		return this.#decide(detected);
	}

	#decide(input: ScrollInput | null): WheelDecision {
		// Vor dem ersten erkannten Event: Lenis-Standard (glätten).
		return input === 'trackpad' ? 'native' : 'smooth';
	}
}

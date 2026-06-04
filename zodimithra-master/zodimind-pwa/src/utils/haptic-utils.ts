import { sendMessageToNative } from "./web-view-utils";


/**
 *
 *
 * Triggers a simple selection haptic feedback.
 *
 * @example
 * triggerSelectionHaptic();
 */
function triggerSelectionHaptic(): void {
  sendMessageToNative("haptic", { hapticType: "selection" });
}

/**
 * Triggers a notification haptic feedback.
 *
 * @param {string} style - The type of notification feedback to trigger.
 *
 * Possible values for `style`:
 * - "success": Indicates a successful action.
 * - "error": Indicates an error has occurred.
 * - "warning": Indicates a warning or cautionary situation.
 *
 * @example
 * triggerNotificationHaptic("success");
 * triggerNotificationHaptic("error");
 * triggerNotificationHaptic("warning");
 */
function triggerNotificationHaptic(
  style: "success" | "error" | "warning"
): void {
  sendMessageToNative("haptic", { hapticType: "notification", style: style });
}

/**
 * Triggers an impact haptic feedback.
 *
 * @param {string} style - The type of impact feedback to trigger.
 *
 * Possible values for `style`:
 * - "light": Light impact, suitable for gentle feedback.
 * - "medium": Medium impact, a stronger feedback than light.
 * - "heavy": Heavy impact, providing the strongest feedback.
 * - "rigid": A rigid impact, similar to heavy but sharper.
 * - "soft": A soft impact, lighter and more cushioned than light.
 *
 * @example
 * triggerImpactHaptic("light");
 * triggerImpactHaptic("medium");
 * triggerImpactHaptic("heavy");
 * triggerImpactHaptic("rigid");
 * triggerImpactHaptic("soft");
 */
function triggerImpactHaptic(
  style: "light" | "medium" | "heavy" | "rigid" | "soft"
): void {
  sendMessageToNative("haptic", { hapticType: "impact", style: style });
}

export {
  triggerNotificationHaptic,
  triggerSelectionHaptic,
  triggerImpactHaptic,
};

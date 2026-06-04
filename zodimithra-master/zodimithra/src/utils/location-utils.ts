/**
 * Fetches the user's current location using the browser Geolocation API,
 * reverse-geocodes the coordinates via OpenStreetMap Nominatim (no API key),
 * and silently updates `current_location` on the backend.
 *
 * Uses the apiClient axios instance so the auth-token interceptor is applied.
 * Safe to call fire-and-forget. Errors are logged but never thrown.
 *
 * @param token - Bearer token passed explicitly so this util stays outside React
 * @returns The resolved location string, or null if unavailable
 */
export async function updateBrowserUserLocation(token: string): Promise<string | null> {
  try {
    if (!navigator.geolocation) {
      console.warn("[location] Geolocation not supported in this browser.");
      return null;
    }

    const position = await new Promise<GeolocationPosition>((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        timeout: 10_000,
        maximumAge: 60_000,
        enableHighAccuracy: false,
      })
    );

    const { latitude, longitude } = position.coords;
    console.log("[location] Got coords:", latitude, longitude);

    // Reverse-geocode using Nominatim (OpenStreetMap) — no API key required
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
      { headers: { "Accept-Language": "en", "User-Agent": "ZodiMithra/1.0" } }
    );

    if (!geoRes.ok) {
      console.warn("[location] Nominatim request failed:", geoRes.status);
      return null;
    }

    const geoData = await geoRes.json();
    const addr = geoData.address ?? {};

    const city =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.district ||
      addr.county ||
      "";
    const region = addr.state || "";
    const country = addr.country || "";

    const locationString = [city, region, country].filter(Boolean).join(", ");

    if (!locationString) {
      console.warn("[location] Could not build a location string from geocode data:", addr);
      return null;
    }

    console.log("[location] Resolved location:", locationString);

    // Use apiClient so the auth-token interceptor is applied automatically
    const { default: apiClient } = await import("@/config/api");

    const formData = new FormData();
    formData.append("current_location", locationString);

    await apiClient.post("/profile/update", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("[location] ✅ Browser current_location updated to:", locationString);
    return locationString;
  } catch (err: any) {
    if (err?.code === 1) {
      // GeolocationPositionError.PERMISSION_DENIED — user declined, stay silent
      console.info("[location] Location permission denied by user.");
    } else {
      console.warn("[location] Could not update browser location:", err?.message ?? err);
    }
    return null;
  }
}

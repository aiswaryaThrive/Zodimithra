import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { store } from '@/store/index';

declare global {
    interface Window {
        Pusher: typeof Pusher;
        Echo: Echo<'reverb'>;
    }
}

window.Pusher = Pusher;

// VITE_BACKEND_URL is like "http://localhost:8000/api"
// The broadcasting auth route lives at /api/broadcasting/auth (under sanctum).
const apiUrl =
    import.meta.env.VITE_BACKEND_URL || `http://${window.location.hostname}:8000/api`;

function createEcho(): Echo<'reverb'> {
    const config = {
        broadcaster: 'reverb' as const,
        key: import.meta.env.VITE_REVERB_APP_KEY,
        wsHost: import.meta.env.VITE_REVERB_HOST ?? window.location.hostname,
        wsPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),
        wssPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),
        forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'http') === 'https',
        enabledTransports: ['ws', 'wss'],
        // Use a custom authorizer so the token is read fresh from the store
        // on every private-channel auth request, not frozen at instance creation.
        // The route is at /api/broadcasting/auth (sanctum-protected), not the
        // default /broadcasting/auth (web/session guard).
        authorizer: (channel: { name: string }) => ({
            authorize: (
                socketId: string,
                callback: (error: boolean, data: unknown) => void
            ) => {
                const token = store.getState().auth?.user?.token;
                fetch(`${apiUrl}/broadcasting/auth`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        Authorization: token ? `Bearer ${token}` : '',
                    },
                    body: JSON.stringify({
                        socket_id: socketId,
                        channel_name: channel.name,
                    }),
                })
                    .then((res) => res.json())
                    .then((data) => callback(false, data))
                    .catch((err) => callback(true, err));
            },
        }),
    };

    console.log('[Echo] Initializing with config:', {
        ...config,
        key: config.key ? '***' + config.key.slice(-4) : 'MISSING',
    });

    return new Echo(config as any);
}

let echoInstance: Echo<'reverb'> | null = null;

export function getEcho(): Echo<'reverb'> {
    if (!echoInstance) {
        echoInstance = createEcho();
    }
    return echoInstance;
}

/** Call this after login/logout to force a fresh connection with the new token. */
export function resetEcho(): void {
    if (echoInstance) {
        echoInstance.disconnect();
        echoInstance = null;
    }
}

export function disconnectEcho(): void {
    resetEcho();
}

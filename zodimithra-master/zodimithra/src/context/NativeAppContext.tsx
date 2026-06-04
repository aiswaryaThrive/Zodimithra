import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export const SHOW_PAYMENTS_ON_IOS = false; // Toggle this to true to show payments on iOS after review

interface DeviceInfo {
    isNativeApp: boolean;
    platform: 'ios' | 'android' | null;
    platformVersion: string | number | null;
    statusBarHeight: number;
    screenWidth: number | null;
    screenHeight: number | null;
    appVersion: string | null;
    deviceName: string | null;
    showPayments: boolean;
}

const defaultDeviceInfo: DeviceInfo = {
    isNativeApp: false,
    platform: null,
    platformVersion: null,
    statusBarHeight: 0,
    screenWidth: null,
    screenHeight: null,
    appVersion: null,
    deviceName: null,
    showPayments: true,
};

const NativeAppContext = createContext<DeviceInfo>(defaultDeviceInfo);

const RNWebView = (window as any).ReactNativeWebView;

function requestDeviceInfo() {
    RNWebView?.postMessage(JSON.stringify({ type: 'get_device_data' }));
}

const POLL_INTERVAL_MS = 1000;
const MAX_ATTEMPTS = 10;

export function NativeAppProvider({ children }: { children: ReactNode }) {
    const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(defaultDeviceInfo);
    const receivedRef = useRef(false);

    useEffect(() => {
        const handler = (event: MessageEvent) => {
            try {
                const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
                if (data?.type === 'DEVICE_INFO') {
                    receivedRef.current = true;
                    setDeviceInfo({
                        isNativeApp: true,
                        platform: data.payload?.platform ?? null,
                        platformVersion: data.payload?.platformVersion ?? null,
                        statusBarHeight: data.payload?.statusBarHeight ?? 0,
                        screenWidth: data.payload?.screenWidth ?? null,
                        screenHeight: data.payload?.screenHeight ?? null,
                        appVersion: data.payload?.appVersion ?? null,
                        deviceName: data.payload?.deviceName ?? null,
                        showPayments: true, // will be computed in context value
                    });
                }
            } catch {
                // ignore malformed messages
            }
        };

        window.addEventListener('message', handler);
        document.addEventListener('message', handler as EventListener);

        // Poll until device info is received or max attempts reached
        let attempts = 0;
        requestDeviceInfo();
        const interval = setInterval(() => {
            if (receivedRef.current || ++attempts >= MAX_ATTEMPTS) {
                clearInterval(interval);
                return;
            }
            requestDeviceInfo();
        }, POLL_INTERVAL_MS);

        return () => {
            clearInterval(interval);
            window.removeEventListener('message', handler);
            document.removeEventListener('message', handler as EventListener);
        };
    }, []);

    const showPayments = !(deviceInfo.platform === 'ios' && !SHOW_PAYMENTS_ON_IOS);

    return (
        <NativeAppContext.Provider value={{ ...deviceInfo, showPayments }}>
            {children}
        </NativeAppContext.Provider>
    );
}

export const useNativeApp = () => useContext(NativeAppContext);

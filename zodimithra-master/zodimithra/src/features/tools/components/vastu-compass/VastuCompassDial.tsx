import React, { useState, useEffect, useRef } from 'react';
import { getCardinalDirection } from './VastuCompassConfig';

declare global {
    interface Window {
        ReactNativeWebView?: {
            postMessage: (message: string) => void;
        };
    }
}

interface VastuCompassDialProps {
    degree: number;
    onDegreeChange: (degree: number) => void;
}

export default function VastuCompassDial({ degree, onDegreeChange }: VastuCompassDialProps) {
    const dialRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startAngle, setStartAngle] = useState(0);

    // Sensor stability refs
    const lastDegreeRef = useRef<number>(degree);
    const lastUpdateRef = useRef<number>(0);

    const getAngleFromEvent = (
        e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent
    ) => {
        if (!dialRef.current) return 0;

        const rect = dialRef.current.getBoundingClientRect();
        const center = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
        };

        const clientX =
            'touches' in e
                ? e.touches[0].clientX
                : (e as MouseEvent | React.MouseEvent).clientX;

        const clientY =
            'touches' in e
                ? e.touches[0].clientY
                : (e as MouseEvent | React.MouseEvent).clientY;

        const angle = Math.atan2(clientY - center.y, clientX - center.x) * (180 / Math.PI);

        return angle;
    };

    const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);

        const angle = getAngleFromEvent(e);

        // Calculate offset to avoid snapping
        setStartAngle(angle - degree);
    };

    useEffect(() => {
        const handlePointerMove = (e: MouseEvent | TouchEvent) => {
            if (!isDragging) return;

            e.preventDefault();

            let newAngle = getAngleFromEvent(e) - startAngle;

            // Normalize angle between 0 and 360
            newAngle = (newAngle % 360 + 360) % 360;

            onDegreeChange(Math.round(newAngle));
        };

        const handlePointerUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handlePointerMove, { passive: false });
            window.addEventListener('touchmove', handlePointerMove, { passive: false });
            window.addEventListener('mouseup', handlePointerUp);
            window.addEventListener('touchend', handlePointerUp);
        }

        return () => {
            window.removeEventListener('mousemove', handlePointerMove);
            window.removeEventListener('touchmove', handlePointerMove);
            window.removeEventListener('mouseup', handlePointerUp);
            window.removeEventListener('touchend', handlePointerUp);
        };
    }, [isDragging, startAngle, onDegreeChange]);

    // Use device orientation if available AND support React Native WebView bridging
    useEffect(() => {
        const handleRotationUpdate = (newDegree: number) => {
            const rounded = Math.round(newDegree);
            const now = Date.now();

            // Throttle updates to ~10fps and ignore tiny sensor noise
            const diff = Math.abs(rounded - lastDegreeRef.current);
            const isSignificant = diff >= 2;

            if (now - lastUpdateRef.current > 100 || isSignificant) {
                lastDegreeRef.current = rounded;
                lastUpdateRef.current = now;
                onDegreeChange(rounded);
            }
        };

        const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
            if (isDragging) return;

            const ev = e as any;

            if (ev.webkitCompassHeading !== undefined) {
                handleRotationUpdate(ev.webkitCompassHeading);
            } else if (e.alpha !== null) {
                // On most Android devices, alpha is 0 when pointing North
                // Compass heading = 360 - alpha
                handleRotationUpdate(360 - e.alpha);
            }
        };

        const handleMessage = (event: MessageEvent) => {
            try {
                const data =
                    typeof event.data === 'string' ? JSON.parse(event.data) : event.data;

                if (data && data.type === 'COMPASS_UPDATE' && data.angle !== undefined) {
                    if (!isDragging) {
                        handleRotationUpdate(data.angle);
                    }
                }
            } catch (err) {
                // Ignore parsing errors
            }
        };

        const win = window as any;
        const isApp = !!win.ReactNativeWebView;

        if (!isApp) {
            win.addEventListener('deviceorientationabsolute', handleDeviceOrientation as any);

            if (!('ondeviceorientationabsolute' in win)) {
                win.addEventListener('deviceorientation', handleDeviceOrientation as any);
            }
        }

        win.addEventListener('message', handleMessage);
        document.addEventListener('message', handleMessage as any);

        // Notify React Native to start compass sensor inside WebView
        if (isApp) {
            win.ReactNativeWebView.postMessage(JSON.stringify({ type: 'start_compass' }));
        }

        return () => {
            if (!isApp) {
                win.removeEventListener('deviceorientationabsolute', handleDeviceOrientation as any);
                win.removeEventListener('deviceorientation', handleDeviceOrientation as any);
            }

            win.removeEventListener('message', handleMessage);
            document.removeEventListener('message', handleMessage as any);

            // Notify React Native to stop compass sensor
            if (isApp) {
                win.ReactNativeWebView.postMessage(JSON.stringify({ type: 'stop_compass' }));
            }
        };
    }, [isDragging, onDegreeChange]);

    return (
        <div className="flex flex-col items-center justify-center my-8 select-none">
            {/* Compass Dial */}
            <div
                ref={dialRef}
                className="relative rounded-full cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden shrink-0"
                style={{
                    width: 230,
                    height: 230,
                    minWidth: 230,
                    minHeight: 230,
                    transform: `rotate(${-degree}deg)`,
                    transition: 'none',
                }}
                onMouseDown={handlePointerDown}
                onTouchStart={handlePointerDown}
            >
                {/* Background Circle */}
                <div className="absolute inset-0 rounded-full bg-[#FFFAF3]" />
                {/* Outer Borders from Figma */}
                <div className="absolute inset-0 rounded-full border border-[#EF9F27] pointer-events-none" />
                <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-[#FAC775] pointer-events-none" />

                {/* Colored Zones (Quadrants) - More subtle */}
                <div className="absolute inset-0 pointer-events-none opacity-5">
                    {/* NW Zone */}
                    <div className="absolute" style={{ left: '0', top: '0', width: '50%', height: '50%', background: '#639922' }} />
                    {/* NE Zone */}
                    <div className="absolute" style={{ right: '0', top: '0', width: '50%', height: '50%', background: '#E24B4A' }} />
                    {/* SE Zone */}
                    <div className="absolute" style={{ right: '0', bottom: '0', width: '50%', height: '50%', background: '#BA7517' }} />
                    {/* SW Zone */}
                    <div className="absolute" style={{ left: '0', bottom: '0', width: '50%', height: '50%', background: '#BA7517' }} />
                </div>

                {/* Outer tick marks */}
                {Array.from({ length: 72 }).map((_, i) => {
                    const isMajor = i % 9 === 0;
                    const isMedium = i % 3 === 0;

                    return (
                        <div
                            key={i}
                            className="absolute left-1/2 top-0 h-full -translate-x-1/2"
                            style={{
                                transform: `rotate(${i * 5}deg)`,
                            }}
                        >
                            <div
                                style={{
                                    width: isMajor ? 2 : 0.8,
                                    height: isMajor ? 16 : isMedium ? 10 : 6,
                                    background: isMajor ? '#3b1f0a' : '#ba7517',
                                    opacity: isMajor ? 1 : 0.5,
                                    borderRadius: 999,
                                    marginTop: 6,
                                }}
                            />
                        </div>
                    );
                })}

                {/* Inner circle */}
                <div
                    className="absolute rounded-full border border-[#EF9F27] pointer-events-none"
                    style={{ width: '75%', height: '75%' }}
                />

                {/* Direction labels - Perfectly distributed */}
                <div className="absolute inset-0 pointer-events-none">
                    {[
                        { label: 'N', angle: 0, cardinal: true },
                        { label: 'NE', angle: 45, cardinal: false },
                        { label: 'E', angle: 90, cardinal: true },
                        { label: 'SE', angle: 135, cardinal: false },
                        { label: 'S', angle: 180, cardinal: true },
                        { label: 'SW', angle: 225, cardinal: false },
                        { label: 'W', angle: 270, cardinal: true },
                        { label: 'NW', angle: 315, cardinal: false },
                    ].map((dir) => {
                        const radius = dir.cardinal ? 76 : 82; // Distance from center in pixels
                        const x = 115 + radius * Math.sin((dir.angle * Math.PI) / 180);
                        const y = 115 - radius * Math.cos((dir.angle * Math.PI) / 180);

                        return (
                            <span
                                key={dir.label}
                                className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${
                                    dir.cardinal ? 'font-heading font-semibold' : 'font-sans font-normal'
                                }`}
                                style={{
                                    left: x,
                                    top: y,
                                    fontSize: dir.cardinal ? (dir.label === 'N' ? '15px' : '13px') : '8px',
                                    color: dir.label === 'N' ? '#C0392B' : dir.cardinal ? '#3B1F0A' : '#854F0B',
                                }}
                            >
                                {dir.label}
                            </span>
                        );
                    })}
                </div>

                {/* Compass star / rose */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: 120,
                        height: 120,
                    }}
                >
                    {/* Diagonal needles (Dark Brown) - Sharper with white border */}
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '60px solid #3B1F0A', transform: 'translate(-50%, -100%) rotate(-45deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '60px solid #3B1F0A', transform: 'translate(-50%, -100%) rotate(135deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '60px solid #3B1F0A', transform: 'translate(-50%, -100%) rotate(45deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '60px solid #3B1F0A', transform: 'translate(-50%, -100%) rotate(-135deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />

                    {/* Cardinal needles (Orange/Red) */}
                    {/* East, South, West (Orange) */}
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '40px solid #EF9F27', transform: 'translate(-50%, -100%) rotate(90deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '40px solid #EF9F27', transform: 'translate(-50%, -100%) rotate(180deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '40px solid #EF9F27', transform: 'translate(-50%, -100%) rotate(270deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />

                    {/* North (Red) */}
                    <div className="absolute left-1/2 top-1/2" style={{ width: 0, height: 0, borderLeft: '7px solid transparent', borderRight: '7px solid transparent', borderBottom: '60px solid #C0392B', transform: 'translate(-50%, -100%) rotate(0deg)', transformOrigin: '50% 100%', filter: 'drop-shadow(0 0 0.5px #FFF8F0)' }} />

                    {/* Center Decoration */}
                    {/* Inner Diamond */}
                    <div className="absolute border-[0.5px] border-[#FAC775]" style={{ width: 24, height: 24, left: '50%', top: '50%', transform: 'translate(-50%, -50%) rotate(45deg)' }} />
                    {/* Inner Circle */}
                    <div className="absolute border-[0.5px] border-[#EF9F27] rounded-full" style={{ width: 14, height: 14, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }} />

                    {/* Center hub */}
                    <div className="absolute rounded-full" style={{ width: 22, height: 22, left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: '#3B1F0A' }} />

                    {/* Center small ring */}
                    <div className="absolute rounded-full z-20" style={{ width: 10, height: 10, left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: '#FAC775', border: '1px solid #3B1F0A' }} />
                </div>
            </div>

            {/* Indicator Needle Overlay (Fixed, doesn't rotate) */}
            <div className="absolute pointer-events-none" style={{ width: 230, height: 230 }}>
                {/* Dashed line to North */}
                <div
                    className="absolute left-1/2 top-1/2 w-px border-l-[1.5px] border-dashed border-[#C0392B]/60"
                    style={{ height: 90, transform: 'translate(-50%, -100%)' }}
                />
                {/* Red Arrow Head at Top */}
                <div
                    className="absolute left-1/2 top-0 -translate-x-1/2"
                    style={{
                        width: 0,
                        height: 0,
                        borderLeft: '7px solid transparent',
                        borderRight: '7px solid transparent',
                        borderBottom: '12px solid #C0392B',
                        marginTop: 2
                    }}
                />
            </div>

            {/* Degree Readout */}
            <div 
                className="mt-8 flex items-center justify-center gap-3 relative shrink-0"
                style={{
                    width: '128.44px',
                    height: '53.2px',
                    background: '#FFFAF3',
                    border: '1px solid #EF9F27',
                    borderRadius: '30px',
                    boxSizing: 'border-box'
                }}
            >
                <div className="flex items-center gap-2">
                    <span 
                        className="font-sans"
                        style={{
                            fontWeight: 500,
                            fontSize: '26.6px',
                            lineHeight: '40px',
                            color: '#2C1A08'
                        }}
                    >
                        {degree}°
                    </span>
                    <span 
                        className="font-heading"
                        style={{
                            fontWeight: 600,
                            fontSize: '13px',
                            lineHeight: '16px',
                            color: '#854F0B',
                            letterSpacing: '1px',
                            marginTop: '4px' // Slight adjustment to match the visual offset
                        }}
                    >
                        {getCardinalDirection(degree)}
                    </span>
                </div>
            </div>
        </div>
    );
}
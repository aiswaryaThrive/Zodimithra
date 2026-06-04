import { useState, useEffect, useRef } from 'react';
import { ZoomMtg } from '@zoom/meetingsdk';
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader2, ChevronLeft } from 'lucide-react';
import { useGetZoomSignatureMutation } from '@/store/live-sessions/api/live-sessions-api';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import type { LiveSession } from '@/types/live-sessions/live-sessions-types';
import { useNativeApp } from '@/context/NativeAppContext';

export default function LiveSessionRoomPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const location = useLocation();
    const navigate = useNavigate();
    const session: LiveSession | null = location.state?.session ?? null;
    const { statusBarHeight } = useNativeApp();

    const [loading, setLoading] = useState(true);
    const [zoomError, setZoomError] = useState<string | null>(null);
    const [getSignature] = useGetZoomSignatureMutation();
    const meetingContainerRef = useRef<HTMLDivElement | null>(null);

    // @ts-ignore
    const user = useSelector((state: RootState) => state.auth?.user);
    const userName = user?.name || 'Guest';

    const roomName = session?.room_name ?? null;
    const password = session?.password ?? null;

    useEffect(() => {
        // Guard: no state passed at all
        if (!session) {
            setZoomError('Session not found. Please go back and tap a live session.');
            setLoading(false);
            return;
        }

        // Guard: session exists but has no Zoom meeting linked
        if (!roomName) {
            setZoomError('No Zoom meeting is linked to this session yet.');
            setLoading(false);
            return;
        }

        const joinZoom = async () => {
            try {
                // meetingNumber must be a numeric value (Zoom meeting ID)
                const sigRes = await getSignature({
                    meetingNumber: roomName,
                    role: 0,
                }).unwrap();

                const { signature, sdkKey } = sigRes;

                ZoomMtg.preLoadWasm();
                ZoomMtg.prepareWebSDK();

                ZoomMtg.init({
                    leaveUrl: window.location.origin + '/well-being/live',
                    patchJsMedia: true,
                    enableWaitingRoomPreview: false,
                    disablePreview: false,
                    disableInvite: true,
                    success: () => {
                        ZoomMtg.join({
                            sdkKey,
                            signature,
                            meetingNumber: roomName,
                            userName,
                            userEmail: 'user@zodimithra.com',
                            passWord: password || '',
                            success: () => setLoading(false),
                            error: (err: unknown) => {
                                console.error('Zoom join error:', err);
                                setZoomError('Failed to join Zoom meeting.');
                                setLoading(false);
                            },
                        });
                    },
                    error: (err: unknown) => {
                        console.error('Zoom init error:', err);
                        setZoomError('Failed to initialize Zoom.');
                        setLoading(false);
                    },
                });
            } catch (err: unknown) {
                console.error('Signature fetch error:', err);
                const msg =
                    (err as { data?: { message?: string } })?.data?.message ||
                    'Could not fetch meeting signature.';
                setZoomError(msg);
                setLoading(false);
            }
        };

        joinZoom();

        return () => {
            try {
                ZoomMtg.leaveMeeting({});
            } catch {
                // ignore cleanup errors
            }
        };
    }, []);

    return (
        <div className="relative bg-zinc-900 h-screen w-screen" style={{ paddingTop: statusBarHeight }}>
            {/* Back button */}
            <div className="fixed top-0 z-50 p-3 flex items-center w-full bg-black/40 backdrop-blur-sm">
                <button
                    onClick={() => navigate('/well-being/live')}
                    className="flex items-center gap-1 text-white"
                >
                    <ChevronLeft size={22} />
                    <span className="text-sm font-medium">{session?.title ?? 'Live Session'}</span>
                </button>
            </div>

            <div className="w-full h-full pt-14">
                {loading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-40">
                        <Loader2 className="text-white animate-spin mb-3" size={36} />
                        <p className="text-white text-sm">Joining session...</p>
                    </div>
                )}
                {zoomError && (
                    <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                        <p className="text-red-400 text-center text-sm">{zoomError}</p>
                        <button
                            onClick={() => navigate('/well-being/live')}
                            className="text-white bg-[#9B6B4B] px-6 py-2 rounded-full text-sm"
                        >
                            Go Back
                        </button>
                    </div>
                )}
                <div id="zoom-meeting-container" ref={meetingContainerRef} className="w-full h-full" />
            </div>
        </div>
    );
}

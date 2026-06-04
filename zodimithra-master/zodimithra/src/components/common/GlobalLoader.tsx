import React from 'react';
import LoaderImage from '@/assets/shared/logoloader.png';

interface GlobalLoaderProps {
    fullScreen?: boolean;
    size?: number;
}

export const GlobalLoader: React.FC<GlobalLoaderProps> = ({ fullScreen = true, size }) => {
    const inlineSize = size || 48; // default 12 (48px)
    const fsSize = size || 128;   // default 32 (128px)

    if (!fullScreen) {
        return (
            <div className="flex items-center justify-center p-2">
                <img
                    src={LoaderImage}
                    alt="Loading..."
                    className="animate-spin"
                    style={{
                        animationDuration: '3s',
                        width: `${inlineSize}px`,
                        height: `${inlineSize}px`
                    }}
                />
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-b from-[#FFF5EA] via-[#FFF5EA] to-[#E3EFFF]">
            <img
                src={LoaderImage}
                alt="Loading..."
                className="animate-spin"
                style={{
                    animationDuration: '3s',
                    width: `${fsSize}px`,
                    height: `${fsSize}px`
                }}
            />
        </div>
    );
};

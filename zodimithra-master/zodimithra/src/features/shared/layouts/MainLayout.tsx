import { Outlet } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function MainLayout() {
    return (

        <div className="w-full min-h-screen overflow-x-hidden relative flex flex-col"
            style={{
                background: 'linear-gradient(180deg, #ffeede 0%, #fff8e2 50%, #deebff 100%)',
            }}>

            {/* Scrollable Main Content Area */}
            <main className="flex-1 flex flex-col pb-16 pt-4">
                <Outlet />
            </main>

            {/* Fixed Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none flex justify-center">
                <div className="w-full pointer-events-auto">
                    <BottomNav />
                </div>
            </div>

        </div>
    );
}

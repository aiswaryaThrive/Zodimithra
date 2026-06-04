import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Wallet, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

interface BookingConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    serviceName: string;
    healerName?: string;
    date?: string;
    startTime?: string;
    price: number;
    walletBalance: number;
    isLoading?: boolean;
}

export default function BookingConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    serviceName,
    healerName,
    date,
    startTime,
    price,
    walletBalance,
    isLoading = false
}: BookingConfirmationModalProps) {
    const { showPayments } = useNativeApp();
    if (!isOpen) return null;

    const hasEnoughBalance = showPayments ? (walletBalance >= price) : true;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-md"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-md bg-[#F8F4EC] rounded-[28px] overflow-hidden shadow-2xl border border-white/20"
                >
                    {/* Header Decoration */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#683F27] via-[#A08875] to-[#683F27]" />

                    <div className="p-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-[#683F27]/10 flex items-center justify-center">
                                <AlertCircle className="text-[#683F27]" size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-extrabold text-[#3C2A1E]">Confirm Booking</h3>
                                <p className="text-sm font-medium text-[#8C7A6B]">Please review your session details</p>
                            </div>
                        </div>

                        {/* Details Card */}
                        <div className="bg-white/50 border border-white rounded-2xl p-5 mb-6 space-y-4">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="text-[#683F27] mt-0.5" size={18} />
                                <div>
                                    <p className="text-xs font-bold text-[#8C7A6B] uppercase tracking-wider">Service</p>
                                    <p className="text-[15px] font-bold text-[#3C2A1E]">{serviceName}</p>
                                    {healerName && <p className="text-xs font-semibold text-[#A08875]">with {healerName}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-start gap-3">
                                    <Calendar className="text-[#A08875] mt-0.5" size={18} />
                                    <div>
                                        <p className="text-xs font-bold text-[#8C7A6B] uppercase tracking-wider">Date</p>
                                        <p className="text-[14px] font-bold text-[#3C2A1E]">{date || 'Not Selected'}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Clock className="text-[#A08875] mt-0.5" size={18} />
                                    <div>
                                        <p className="text-xs font-bold text-[#8C7A6B] uppercase tracking-wider">Time</p>
                                        <p className="text-[14px] font-bold text-[#3C2A1E]">{startTime || 'Not Selected'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Wallet / Price Summary */}
                        {showPayments && (
                            <div className="bg-[#683F27]/5 rounded-[20px] p-5 mb-8">
                                <div className="flex justify-between items-center mb-3">
                                    <div className="flex items-center gap-2">
                                        <Wallet size={16} className="text-[#A08875]" />
                                        <span className="text-sm font-bold text-[#8C7A6B]">Booking Amount</span>
                                    </div>
                                    <span className="text-lg font-black text-[#683F27]">₹{price.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="h-px bg-[#683F27]/10 mb-3" />
                                <div className="flex justify-between items-center">
                                    <span className="text-[13px] font-bold text-[#8C7A6B]">Current Balance</span>
                                    <span className={`text-sm font-extrabold ${hasEnoughBalance ? 'text-[#3C2A1E]' : 'text-red-500'}`}>
                                        ₹{walletBalance.toLocaleString('en-IN')}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3">
                            <div className="flex-1 flex items-center justify-center py-4 rounded-2xl font-bold text-[#8C7A6B] border-2 border-[#E9E4DC] hover:bg-white transition-all active:scale-95">
                                <button
                                    onClick={onClose}
                                    disabled={isLoading}

                                >
                                    Cancel
                                </button>
                            </div>

                            <button
                                onClick={onConfirm}
                                disabled={isLoading || !hasEnoughBalance}
                                className={`flex-1 py-4 rounded-2xl font-bold text-white transition-all active:scale-95 shadow-lg ${isLoading || !hasEnoughBalance
                                    ? 'bg-[#2A0B07]/50 cursor-not-allowed shadow-none'
                                    : 'bg-[#2A0B07] hover:shadow-[#2A0B07]/30'
                                    }`}
                            >
                                {isLoading ? 'Confirming...' : 'Confirm Book'}
                            </button>
                        </div>

                        {!hasEnoughBalance && (
                            <p className="text-center mt-4 text-xs font-bold text-red-500 bg-red-50 py-2 rounded-lg">
                                Insufficient balance. Please recharge your wallet.
                            </p>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}

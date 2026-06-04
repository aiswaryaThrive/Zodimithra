import { MessagesSquare } from 'lucide-react';

const chatMessages = [
    { id: 1, name: "Priya Sharma", message: "This is so peaceful, thank you 🙏" },
    { id: 2, name: "Rahul Verma", message: "Feeling blessed to be part of this session" },
    { id: 3, name: "Anita Desai", message: "Beautiful chanting! Very calming" },
    { id: 4, name: "Rahul Verma", message: "Feeling blessed to be part of this session" },
    { id: 5, name: "Priya Sharma", message: "This is so peaceful, thank you 🙏" }
];

export default function LiveChatFeed() {
    return (
        <div className="w-full max-w-[419px] flex flex-col items-start gap-4">
            <div className="w-full max-w-[407px] flex flex-row justify-between items-center py-[1px] gap-2.5 h-[23px]">
                <svg width="27" height="21" viewBox="0 0 27 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24.9378 16.6031C26.2269 15.3328 27.0003 13.7391 27.0003 12C27.0003 8.25 23.4144 5.15156 18.7409 4.59844C17.2644 1.89844 13.7956 0 9.75032 0C4.36438 0 0.00031571 3.35625 0.00031571 7.5C0.00031571 9.23438 0.773753 10.8281 2.06282 12.1031C1.34563 13.5422 0.314378 14.6578 0.295628 14.6766C0.000315696 14.9906 -0.0840593 15.45 0.0893782 15.8484C0.258128 16.2469 0.651878 16.5047 1.08313 16.5047C3.59094 16.5047 5.61594 15.5578 6.95188 14.6859C7.38313 14.7844 7.82844 14.8594 8.28313 14.9156C9.755 17.6063 13.2097 19.5 17.2503 19.5C18.2253 19.5 19.1628 19.3875 20.0534 19.1813C21.3894 20.0484 23.4097 21 25.9222 21C26.3534 21 26.7425 20.7422 26.9159 20.3438C27.0847 19.9453 27.005 19.4859 26.7097 19.1719C26.6909 19.1578 25.655 18.0422 24.9378 16.6031ZM6.52532 12.2766L5.72375 12.7969C5.06282 13.2234 4.38782 13.5609 3.70344 13.8C3.83 13.5797 3.95657 13.3453 4.07844 13.1063L4.805 11.6484L3.6425 10.5C3.00969 9.87188 2.25032 8.84531 2.25032 7.5C2.25032 4.65469 5.68625 2.25 9.75032 2.25C13.8144 2.25 17.2503 4.65469 17.2503 7.5C17.2503 10.3453 13.8144 12.75 9.75032 12.75C8.97688 12.75 8.20344 12.6609 7.45344 12.4875L6.52532 12.2766ZM23.3581 15L22.2003 16.1437L22.9269 17.6016C23.0488 17.8406 23.1753 18.075 23.3019 18.2953C22.6175 18.0562 21.9425 17.7187 21.2816 17.2922L20.48 16.7719L19.5472 16.9875C18.7972 17.1609 18.0238 17.25 17.2503 17.25C14.7191 17.25 12.4597 16.3078 11.0956 14.9203C15.8441 14.4141 19.5003 11.2922 19.5003 7.5C19.5003 7.34062 19.4816 7.18594 19.4675 7.03125C22.4863 7.71094 24.7503 9.69375 24.7503 12C24.7503 13.3453 23.9909 14.3719 23.3581 15Z" fill="#84644D" />
                </svg>
                <span className="font-['Poppins'] font-semibold text-[16px] leading-[20px] flex items-center text-black">
                    Follow to Comment
                </span>
            </div>

            <p className="font-['Poppins'] font-semibold text-[16px] leading-[22px] flex items-center text-[#2A0B07] mt-1">
                Live Chat
            </p>

            <div className="w-full max-w-[407px] flex flex-col items-start gap-1">
                {chatMessages.map((msg, index) => (
                    <div key={msg.id} className="w-full flex flex-col items-start gap-0.5">
                        <div className="w-full flex flex-col items-start gap-0.5 py-1">
                            <span className="font-sans font-normal text-[14px] leading-[22px] flex items-center text-[#2A0B07]">
                                {msg.name}
                            </span>
                            <span className="font-sans font-normal text-[12px] leading-[22px] flex items-center text-[#2A0B07]">
                                {msg.message}
                            </span>
                        </div>
                        {index < chatMessages.length - 1 && (
                            <div className="w-full border-b border-solid border-[0.5px] border-[#DCC6A0] my-1" />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

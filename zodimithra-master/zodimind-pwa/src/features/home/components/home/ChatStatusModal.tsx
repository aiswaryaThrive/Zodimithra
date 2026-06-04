export const StatusModal = ({ open, message, onClose, onGoToChat }: {
  open: boolean;
  message: string;
  onClose: () => void;
  onGoToChat: ((e: React.MouseEvent) => void) | null;
}) => {
  if (!open) return null;


  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };


  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose();
  };


  const handleGoToChat = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onGoToChat) {
      onGoToChat(e);
    }
  };



  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]" onClick={handleClose}>
      <div className="bg-[#FFFFFF33]  rounded-xl p-6 w-[300px] text-center shadow-xl" onClick={handleModalClick}>
        <p className="text-lg font-semibold mb-4">{message}</p>

        {onGoToChat && (
          <div
            onClick={handleGoToChat}
            className="bg-primary text-white w-full py-2 rounded-lg mb-2"
          >
            Go to Chat
          </div>
        )}

        <div
          onClick={handleClose}
          className="w-full py-2 rounded-lg border text-background border-gray-300"
        >
          Close
        </div>
      </div>
    </div>
  );
};
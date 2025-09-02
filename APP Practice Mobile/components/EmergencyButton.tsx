import React from 'react';

interface EmergencyButtonProps {
  onClick: () => void;
  isSending: boolean;
  disabled: boolean;
  statusText: string | null;
}

const EmergencyButton: React.FC<EmergencyButtonProps> = ({ onClick, isSending, disabled, statusText }) => {
  const buttonClasses = `
    relative w-56 h-56 sm:w-64 sm:h-64 rounded-full flex items-center justify-center text-white font-bold text-4xl 
    transition-all duration-300 ease-in-out shadow-2xl
    ${disabled ? 'bg-gray-600 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 active:bg-red-800 transform active:scale-95'}
    ${!disabled && !isSending ? 'animate-pulse' : ''}
  `;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <button onClick={onClick} disabled={isSending || disabled} className={buttonClasses}>
        <span className="absolute inset-0 bg-black opacity-10 rounded-full"></span>
        <span className="absolute inset-2 border-4 border-white/30 rounded-full"></span>
        {isSending ? (
          <div className="flex flex-col items-center text-center px-4">
            <svg className="animate-spin h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-lg mt-2 font-semibold">{statusText || 'Processing...'}</span>
          </div>
        ) : 'SOS'}
      </button>
      {disabled && !isSending && (
          <p className="mt-4 text-center text-yellow-400 text-sm max-w-xs">
            Add a contact and a message before sending an alert.
          </p>
      )}
    </div>
  );
};

export default EmergencyButton;
import React, { useState } from 'react';

interface MessageEditorProps {
  initialMessage: string;
  onSave: (message: string) => void;
}

const MessageEditor: React.FC<MessageEditorProps> = ({ initialMessage, onSave }) => {
  const [message, setMessage] = useState(initialMessage);

  const handleSave = () => {
    onSave(message);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-md">
      <h2 className="text-xl font-semibold text-white mb-3">Your Emergency Message</h2>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full h-32 p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
        placeholder="e.g., This is an emergency. Please help. My last known location is..."
      />
      <button
        onClick={handleSave}
        className="mt-3 w-full bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-700 transition-colors duration-300"
      >
        Save Message
      </button>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Note: Your current location will be automatically added to this message.
      </p>
    </div>
  );
};

export default MessageEditor;
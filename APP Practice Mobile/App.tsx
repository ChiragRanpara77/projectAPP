
import React, { useState } from 'react';
import type { Contact } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import EmergencyButton from './components/EmergencyButton';
import MessageEditor from './components/MessageEditor';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

const DEFAULT_MESSAGE = "This is an emergency alert. I am in need of immediate assistance. Please contact me or emergency services right away.";

interface Notification {
  type: 'success' | 'error';
  message: string;
}

const App: React.FC = () => {
  const [contacts, setContacts] = useLocalStorage<Contact[]>('emergency-contacts', []);
  const [message, setMessage] = useLocalStorage<string>('emergency-message', DEFAULT_MESSAGE);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notification | null>(null);

  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact = { ...contact, id: Date.now().toString() };
    setContacts([...contacts, newContact]);
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const showNotification = (type: 'success' | 'error', message: string, duration: number = 5000) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, duration);
  }

  const handleSendAlert = () => {
    if (isProcessing || contacts.length === 0 || !message.trim()) return;

    setIsProcessing(true);
    setNotification(null);
    setStatusText('Getting location...');

    if (!navigator.geolocation) {
      setIsProcessing(false);
      setStatusText(null);
      showNotification('error', 'Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setStatusText('Opening WhatsApp...');
        const { latitude, longitude } = position.coords;
        const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const finalMessage = `${message}\n\nMy current location: ${mapLink}`;
        const encodedMessage = encodeURIComponent(finalMessage);

        contacts.forEach(contact => {
          const cleanPhone = contact.phone.replace(/\D/g, '');
          if (cleanPhone) {
            const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
          }
        });
        
        setIsProcessing(false);
        setStatusText(null);
        showNotification('success', `Opening WhatsApp for ${contacts.length} contact(s). Please allow popups if blocked.`, 6000);
      },
      (error) => {
        let errorMessage = 'Could not get your location.';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable it in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'The request to get user location timed out.';
            break;
        }
        setIsProcessing(false);
        setStatusText(null);
        showNotification('error', errorMessage);
      }
    );
  };

  const isReadyToSend = contacts.length > 0 && message.trim().length > 0;

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="p-4 max-w-2xl mx-auto space-y-8 pb-16">
        <EmergencyButton 
          onClick={handleSendAlert} 
          isSending={isProcessing} 
          disabled={!isReadyToSend}
          statusText={statusText}
        />
        
        {notification && (
          <div className={`fixed top-20 left-1/2 -translate-x-1/2 ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'} text-white text-center p-3 rounded-lg shadow-lg z-20`}>
            <p>{notification.message}</p>
          </div>
        )}

        <div className="space-y-6">
          <MessageEditor initialMessage={message} onSave={setMessage} />
          <ContactForm onAddContact={addContact} />
          <ContactList contacts={contacts} onDeleteContact={deleteContact} />
        </div>
      </main>
    </div>
  );
};

export default App;
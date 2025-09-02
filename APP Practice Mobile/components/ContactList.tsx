
import React from 'react';
import type { Contact } from '../types';

interface ContactListProps {
  contacts: Contact[];
  onDeleteContact: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, onDeleteContact }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 shadow-md">
      <h2 className="text-xl font-semibold text-white mb-3">Contact List</h2>
      {contacts.length === 0 ? (
        <p className="text-gray-400">No contacts added yet.</p>
      ) : (
        <ul className="space-y-3">
          {contacts.map((contact) => (
            <li
              key={contact.id}
              className="flex items-center justify-between bg-gray-700 p-3 rounded-md"
            >
              <div>
                <p className="font-medium text-white">{contact.name}</p>
                <p className="text-sm text-gray-300">{contact.phone}</p>
              </div>
              <button
                onClick={() => onDeleteContact(contact.id)}
                className="p-2 text-gray-400 hover:text-white hover:bg-red-600 rounded-full transition-colors duration-200"
                aria-label={`Delete ${contact.name}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ContactList;

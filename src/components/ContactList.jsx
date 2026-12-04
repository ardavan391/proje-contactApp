import ContactItem from "./ContactItem";

import { useContext } from "react";
import ContactContext from "../context/ContactContext";

function ContactList({ editHandler }) {
  const { contacts, search, selectionMode, selectedIds, toggleSelection } =
    useContext(ContactContext);
  const filteredContacts = contacts.filter((contact) => {
    const value = search.toLowerCase().trim();

    const { contacts } = useContext(ContactContext);

    return (
      contact.name.toLowerCase().includes(value) ||
      contact.email.toLowerCase().includes(value) ||
      contact.job.toLowerCase().includes(value) ||
      contact.phone.includes(value)
    );
  });

  return (
    <div>
      {filteredContacts.length ? (
        filteredContacts.map((contact) => (
          <ContactItem
            key={contact.id}
            data={contact}
            editHandler={editHandler}
            selectionMode={selectionMode}
            selected={selectedIds.includes(contact.id)}
            toggleSelection={toggleSelection}
          />
        ))
      ) : (
        <p>
          {contacts.length
            ? "مخاطبی با این مشخصات پیدا نشد!"
            : "مخاطبی وجود ندارد!"}
        </p>
      )}
    </div>
  );
}

export default ContactList;

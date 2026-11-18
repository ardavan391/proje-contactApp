import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddContact from "./Pages/AddContact";
import ContactList from "./components/ContactList";

function App() {
  const [page, setPage] = useState("home");
  const [editContact, setEditContact] = useState(null);
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts");

    return savedContacts ? JSON.parse(savedContacts) : [];
  });
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const saveContact = (newContact) => {
    setContacts((prevContacts) => [...prevContacts, newContact]);
    setPage("home");
  };

  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id);

    setContacts(newContacts);
  };
  const editHandler = (contact) => {
    setEditContact(contact);
    setPage("edit");
  };

  const updateContact = (updatedContact) => {
    setContacts((prevContacts) =>
      prevContacts.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );

    setEditContact(null);
    setPage("home");
  };
  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const bulkDeleteHandler = () => {
    if (!selectionMode) {
      setSelectionMode(true);
      return;
    }

    if (selectedIds.length > 0) {
      setContacts((prev) =>
        prev.filter((contact) => !selectedIds.includes(contact.id)),
      );
    }

    setSelectedIds([]);
    setSelectionMode(false);
  };

  return (
    <>
      {page === "home" ? (
        <>
          <Header
            setPage={setPage}
            search={search}
            setSearch={setSearch}
            selectionMode={selectionMode}
            bulkDeleteHandler={bulkDeleteHandler}
          />
          <ContactList
            contacts={contacts}
            deleteHandler={deleteHandler}
            search={search}
            editHandler={editHandler}
            selectionMode={selectionMode}
            selectedIds={selectedIds}
            toggleSelection={toggleSelection}
          />
        </>
      ) : (
        <AddContact
          setPage={setPage}
          saveContact={saveContact}
          editContact={editContact}
          updateContact={updateContact}
        />
      )}
    </>
  );
}

export default App;

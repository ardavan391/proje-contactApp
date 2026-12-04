import { createContext, useState, useEffect } from "react";
import api from "../services/api";

const ContactContext = createContext();

export function ContactProvider({ children }) {
  // const [contacts, setContacts] = useState(() => {
  //   const savedContacts = localStorage.getItem("contacts");

  //   return savedContacts ? JSON.parse(savedContacts) : [];
  // });

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    const getContacts = async () => {
      try {
        const response = await api.get("/contacts");
        setContacts(response.data);
      } catch (error) {
        setError("دریافت مخاطبین با مشکل مواجه شد");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getContacts();
  }, []);

  const deleteContact = async (id) => {
    try {
      await api.delete(`/contacts/${id}`);

      setContacts((prevContacts) =>
        prevContacts.filter((contact) => contact.id !== id),
      );

      setSelectedIds((prev) => prev.filter((item) => item !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const updateContact = async (updatedContact) => {
    try {
      const response = await api.patch(
        `/contacts/${updatedContact.id}`,
        updatedContact,
      );

      setContacts((prevContacts) =>
        prevContacts.map((contact) =>
          contact.id === updatedContact.id ? response.data : contact,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const addContact = async (newContact) => {
    try {
      const response = await api.post("/contacts", newContact);

      setContacts((prevContacts) => [...prevContacts, response.data]);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const bulkDeleteHandler = async () => {
    if (!selectionMode) {
      setSelectionMode(true);
      return;
    }

    if (selectedIds.length === 0) {
      setSelectionMode(false);
      return;
    }

    try {
      await Promise.all(selectedIds.map((id) => api.delete(`/contacts/${id}`)));

      setContacts((prev) =>
        prev.filter((contact) => !selectedIds.includes(contact.id)),
      );

      setSelectedIds([]);
      setSelectionMode(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        setContacts,
        deleteContact,
        addContact,
        updateContact,
        search,
        setSearch,
        selectionMode,
        setSelectionMode,
        selectedIds,
        toggleSelection,
        bulkDeleteHandler,
        loading,
        error,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export default ContactContext;

import { useState } from "react";
import Header from "./components/Header";
import AddContact from "./Pages/AddContact";
import ContactList from "./components/ContactList";

function App() {
  const [page, setPage] = useState("home");
  const [editContact, setEditContact] = useState(null);

  const editHandler = (contact) => {
    setEditContact(contact);
    setPage("edit");
  };

  return (
    <>
      {page === "home" ? (
        <>
          <Header setPage={setPage} />

          <ContactList editHandler={editHandler} />
        </>
      ) : (
        <AddContact
          setPage={setPage}
          editContact={editContact}
          setEditContact={setEditContact}
        />
      )}
    </>
  );
}

export default App;

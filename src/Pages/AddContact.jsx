import { useState, useEffect, useContext } from "react";
import ContactContext from "../context/ContactContext";

import { v4 } from "uuid";
import styles from "./AddContact.module.css";

function AddContact({ setPage, editContact, setEditContact }) {
  const [contact, setContact] = useState({
    id: "",
    name: "",
    email: "",
    job: "",
    phone: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    if (editContact) {
      setContact(editContact);
    }
  }, [editContact]);

  const changeHandler = (event) => {
    const { name, value } = event.target;

    setContact((prevContact) => ({
      ...prevContact,
      [name]: value,
    }));
  };

  const { addContact, updateContact } = useContext(ContactContext);

  const submitContact = async () => {
    if (
      !contact.name.trim() ||
      !contact.email.trim() ||
      !contact.phone.trim()
    ) {
      setAlert("لطفا فیلدهای ضروری را پر کنید");
      setShowModal(false);
      return;
    }

    setAlert("");

    if (editContact) {
      await updateContact(contact);
    } else {
      const newContact = {
        ...contact,
        id: v4(),
      };

      await addContact(newContact);
    }
    setEditContact(null);
    setPage("home");
    setShowModal(false);
  };

  return (
    <>
      <button
        className={styles.back}
        onClick={() => {
          setPage("home");
          setEditContact(null);
        }}
      >
        👥
      </button>

      <div className={styles.inputs}>
        <div className={styles.input}>
          <h4>نام و نام خانوادگی:</h4>
          <input
            type="text"
            name="name"
            value={contact.name}
            onChange={changeHandler}
          />
        </div>

        <div className={styles.input}>
          <h4>ایمیل:</h4>
          <input
            type="email"
            name="email"
            value={contact.email}
            onChange={changeHandler}
          />
        </div>

        <div className={styles.input}>
          <h4>شغل:</h4>
          <input
            type="text"
            name="job"
            value={contact.job}
            onChange={changeHandler}
          />
        </div>

        <div className={styles.input}>
          <h4>تلفن همراه:</h4>
          <input
            type="number"
            name="phone"
            value={contact.phone}
            onChange={changeHandler}
          />
        </div>

        <button onClick={() => setShowModal(true)}>
          {editContact ? "ذخیره تغییرات" : "افزودن"}
        </button>

        {showModal && (
          <div className={styles.modal}>
            <div className={styles.modalContent}>
              <h4>
                {editContact
                  ? "آیا از ذخیره تغییرات مطمئن هستید؟"
                  : "آیا از افزودن مخاطب جدید مطمئن هستید؟"}
              </h4>

              <div className={styles.buttons}>
                <button onClick={submitContact}>تأیید</button>

                <button onClick={() => setShowModal(false)}>انصراف</button>
              </div>
            </div>
          </div>
        )}

        {alert && <p>{alert}</p>}
      </div>
    </>
  );
}

export default AddContact;

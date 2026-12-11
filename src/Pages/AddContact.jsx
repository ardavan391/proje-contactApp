import { useState, useEffect, useContext } from "react";
import ContactContext from "../context/ContactContext";
import FormInput from "./FormInput";

import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { v4 } from "uuid";
import styles from "./AddContact.module.css";

const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .required("وارد کردن نام الزامی است"),

  email: yup
    .string()
    .trim()
    .email("ایمیل معتبر نیست")
    .required("وارد کردن ایمیل الزامی است"),

  job: yup.string().trim(),

  phone: yup
    .string()
    .trim()
    .required("وارد کردن شماره تلفن الزامی است")
    .matches(/^09\d{9}$/, {
      message: "شماره تلفن معتبر نیست",
      excludeEmptyString: true,
    }),
});

function AddContact({ setPage, editContact, setEditContact }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      job: "",
      phone: "",
    },
  });

  const [showModal, setShowModal] = useState(false);

  const openModal = handleSubmit(() => {
    setShowModal(true);
  });

  useEffect(() => {
    if (editContact) {
      reset(editContact);
    } else {
      reset({
        name: "",
        email: "",
        job: "",
        phone: "",
      });
    }
  }, [editContact, reset]);

  const { addContact, updateContact } = useContext(ContactContext);

  const submitContact = async (data) => {
    try {
      if (editContact) {
        await updateContact({
          ...data,
          id: editContact.id,
        });
      } else {
        await addContact({
          ...data,
          id: v4(),
        });
      }

      setEditContact(null);
      setPage("home");
      setShowModal(false);
      reset();
    } catch (error) {
      console.error("خطا در ثبت مخاطب:", error);
    }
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
          <FormInput
            label="نام و نام خانوادگی:"
            name="name"
            type="text"
            register={register}
            error={errors.name}
          />
        </div>
        <div className={styles.input}>
          <FormInput
            label="ایمیل:"
            name="email"
            type="email"
            register={register}
            error={errors.email}
          />
        </div>
        <div className={styles.input}>
          <FormInput
            label="شغل:"
            name="job"
            type="text"
            register={register}
            error={errors.job}
          />
        </div>
        <div className={styles.input}>
          <FormInput
            label="تلفن همراه:"
            name="phone"
            type="tel"
            register={register}
            error={errors.phone}
          />
        </div>
        <button onClick={openModal}>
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
                <button
                  onClick={handleSubmit(submitContact, () =>
                    setShowModal(false),
                  )}
                >
                  تأیید
                </button>

                <button onClick={() => setShowModal(false)}>انصراف</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AddContact;

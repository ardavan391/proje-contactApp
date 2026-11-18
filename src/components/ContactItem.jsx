import styles from "./ContactItem.module.css";

function ContactItem({
  data,
  deleteHandler,
  editHandler,
  selectionMode,
  selected,
  toggleSelection,
}) {
  return (
    <div className={styles.card}>
      {selectionMode && (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => toggleSelection(data.id)}
        />
      )}
      <h4>{data.name}</h4>
      <h4>{data.email}</h4>
      <h4>{data.job}</h4>
      <h4>{data.phone}</h4>

      <button className={styles.delete} onClick={() => deleteHandler(data.id)}>
        حذف
      </button>

      <button className={styles.edit} onClick={() => editHandler(data)}>
        ویرایش
      </button>
    </div>
  );
}

export default ContactItem;

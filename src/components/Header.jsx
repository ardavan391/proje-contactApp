import styles from "./Header.module.css";

function Header({
  setPage,
  search,
  setSearch,
  selectionMode,
  bulkDeleteHandler,
}) {
  return (
    <div>
      <div className={styles.header}>
        <h3>جستجو در مخاطبین:</h3>
        <input
          type="text"
          placeholder="جستجوی مخاطب ..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button onClick={bulkDeleteHandler}>
          {selectionMode ? "🗑️" : "✅"}
        </button>
        <button onClick={() => setPage("add")}>+</button>
      </div>
    </div>
  );
}

export default Header;

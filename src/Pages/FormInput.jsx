import styles from "./FormInput.module.css";

function FormInput({ label, name, type, register, error }) {
  return (
    <div className={styles.input}>
      <label>{label}</label>

      <input type={type} {...register(name)} />

      {error && <p className={styles.error}>{error.message}</p>}
    </div>
  );
}

export default FormInput;

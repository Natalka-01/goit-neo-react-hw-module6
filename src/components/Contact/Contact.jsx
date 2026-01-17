import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsSlice";
import { IoMdPerson } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import styles from "./Contact.module.css";

const Contact = ({ data: { id, name, number } }) => {
  const dispatch = useDispatch();

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.item}>
          <IoMdPerson className={styles.icon} />
          <p className={styles.text}>{name}</p>
        </div>
        <div className={styles.item}>
          <FaPhoneAlt className={styles.icon} />
          <p className={styles.text}>{number}</p>
        </div>
      </div>
      <button 
        className={styles.deleteBtn} 
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;
"use client";
import { useState } from "react";
import styles from "./form.module.scss";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    comments: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FORM DATA:", form);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>CONTACTS US</div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Comments</label>
          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
          />
        </div>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />
          I agree with the privacy policy
        </label>

        <button type="submit" className={styles.button}>
          Submit
        </button>
      </form>
    </div>
  );
}

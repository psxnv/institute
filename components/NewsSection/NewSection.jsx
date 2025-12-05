"use client";

import Image from "next/image";
import styles from "./newsSection.module.scss";

const news = [
  {
    id: 1,
    img: "/news1.jpg",
    title: "Institute Launches International Research Program",
  },
  {
    id: 2,
    img: "/news2.jpg",
    title: "Students Presented Innovative Projects at the Annual Forum",
  },
  {
    id: 3,
    img: "/news3.jpg",
    title: "Memorandum Signed with the University of Warsaw",
  },
  {
    id: 4,
    img: "/news4.jpg",
    title: "Cultural Week Celebrates Diversity and Heritage",
  },
];

export default function NewsSection() {
  return (
    <section className={styles.wrapper}>
     
      <div className={styles.header}>
        <h2 className={styles.title}>NEWS</h2>

        <button className={styles.viewAll}>
          View All <span className={styles.circle}>○</span>
        </button>
      </div>

      <div className={styles.line} />

   
      <div className={styles.newsList}>
        {news.map((item) => (
          <div key={item.id} className={styles.newsItem}>
            <div className={styles.imageWrapper}>
              <Image src={item.img} fill alt="news" className={styles.image} />
            </div>
            <p className={styles.text}>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

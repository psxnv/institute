import styles from "./about.module.scss";

const sections = [
  {
    id: 1,
    title: "History",
    text: `Founded in the early 2000s, the Institute has grown from a small research center into a multidisciplinary organization that brings together experts from around the world.
    Its history is marked by innovation, collaboration, and a commitment to advancing education and science.`,
  },
  {
    id: 2,
    title: "Mission",
    text: `Our mission is to foster academic growth, support groundbreaking research, and create an inclusive environment for students, scholars, and professionals.`,
  },
  {
    id: 3,
    title: "Vision",
    text: `We aim to become a global leader in innovative education and multidisciplinary research while promoting ethical and sustainable development.`,
  },
  {
    id: 4,
    title: "Values",
    text: `Integrity, collaboration, curiosity, and a commitment to excellence shape our culture and guide our long-term objectives.`,
  },
];

const About = () => {
  return (
    <div className={styles.aboutWrapper}>
      <div className={styles.about}>
        {sections.map((item) => (
          <section key={item.id} className={styles.section}>
            <h2 className={styles.title}>{item.title}</h2>
            <p className={styles.descr}>{item.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
};

export default About;

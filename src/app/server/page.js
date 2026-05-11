import styles from "./page.module.css";

export default async function Page() {
  const API_KEY = "k6dnEwnFODhJZQEzew813eX723Nl0voBWnP5NykB";
  const data = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`,
  );
  const nasaPicture = await data.json();
  return (
    <div className={styles.main}>
      <h1 className={styles.h1}>{nasaPicture.title}</h1>
      <div className={styles.flex}>
        <img className={styles.img} src={nasaPicture.url} alt={nasaPicture.title} width={400} />
        <p className={styles.text}>{nasaPicture.explanation}</p>
      </div>
    </div>
  );
}

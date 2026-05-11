import styles from "./page.module.css"

export default function dogs() {
  return (
    <>
      <h1 className={styles.h1}>Dogs</h1>
      <div className={styles.imgContainer}>
        <img src="https://placedog.net/500/280"/>
        <img src="https://placedog.net/500/280"/>

      </div>
    </>
  );
}
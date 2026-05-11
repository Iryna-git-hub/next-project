import styles from './page.module.css'

export default function cats() {
  return (
    <>
      <h1 className={styles.h1}>Cats</h1>
      <div className={styles.imgContainer}>
        <img src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
        <img src="https://placecats.com/300/200"/>
      </div>
    </>
  );
}

import Link from "next/link";
import styles from "./Footer.module.css"

export function Footer() {
    return (
        <nav className={styles.navFooter}>
            <Link href="/">Home</Link>
            <Link href="/cats">Cats</Link>
            <Link href="/dogs">Dogs</Link>
        </nav>
    )
}
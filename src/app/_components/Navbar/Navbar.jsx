import Link from "next/link";
import styles from "./Navbar.module.css"

export function Navbar() {
    return (
        <nav className={styles.navbar}>
            <Link href="/">Home</Link>
            <Link href="/cats">Cats</Link>
            <Link href="/dogs">Dogs</Link>
        </nav>
    )
}
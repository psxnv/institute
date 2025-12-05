'use client'

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import styles from "./header.module.scss"

import logoImg from "../../public/logo.svg"
import globe from "../../public/globe.svg"
import menuIcon from "../../public/menu.svg"
import closeIcon from "../../public/closeIcon.png"

export default function Header() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    const links = [
        { href: "/", label: "Home" },
        { href: "/about", label: "News" },
        { href: "/services", label: "Team" },
        { href: "/contact", label: "Contacts" },
    ]

    return (
        <div className={styles.headerWrapper}>
            <header className={styles.header}>
                <div className={styles.logoWrapper}>
                    <Link href="/">
                        <Image src={logoImg} alt="logo" width={54} height={40} priority />
                    </Link>
                </div>

                <nav className={`${styles.navWrapper} ${menuOpen ? styles.open : ""}`}>
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className={
                                pathname === href
                                    ? styles.activeLink
                                    : styles.link
                            }
                            onClick={() => setMenuOpen(false)} 
                        >
                            {label}
                        </Link>
                    ))}
                    <div className={styles.translate}>
                        <Image src={globe} alt="globe" />
                        Rus
                    </div>
                </nav>

                <div className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
                    <Image src={menuOpen ? closeIcon : menuIcon} alt="menu" width={24} height={24} />
                </div>
            </header>
        </div>
    )
}

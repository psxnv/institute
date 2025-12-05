
import Link from 'next/link';
import styles from './navbar.module.scss';

const navItems = [
  { name: 'Innovation', href: '/' },
  { name: 'Education', href: '/education' },
  { name: 'Partnerships', href: '/partnerships' },
  { name: 'Events', href: '/events' },
  { name: 'Publications', href: '/publications' },
  { name: 'Community', href: '/community' },
  { name: 'Achievements', href: '/achievements' },
  { name: 'Students', href: '/students' },
  { name: 'Anno', href: '/anno' },
];

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.name} className={styles.navItem}>
              <Link href={item.href}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

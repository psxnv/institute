import styles from "./footer.module.scss";
import Image from "next/image";
import logoImg from "../../public/logo.svg"

export default function ContactInfo() {
    return (
        <div className={styles.wrapper}>
          
            {/* Left block */}
            <div className={styles.left}>
                <Image src={logoImg} alt="logo" width={54} height={40} priority />

                <div className={styles.name}>
                    Institute<br />of A. Avtorkhanov
                </div>
            </div>

            <div className={styles.right}>
                <div className={styles.item}>
                    <span className={styles.icon}>📍</span>
                    <span>adress</span>
                </div>

                <div className={styles.item}>
                    <span className={styles.icon}>📞</span>
                    <span>+9(8765)43214321</span>
                </div>

                <div className={styles.item}>
                    <span className={styles.icon}>✉️</span>
                    <span>avtorkhanovvv@gmail.com</span>
                </div>

                <div className={styles.item}>
                    <span className={styles.icon}>⏰</span>
                    <span>9:00 am - 6:00 pm</span>
                </div>
            </div>
        </div>
    );
}

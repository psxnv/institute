'use client'

import styles from "./banner.module.scss"

import Image from "next/image"

import bannerImg from "../../public/bannerImg.jpg"

const Banner = () => {
    return (
        <div className={styles.bannerWrapper}>
            <section className={styles.banner}>
                <Image
                    src={bannerImg}
                    alt="banner"
                    className={styles.bannerImg}
                    style={{ borderRadius: "16px"}}
                />

                <p className={styles.bannerTitle} >
                    Institute of A. Avtorkhanov
                </p>
            </section>
        </div>
    );
};

export default Banner;
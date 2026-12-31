"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Management } from "@/app/_lib/site-management";
import styles from "./footer.module.css";
//ICONS
import { faCircleInfo, faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faInstagram, faLinkedin, faYoutube } from "@fortawesome/free-brands-svg-icons";

type ManagementProps = {
  management: Management | null;
  schoolYear: string;
  councilName: string;
};

const socialMediaDetails = {
  IG: { title: "Instagram", icon: faInstagram },
  YT: { title: "YouTube", icon: faYoutube },
  LI: { title: "LinkedIn", icon: faLinkedin },
  OT: { title: "Other", icon: faGlobe },
} as const;

export default function Footer({ management, schoolYear, councilName }: ManagementProps) {
  const hasSocialMedia = (management?.socialMedia.length ?? 0) > 0;

  return (
    <footer className={styles.siteFooter}>
      <div className={`${styles.footerInner} ${hasSocialMedia ? "" : styles.withoutSocialMedia}`}>
        <div className={styles.footerCol}>
          <h4>Project Info</h4>
          {management?.schoolEmail && (
            <div className={styles.link}>
              <FontAwesomeIcon icon={faEnvelope} className={styles.fas} />
              <Link
                href={`mailto:${management.schoolEmail}`}
                className={styles.footerLink}
              >
                {management.schoolEmail}
              </Link>
            </div>
          )}
          {management?.siteContact && (
            <div className={styles.link}>
              <FontAwesomeIcon icon={faCircleInfo} className={styles.fas} />
              <p>{management.siteContact}</p>
            </div>
          )}
        </div>

        {hasSocialMedia && (
          <div className={styles.footerCol}>
            <h4>Follow Us</h4>
            {management?.socialMedia.map((socialMedia) => {
              const details = socialMediaDetails[socialMedia.socialType];
              const title = socialMedia.title ?? details.title;

              return (
                <Link
                  key={`${socialMedia.socialType}-${socialMedia.link}`}
                  href={socialMedia.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`${styles.footerLink} ${styles.socialFooterLink}`}
                  title={title}
                  aria-label={title}
                >
                  <FontAwesomeIcon icon={details.icon} aria-hidden />
                  {title}
                </Link>
              );
            })}
          </div>
        )}
        <div className={styles.footerCol}>
          <h4>More</h4>
          <Link href='/about/credits' className={styles.footerLink} prefetch={false}>
            Site Credits
          </Link>
          <Link
            href='https://github.com/RGSS-CS/williams-rgss-website-dev-frontend'
            target='_blank'
            rel='noopener noreferrer'
            className={styles.footerLink}
          >
            Github
          </Link>
        </div>
        <div className={styles.footerCol}>
          <h4>Legal</h4>
          <Link href='/legal/privacy' className={styles.footerLink}>
            Privacy Policy
          </Link>
          <Link href='/legal/tos' className={styles.footerLink}>
            Terms of Service
          </Link>
          <Link
            href='https://raw.githubusercontent.com/RGSS-CS/williams-rgss-website-dev-frontend/refs/heads/main/LICENSE'
            target='_blank'
            rel='noopener nofeferrer'
            className={styles.footerLink}
          >
            License
          </Link>
          <Link
            href='https://raw.githubusercontent.com/RGSS-CS/williams-rgss-website-dev-frontend/refs/heads/main/OSS-LICENSES.md'
            target='_blank'
            rel='noopener nofeferrer'
            className={styles.footerLink}
          >
            OSS-License
          </Link>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>
          {management?.schoolName} {councilName} {schoolYear ?? ""}
        </span>
        <span>
          &copy; {schoolYear ?? ""} {management?.schoolName} {councilName}. All rights
          reserved.
        </span>
      </div>
    </footer>
  );
}

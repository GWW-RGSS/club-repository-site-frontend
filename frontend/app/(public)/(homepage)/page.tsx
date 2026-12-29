// settings
import styles from "./home.module.css";
import dividerStyles from "@/app/(public)/_styles/utilities/section-divider.module.css";
import { getSchoolYear } from "@/app/_utils/schoolYear";
import { Metadata } from "next";
import { getSiteMetadata } from "@/app/_utils/metadata";
import { getPageManagementSettings } from "@/app/_lib/page-management";
import { getStucoSettings } from "@/app/_lib/stuco-settings";
// elements
import Link from "next/link";
import TickerBar from "./_components/tickerBar";
import { Suspense } from "react";
import PublicHeroLoading from "@/app/(public)/_components/publicHeroLoading";
import AnchorLink from "@/app/(public)/_components/anchorLink";
// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return getSiteMetadata('Homepage');
}

async function HomeHero() {
  const [pageManagement, schoolYear, stuco] = await Promise.all([
    getPageManagementSettings("HM"),
    getSchoolYear(),
    getStucoSettings(),
  ]);

  return (
    <div className='hero homeHero'>
      <TickerBar />
      {/* <div className={styles.heroBadgeImage}>
        {stuco?.stucoLogo && (
          <img
            src={stuco.stucoLogo}
            alt='Student Council Logo'
            width={260}
            height={230}
            loading='eager'
          />
        )}
      </div> */}

      <div className={styles.heroShape}></div>
      <div className='heroInner'>
        <div className='heroLeft'>
          <div className={styles.heroTag}>
            <p>
              {stuco?.councilName} {schoolYear}
            </p>
          </div>
          <div className='heroTitle'>
            <h1>{pageManagement?.title}</h1>
            <h2>{pageManagement?.subtitle}</h2>
          </div>
          <div className='heroSubtitle'>
            <p>{pageManagement?.tagline}</p>
          </div>

          <div className={styles.heroButtons}>
            <Link href='/clubs' className={styles.heroBtnPrimary}>
              <FontAwesomeIcon icon={faPaperPlane} />
              <span>Our Clubs</span>
            </Link>

            <AnchorLink href='/private/authentication/' className={styles.heroBtnSecondary}>
              <FontAwesomeIcon icon={faRightFromBracket} />
              <span>Login</span>
            </AnchorLink>
          </div>
        </div>
      </div>
    </div>
  );
}

async function STUCOImg() {
  const stuco = await getStucoSettings();
  if (!stuco?.groupPhoto) {
    return null;
  }

  return (
    <div className={styles.sectionWrap}>
            <figure className={styles.stucoFigure}>
                <img
                    className={styles.stucoPhoto}
                    src={stuco.groupPhoto}
                    alt='Student council group photo'
                    loading='eager'
                    decoding='async'
                />
                {stuco.photoCaption?.trim() && (
                    <figcaption className={styles.photoCaption}>
                        {stuco.photoCaption}
                    </figcaption>
                )}
            </figure>
            <div className={dividerStyles.sectionDivider} aria-hidden="true"></div>
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<PublicHeroLoading badge buttons tag ticker />}>
        <HomeHero />
      </Suspense>
      <Suspense fallback={null}>
        <STUCOImg />
      </Suspense>
    </main>
  );
}

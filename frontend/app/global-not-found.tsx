import Breadcrumbs from "@/app/_components/breadcrumbs";
import Image from "next/image";
import { Suspense, type CSSProperties } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { Montserrat, IBM_Plex_Sans, Quicksand } from "next/font/google";
import type { Metadata } from "next";
import styles from "@/app/not-found.module.css";
import Navbar from "./_components/navbar";
import NavbarSkeleton from "./_components/skeletons/navbarSkeleton";
import Footer from "./_components/footer";
import { getManagementSettings } from "./_lib/site-management";
import { getStucoSettings } from "./_lib/stuco-settings";
import darkenHex from "@/app/_utils/colorLightenDarken";
import "@/app/global.css";
import { getSchoolYear } from "./_utils/schoolYear";
import NotFoundActions from "./_components/notFoundActions";

// The standalone 404 page bypasses the root layout's icon setup.
config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  preload: false,
  weight: ["400", "600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  preload: false,
  weight: ["400", "500", "600", "700"],
});

const FALLBACK_COLORS = {
  primary: "#0b1c3a",
  secondary: "#9ad9ea",
  tertiary: "#db9820",
};

const HEX_PATTERN = /^#(?:[0-9a-fA-F]{3}){1,2}$/;

function safeHex(value: string | null | undefined, fallback: string): string {
  return value && HEX_PATTERN.test(value) ? value : fallback;
}

function getThemeStyle(
  management: Awaited<ReturnType<typeof getManagementSettings>>
): CSSProperties & Record<`--${string}`, string> {
  const primary = safeHex(management?.schoolPrimaryColor, FALLBACK_COLORS.primary);
  const secondary = safeHex(management?.schoolSecondaryColor, FALLBACK_COLORS.secondary);
  const tertiary = safeHex(management?.schoolTertiaryColor, FALLBACK_COLORS.tertiary);
  const primaryLight = darkenHex(primary, -20);
  const tertiaryDark = darkenHex(tertiary, 20);

  return {
    "--school-primary": primary,
    "--school-primary-light": primaryLight,
    "--school-secondary": secondary,
    "--school-tertiary": tertiary,
    "--school-tertiary-dark": tertiaryDark,
  };
}

async function NavbarSlot({
  management,
}: {
  management: NonNullable<Awaited<ReturnType<typeof getManagementSettings>>>;
}) {
  return <Navbar management={management} useNativeNavigation />;
}

export default async function NotFound() {
  const [management, stuco] = await Promise.all([
    getManagementSettings(),
    getStucoSettings(),
  ]);
  if (!management) return null;
  const schoolYear = await getSchoolYear();
  const themeStyle = getThemeStyle(management);
  return (
    <html
      lang='en'
      className={`${montserrat.variable} ${ibmPlexSans.variable} ${quicksand.variable}`}
      style={themeStyle}
    >
      <head>
        <meta charSet='UTF-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1, viewport-fit=cover' />
      </head>
      <body>
        <Suspense fallback={<NavbarSkeleton />}>
          <NavbarSlot management={management} />
        </Suspense>
        <div className={styles.content}>
          <Breadcrumbs items={[{ label: "Page not found" }]} />
          <div className={styles.gifStage}>
            <div className={styles.overlay404}>
              <div className={styles.num404}>
                4<span>0</span>4
              </div>
            </div>
            <div className={styles.gifFrame}>
              <Image src='/images/gifs/meowl.gif' alt='meow' width={640} height={360} unoptimized />
            </div>
          </div>

          <div className={styles.copy}>
            <h1>Page not found</h1>
            <p>The page you&apos;re looking for doesn&apos;t exist or may have been moved.</p>
          </div>

          <NotFoundActions />
        </div>
        <Footer
          management={management}
          schoolYear={schoolYear}
          councilName={stuco?.councilName ?? ""}
        />
      </body>
    </html>
  );
}

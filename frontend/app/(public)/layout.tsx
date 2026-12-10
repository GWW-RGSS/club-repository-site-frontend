import "@/app/(public)/styles.css";
import Footer from "@/app/_components/footer";
import Navbar from "@/app/_components/navbar";
import { Suspense } from "react";
import { getManagementSettings } from "@/app/_lib/site-management";
import { getStucoSettings } from "@/app/_lib/stuco-settings";
import { getSchoolYear } from "@/app/_utils/schoolYear";

export const instant = false;

async function NavbarSlot() {
    const management = await getManagementSettings();
    return <Navbar management={management} />;
}

async function FooterSlot() {
    const [management, stuco, schoolYear] = await Promise.all([
        getManagementSettings(),
        getStucoSettings(),
        getSchoolYear(),
    ]);

    return <Footer management={management} schoolYear={schoolYear} councilName={stuco?.councilName ?? ""} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <NavbarSlot />
            {children}
            <Suspense fallback={null}>
                <FooterSlot />
            </Suspense>
        </>
    );
}

"use server";

import { cacheLife, cacheTag } from "next/cache";
import { toPublicMediaUrl } from "../_utils/media-url";

export type CaptchaSurface = "LOGIN" | "REGISTER" | "ENTERING";

export type SocialMediaType = "IG" | "YT" | "LI" | "OT";

export type SocialMediaApiRecord = {
    social_type: SocialMediaType;
    title?: string | null;
    link: string;
};

export type SocialMedia = {
    socialType: SocialMediaType;
    title: string | null;
    link: string;
};

export type ManagementApiRecord = {
    maintainance_mode: boolean;
    school_name: string;
    school_email: string | null;
    social_media: SocialMediaApiRecord[];
    cropped_favicon: string | null;
    cropped_site_image: string | null;
    school_mascot: string | null;
    school_primary_color: string;
    school_secondary_color: string;
    school_tertiary_color: string;
    captcha: CaptchaSurface[];
    blacklist_domain: string;
    site_contact: string | null;
};

export type Management = {
    maintainanceMode: boolean;
    schoolName: string;
    schoolEmail: string | null;
    socialMedia: SocialMedia[];
    croppedFavicon: string | null;
    croppedSiteImage: string | null;
    schoolMascot: string | null;
    schoolPrimaryColor: string;
    schoolSecondaryColor: string;
    schoolTertiaryColor: string;
    captcha: CaptchaSurface[];
    blacklistDomain: string;
    siteContact: string | null;
};

function getSiteManagementApiUrl() {
    const apiBaseUrl =
        process.env.API_URL ||
        "http://backend:8000";

  try {
    return new URL("/api/management/site-settings/?format=json", apiBaseUrl).toString();
  } catch {
    return null;
  };
};

function normalizeSocialMedia(record: SocialMediaApiRecord): SocialMedia {
    return {
        socialType: record.social_type,
        title: record.title?.trim() || null,
        link: record.link,
    };
};

function normalizeManagement(record: ManagementApiRecord): Management {
    return {
        maintainanceMode: record.maintainance_mode,
        schoolName: record.school_name,
        schoolEmail: record.school_email,
        socialMedia: record.social_media.map(normalizeSocialMedia),
        croppedFavicon: record.cropped_favicon ? toPublicMediaUrl(record.cropped_favicon) : null,
        croppedSiteImage: record.cropped_site_image ? toPublicMediaUrl(record.cropped_site_image) : null,
        schoolMascot: record.school_mascot,
        schoolPrimaryColor: record.school_primary_color,
        schoolSecondaryColor: record.school_secondary_color,
        schoolTertiaryColor: record.school_tertiary_color,
        captcha: record.captcha,
        blacklistDomain: record.blacklist_domain,
        siteContact: record.site_contact,
    };
};

export async function getManagement(): Promise<Management[]> {
    'use cache';
    cacheLife('hours');
    cacheTag('management');
    const url = getSiteManagementApiUrl();

    if (!url) {
        return [];
    };

    try {
        const res = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return [];
        }

        const management = (await res.json()) as ManagementApiRecord[];
        return management.map(normalizeManagement);
    } catch {
        return [];
    };
};

export async function getManagementSettings(): Promise<Management | null> {
    const management = await getManagement();
    return management[0] ?? null;
};

import { useMemo } from "react";

export interface ColorScheme {
  primary: string;
  secondary: string;
  background: string;

  cardBg: string;
  cardBorder: string;

  replyBg: string;
  replyBorder: string;

  textPrimary: string;
  textSecondary: string;

  opBadge: string;

  headerBg: string;
  headerBorder: string;

  navBg: string;
}

const colorSchemes: ColorScheme[] = [
  {
    primary: "#2563EB",
    secondary: "#1D4ED8",
    background: "#EAF1FF",
    cardBg: "#DCE8FF",
    cardBorder: "#1D4ED8",
    replyBg: "#EEF4FF",
    replyBorder: "#2563EB",
    textPrimary: "#0B1220",
    textSecondary: "#1F2A44",
    opBadge: "#2563EB",
    headerBg: "#163A8A",
    headerBorder: "#2563EB",
    navBg: "#0F2D6B",
  },
  {
    primary: "#06B6D4",
    secondary: "#0891B2",
    background: "#E6FBFF",
    cardBg: "#CFF6FF",
    cardBorder: "#0891B2",
    replyBg: "#ECFDFF",
    replyBorder: "#06B6D4",
    textPrimary: "#081A1F",
    textSecondary: "#14343B",
    opBadge: "#06B6D4",
    headerBg: "#064E5B",
    headerBorder: "#06B6D4",
    navBg: "#0A6677",
  },
  {
    primary: "#A855F7",
    secondary: "#9333EA",
    background: "#F3E8FF",
    cardBg: "#E9D5FF",
    cardBorder: "#9333EA",
    replyBg: "#F7EEFF",
    replyBorder: "#A855F7",
    textPrimary: "#1B1026",
    textSecondary: "#2A1840",
    opBadge: "#A855F7",
    headerBg: "#3B0764",
    headerBorder: "#A855F7",
    navBg: "#4C1D95",
  },
  {
    primary: "#F43F5E",
    secondary: "#E11D48",
    background: "#FFE6EA",
    cardBg: "#FFD3DB",
    cardBorder: "#E11D48",
    replyBg: "#FFECEF",
    replyBorder: "#F43F5E",
    textPrimary: "#220810",
    textSecondary: "#3B0E1B",
    opBadge: "#F43F5E",
    headerBg: "#4C0519",
    headerBorder: "#F43F5E",
    navBg: "#6B0F2B",
  },
];

export function useRandomColors(): ColorScheme {
  return useMemo(() => {
    const randomIndex = Math.floor(Math.random() * colorSchemes.length);
    return colorSchemes[randomIndex];
  }, []);
}

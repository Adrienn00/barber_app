import type { Metadata, Viewport } from "next";
import { getCurrentUser } from "@/backend/auth/auth.service";
import { countPendingRequests } from "@/backend/requests/requests.service";
import { countUnreadNotifications } from "@/backend/notifications/notifications.service";
import { ServiceWorkerRegistrar } from "@/frontend/components/system/ServiceWorkerRegistrar";
import { AppHeader } from "@/frontend/components/layout/AppHeader";
import { sansFont, displayFont } from "@/frontend/styles/fonts";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from "@/shared/config/app";
import { STARTUP_SCREENS, startupImageFile, startupImageMedia } from "@/shared/config/startupImages";
import "@/frontend/styles/globals.css";

export const metadata: Metadata = {
  title: { default: `${APP_NAME} – ${APP_TAGLINE}`, template: `%s | ${APP_NAME}` },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  // A linkelőnézet képeinek teljes címe (élesben APP_URL; nélküle a Vercel a saját címét használja)
  ...(process.env.APP_URL ? { metadataBase: new URL(process.env.APP_URL) } : {}),
  // Telepített appként (iPhone kezdőképernyő) is a saját nevével, sötét állapotsorral
  // Indításkor fehér képernyő helyett sötét háttér az ikonnal (képernyőméretenként, lásd startupImages.ts)
  appleWebApp: {
    capable: true,
    title: APP_NAME,
    statusBarStyle: "black-translucent",
    startupImage: STARTUP_SCREENS.map((screen) => ({
      url: `/icons/startup/${startupImageFile(screen)}`,
      media: startupImageMedia(screen),
    })),
  },
  icons: { apple: "/icons/apple-touch-icon.png" },
  // A Next.js a `capable: true`-ból csak az általános „mobile-web-app-capable”-t írja ki; az iPhone az
  // indítóképet (apple-touch-startup-image) csak a régi, Apple-féle jelöléssel veszi figyelembe.
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  themeColor: "#17120e",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();
  // A barber menüjében a függő kérések száma
  const [pendingCount, unreadNotifications] = await Promise.all([
    user?.isApprovedBarber && user.barber ? countPendingRequests(user.barber.id) : 0,
    user ? countUnreadNotifications(user.id) : 0,
  ]);

  return (
    <html lang="hu" className={`${sansFont.variable} ${displayFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AppHeader
          barberId={user?.isApprovedBarber ? (user.barber?.id ?? null) : null}
          user={
            user && {
              name: user.fullName ?? user.email,
              isAdmin: user.isAdmin,
              isApprovedBarber: user.isApprovedBarber,
              pendingCount,
              id: user.id,
              unreadNotifications,
            }
          }
        />
        {children}
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}

/** Az app összes útvonala egy helyen (spec v1.1, 10. fejezet). */
export const ROUTES = {
  home: "/",
  status: "/allapot",
  login: "/belepes",
  register: "/regisztracio",
  /** Elfelejtett jelszó: link kérése e-mailben */
  forgotPassword: "/elfelejtett-jelszo",
  /** A visszaállító link ide hoz (belépve): új jelszó megadása */
  newPassword: "/uj-jelszo",
  authCallback: "/auth/callback",
  /** Az e-mailes linkek (megerősítés, jelszó-visszaállítás) ide hoznak */
  authConfirm: "/auth/confirm",
  /** Belépés után ide megyünk: új kérésben (már élő bejelentkezéssel) dönti el, hova tovább */
  afterLogin: "/auth/tovabb",
  profile: "/profil",
  becomeBarber: "/barber-leszek",
  barbers: "/barberek",
  myBookings: "/foglalasaim",
  /** Appon belüli értesítések és a push be-/kikapcsolása */
  notifications: "/ertesitesek",
  barberCalendar: "/naptar",
  /** Gyors új bejegyzés (kézi foglalás / szünet) naptár nélkül – indulóoldalnak gyorsan betölt */
  barberNewEntry: "/uj-foglalas",
  barberRequests: "/keresek",
  barberSettings: "/beallitasok",
  /** Beállító varázsló az új barbernek: profil → szolgáltatások → munkaidő → szabályok → kész */
  barberSetup: "/kezdes",
  platform: "/platform",
  /** Az egység vezetőjének oldala: adatok, tagok, meghívók, áttekintés */
  myShop: "/egysegem",
  /** Meghívó elfogadása: /meghivas/[token] */
  invite: "/meghivas",
  /** Egység nyilvános oldala: /u/[slug] */
  shopPage: "/u",
  /** Barber nyilvános oldala: /b/[slug], foglalás: /b/[slug]/foglalas */
  barberPage: "/b",
  privacy: "/adatvedelem",
  terms: "/aszf",
} as const;

/** Ezekhez bejelentkezés kell (a proxy átirányít a belépésre). A szerepkört az oldal ellenőrzi. */
export const PROTECTED_PREFIXES = [
  ROUTES.profile,
  ROUTES.newPassword,
  ROUTES.myBookings,
  ROUTES.notifications,
  ROUTES.barberCalendar,
  ROUTES.barberNewEntry,
  ROUTES.barberRequests,
  ROUTES.barberSettings,
  ROUTES.barberSetup,
  ROUTES.platform,
  ROUTES.myShop,
  ROUTES.invite,
];

/** Bejelentkezett felhasználónak nincs itt dolga (a proxy továbbküldi). */
export const GUEST_ONLY_ROUTES = [ROUTES.login, ROUTES.register];

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/**
 * Csak az appon belüli visszatérési cím fogadható el (nyílt átirányítás ellen).
 * Pl. "/barber-leszek" → rendben, "https://gonosz.hu" vagy "//gonosz.hu" → null.
 */
export function safeNextPath(next: string | null | undefined): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return null;
  return next;
}

/** A belépés utáni továbbirányító címe (a kért visszatérési útvonallal) */
export function afterLoginPath(next?: string | null): string {
  return next ? `${ROUTES.afterLogin}?next=${encodeURIComponent(next)}` : ROUTES.afterLogin;
}

/** Belépési oldal címe visszatérési útvonallal */
export function loginPath(next?: string): string {
  return next ? `${ROUTES.login}?next=${encodeURIComponent(next)}` : ROUTES.login;
}

/** Barber nyilvános oldala */
export const barberPath = (slug: string) => `${ROUTES.barberPage}/${slug}`;
/** Foglalás egy barbernél (opcionálisan előre kiválasztott szolgáltatással, sőt időponttal – akkor a megerősítéssel indul) */
export const bookingPath = (slug: string, serviceId?: string, startsAt?: string) =>
  `${ROUTES.barberPage}/${slug}/foglalas${serviceId ? `?szolgaltatas=${serviceId}` : ""}${
    serviceId && startsAt ? `&idopont=${encodeURIComponent(startsAt)}` : ""
  }`;
/** Egység nyilvános oldala */
export const shopPath = (slug: string) => `${ROUTES.shopPage}/${slug}`;

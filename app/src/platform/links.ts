import { Capacitor } from '@capacitor/core';

export const PUBLIC_WEB_URL = 'https://camilleclipet.github.io/printy/';

export const PRIVACY_URL = `${PUBLIC_WEB_URL}privacy.html`;
export const SUPPORT_URL = `${PUBLIC_WEB_URL}support.html`;
export const LICENSES_URL = `${PUBLIC_WEB_URL}licenses.html`;

/** On web, keep Printy open; native Capacitor routes external links to the browser. */
export const externalLinkTarget = Capacitor.isNativePlatform() ? undefined : '_blank';

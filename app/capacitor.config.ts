import type { CapacitorConfig } from '@capacitor/cli';
import { KeyboardResize } from '@capacitor/keyboard';

const liveReloadUrl = process.env.CAP_SERVER_URL;

const config: CapacitorConfig = {
  appId: 'fr.camilleclipet.printy',
  appName: 'Printy',
  webDir: 'dist',
  backgroundColor: '#22272c',
  ios: {
    contentInset: 'never',
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#22272c',
      launchAutoHide: false,
    },
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'DEFAULT',
      hidden: false,
    },
    Keyboard: {
      resize: KeyboardResize.Native,
    },
  },
  ...(liveReloadUrl ? { server: { url: liveReloadUrl, cleartext: true } } : {}),
};

export default config;

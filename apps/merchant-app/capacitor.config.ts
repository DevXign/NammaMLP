import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nammamlp.merchant',
  appName: 'NammaMLPMerchant',
  webDir: 'dist',
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge'], // Explicitly removed sound and alert for Push
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample', // Default icon
      iconColor: '#1B6B4F',
    }
  },
};

export default config;

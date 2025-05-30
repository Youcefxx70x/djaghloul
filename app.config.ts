import { ExpoConfig, ConfigContext } from '@expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "djaghloul",
  slug: "djaghloul",
  scheme: "djaghloul",
  plugins: [
    'expo-router'
  ],
  extra: {
    router: {
      origin: false
    },
    eas: {
      projectId: "85eef0a4-2638-4a2d-9246-4e9844aa2fa4"
    }
  },
  ios: {
    bundleIdentifier: 'com.ucef70.djaghloul',
    supportsTablet: true,
    associatedDomains: ['applinks:bklxckabkospcnssoaix.supabase.co']
  },
  android: {
    package: 'com.ucef70.djaghloul',
    intentFilters: [
      {
        action: "VIEW",
        data: [
          {
            scheme: "djaghloul",
            host: "*",
          },
          {
            scheme: "exp",
            host: "*.exp.direct",
          }
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
  }
}); 
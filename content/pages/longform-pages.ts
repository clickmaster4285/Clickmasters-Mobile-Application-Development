import type { LongformPage } from "./longform";
import { androidLongform } from "./longform-android-app-development";
import { crossPlatformLongform } from "./longform-cross-platform-app-development";
import { flutterLongform } from "./longform-flutter-app-development";
import { customLongform } from "./longform-custom-app-development";
import { apiLongform } from "./longform-api-development";
import { maintenanceLongform } from "./longform-app-maintenance";
import { modernizationLongform } from "./longform-app-modernization";
import { backendLongform } from "./longform-backend-development";
import { iosLongform } from "./longform-ios-app-development";
import { designLongform } from "./longform-mobile-app-design";
import { testingLongform } from "./longform-mobile-app-testing";
import { reactNativeLongform } from "./longform-react-native-app-development";
import { mvpLongform } from "./longform-startup-mvp-development";
import { onDemandLongform } from "./longform-on-demand-app-development";
import { marketplaceLongform } from "./longform-marketplace-app-development";
import { enterpriseLongform } from "./longform-enterprise-app-development";
import { ecommerceLongform } from "./longform-ecommerce-app-development";
import { fintechLongform } from "./longform-fintech-app-development";
import { bankingLongform } from "./longform-banking-app-development";
import { healthcareLongform } from "./longform-healthcare-app-development";
import { educationLongform } from "./longform-education-app-development";
import { logisticsLongform } from "./longform-logistics-app-development";
import { realEstateLongform } from "./longform-real-estate-app-development";
import { foodDeliveryLongform } from "./longform-food-delivery-app-development";
import { travelLongform } from "./longform-travel-app-development";
import { socialMediaLongform } from "./longform-social-media-app-development";
import { fitnessLongform } from "./longform-fitness-app-development";
import { aiLongform } from "./longform-ai-mobile-app-development";
import { businessLongform } from "./longform-business-app-development";
import { modernizationSolutionsLongform } from "./longform-app-modernization-solutions";

/** Pages rendered by LongformTemplate, keyed by route path. */
const longformPages = new Map<string, LongformPage>(
  [
    iosLongform,
    androidLongform,
    crossPlatformLongform,
    flutterLongform,
    reactNativeLongform,
    customLongform,
    designLongform,
    backendLongform,
    apiLongform,
    testingLongform,
    maintenanceLongform,
    modernizationLongform,
    mvpLongform,
    onDemandLongform,
    marketplaceLongform,
    enterpriseLongform,
    ecommerceLongform,
    fintechLongform,
    bankingLongform,
    healthcareLongform,
    educationLongform,
    logisticsLongform,
    realEstateLongform,
    foodDeliveryLongform,
    travelLongform,
    socialMediaLongform,
    fitnessLongform,
    aiLongform,
    businessLongform,
    modernizationSolutionsLongform,
  ].map((page) => [page.path, page]),
);

export function getLongform(path: string) {
  return longformPages.get(path);
}

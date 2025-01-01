export type NotificationSettingOptionType = {
  id: string | undefined;
  title: string;
  status: boolean | undefined;
};

export type StatusResponseType = {
  isGeneralNotificationOn: boolean | undefined;
  isSpecialOffersOn: boolean | undefined;
  isPromosAndDiscountsOn: boolean | undefined;
  isPaymentOn: boolean | undefined;
  isCashbackOn: boolean | undefined;
  isAppUpdateOn: boolean | undefined;
  isNewServiceAvailableOn: boolean | undefined;
  isNewTipsAvailableOn: boolean | undefined;
};

export type NotificationRequest = {
  endpoint: string;
  p256dh: string;
  auth: string;
  payload: {
    title: string;
    body: string;
    icon?: string;
    badge?: string;
    clickAction?: string;
  };
};

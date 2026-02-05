import { CoffeeSize, DeliOption, LatLng, PaymentMethod } from '@/types';

export const APP_NAME = "";

export const GOOGLE_OAUTH_CLIENT_ID = import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID;

export const MAPBOX_ACCESS_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

export const defaultCoordinate: LatLng = {
  lng: 96.17045650343823,
  lat: 16.785692464382592,
};

export const defaultDeliFee = 13;

export const coffeeSizeOptions = [
  {
    value: CoffeeSize.SMALL,
    label: 'صغير',
  },
  {
    value: CoffeeSize.MEDIUM,
    label: 'وسط',
  },
  {
    value: CoffeeSize.LARGE,
    label: 'كبير',
  },
];

export const deliOptions = [
  {
    value: DeliOption.DELIVER,
    label: 'توصيل',
  },
  {
    value: DeliOption.PICK_UP,
    label: 'استلام',
  },
];

export const paymentMethodOptions = [
  {
    value: PaymentMethod.CASH,
    label: "Cash",
    icon: '/images/cash-payment-icon.png',
  },
  {
  value: PaymentMethod.VISA,
  label: "Visa / MasterCard",
  icon: '/images/Visaa.png',
}
,
{
  value: PaymentMethod.APPLE_PAY,
  label: "Apple Pay",
  icon: "/images/Apple_Pay_logo.svg",
}

,
  {
    value: PaymentMethod.WAVE_MONEY,
    label: "ببلاش لريناد",
    icon: '/images/wave-money-icon.png',
  },
];

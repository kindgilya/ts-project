export type TRole = "client" | "tech" | "admin";
export type TStatus = "active" | "blocked" | "deleted";

export type TUser = {
  id: string;
  avatarUrl: string | null;
  email: string;
  fullName: string;
  phone: string;
  role: TRole;
  status: TStatus;
  createdAt: string; // ISO 8601, например "2024-03-12T09:15:00Z"
  lastActivityAt: string; // ISO 8601
};

// документы
export type TDocumentType = "passport" | "drivingLicense";

export type TUserDocument = {
  type: TDocumentType;
  number: string;
  expiresAt: string; // ISO 8601
  verified: boolean;
};

// платёжные методы
export type TPaymentMethod = {
  id: string;
  brand: "visa" | "mastercard" | "mir";
  last4: string;
  isDefault: boolean;
};

// одна поездка из истории
export type TRideStatus = "completed" | "cancelled" | "active";

export type TRide = {
  id: string;
  scooterId: string;
  status: TRideStatus;
  startedAt: string; // ISO 8601
  finishedAt: string | null;
  distanceKm: number;
  costRub: number;
  ratingGiven: number | null; // 1–5 или null, если не оценил
};

export type TUserStats = {
  totalRides: number;
  totalDistanceKm: number;
  totalSpentRub: number;
  avgRatingGiven: number; // средняя оценка, которую ставил пользователь
  favoriteScooterType: 1 | 2;
};

export type TUserSettings = {
  notificationsEnabled: boolean;
  emailNewsletter: boolean;
  pushOnPromo: boolean;
};

export type TUserDetail = TUser & {
  balanceRub: number; // текущий баланс кошелька
  bonusPoints: number;
  registrationCity: string;
  documents: TUserDocument[];
  paymentMethods: TPaymentMethod[];
  stats: TUserStats;
  recentRides: TRide[];
  settings: TUserSettings;
  notes: string; // служебный комментарий для админа
};

export type TUsers = TUserDetail[];

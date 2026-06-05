export interface LandingSettings {
  instagramUrl: string;
  googleReviewUrl: string;
  whatsappNumber: string; // e.g., "5521999999999" (Rio area)
  googleRatingStars: number;
  googleReviewCount: number;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  alt: string;
  category?: 'presentation' | 'recent_event';
}

export interface VideoSettings {
  videoHorizontalUrl: string; // 16:9 format
  videoVerticalUrl: string;   // 9:16 format
  horizontalType: 'url' | 'file';
  verticalType: 'url' | 'file';
  horizontalFileUrl?: string;
  verticalFileUrl?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatarUrl: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  eventType: string;
  message?: string;
  submittedAt: string;
  approxPeople?: string;
  hasVisitedOthers?: string;
  isDecisionMaker?: string;
  planToReserve?: string;
}

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type EquipmentItem = {
  id: number;
  count: string;
  label: string;
};

export type SpecialistItem = {
  id: number;
  count: number;
  title: string;
  category: string;
};

export type DocumentItem = {
  id: number;
  badge: string;
  code: string;
  title: string;
  issuer: string;
  validUntil: string;
  imageUrl: string;
};

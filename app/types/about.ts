import type { LocalizedText } from "~/constants/translations";

export type TimelineItem = {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
};

export type EquipmentItem = {
  id: number;
  count: LocalizedText;
  label: LocalizedText;
};

export type SpecialistItem = {
  id: number;
  count: number;
  title: LocalizedText;
  category: LocalizedText;
};

export type DocumentItem = {
  id: number;
  badge: LocalizedText;
  code: LocalizedText;
  title: LocalizedText;
  issuer: LocalizedText;
  validUntil: LocalizedText;
  imageUrl: string;
};

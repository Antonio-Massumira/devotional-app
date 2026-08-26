export type Devotional = {
  id: string;
  title: string;
  verse: string;
  reflection: string;
  prayer: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type DevotionalInput = {
  title: string;
  verse: string;
  reflection: string;
  prayer: string;
  published: boolean;
};

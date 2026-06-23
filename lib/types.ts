export type Profile = {
  id?: string;
  full_name: string;
  headline?: string | null;
  bio?: string | null;
  university?: string | null;
  major?: string | null;
  semester?: number | null;
  location?: string | null;
  email?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
  instagram_url?: string | null;
  cv_url?: string | null;
  status?: string | null;
};

export type Project = {
  id?: string;
  title: string;
  slug: string;
  short_description?: string | null;
  full_description?: string | null;
  problem?: string | null;
  solution?: string | null;
  role?: string | null;
  status?: string | null;
  category?: string | null;
  tech_stack?: string[] | null;
  image_url?: string | null;
  live_url?: string | null;
  github_url?: string | null;
  featured?: boolean | null;
  start_date?: string | null;
  end_date?: string | null;
};

export type Skill = {
  id?: string;
  name: string;
  category: string;
  level?: string | null;
  description?: string | null;
  icon?: string | null;
  order_index?: number | null;
};

export type TimelineItem = {
  id?: string;
  year?: number | null;
  title: string;
  description?: string | null;
  type?: string | null;
  icon?: string | null;
};

export type Certificate = {
  id?: string;
  title: string;
  issuer?: string | null;
  issue_date?: string | null;
  credential_url?: string | null;
  image_url?: string | null;
  category?: string | null;
};

export type BlogPost = {
  id?: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  cover_image_url?: string | null;
  category?: string | null;
  tags?: string[] | null;
  published?: boolean | null;
  published_at?: string | null;
};

export type GuestbookMessage = {
  id?: string;
  name: string;
  message: string;
  mood?: string | null;
  visitor_type?: string | null;
  origin?: string | null;
  is_approved?: boolean | null;
  created_at?: string | null;
};

export type SiteSetting = {
  id?: string;
  key: string;
  value?: string | null;
};

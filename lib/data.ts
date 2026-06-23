import { fallbackBlogPosts, fallbackCertificates, fallbackGuestbook, fallbackProfile, fallbackProjects, fallbackSkills, fallbackTimeline } from './fallback-data';
import type { BlogPost, Certificate, GuestbookMessage, Profile, Project, Skill, TimelineItem } from './types';
import { createClient } from './supabase/server';

async function fromTable<T>(table: string, fallback: T[], query?: (q: any) => any): Promise<T[]> {
  const supabase = await createClient();
  if (!supabase) return fallback;

  try {
    let builder = supabase.from(table).select('*');
    if (query) builder = query(builder);
    const { data, error } = await builder;
    if (error || !data || data.length === 0) return fallback;
    return data as T[];
  } catch {
    return fallback;
  }
}

export async function getProfile(): Promise<Profile> {
  const supabase = await createClient();
  if (!supabase) return fallbackProfile;
  try {
    const { data, error } = await supabase.from('profile').select('*').limit(1).maybeSingle();
    if (error || !data) return fallbackProfile;
    return data as Profile;
  } catch {
    return fallbackProfile;
  }
}

export async function getProjects(featuredOnly = false): Promise<Project[]> {
  return fromTable<Project>('projects', fallbackProjects, (q) => {
    const base = featuredOnly ? q.eq('featured', true) : q;
    return base.order('created_at', { ascending: false });
  });
}

export async function getSkills(): Promise<Skill[]> {
  return fromTable<Skill>('skills', fallbackSkills, (q) => q.order('order_index', { ascending: true }));
}

export async function getTimeline(): Promise<TimelineItem[]> {
  return fromTable<TimelineItem>('timeline', fallbackTimeline, (q) => q.order('year', { ascending: true }));
}

export async function getCertificates(): Promise<Certificate[]> {
  return fromTable<Certificate>('certificates', fallbackCertificates, (q) => q.order('issue_date', { ascending: false }));
}

export async function getBlogPosts(publishedOnly = true): Promise<BlogPost[]> {
  return fromTable<BlogPost>('blog_posts', fallbackBlogPosts, (q) => {
    const base = publishedOnly ? q.eq('published', true) : q;
    return base.order('published_at', { ascending: false });
  });
}

export async function getGuestbook(): Promise<GuestbookMessage[]> {
  return fromTable<GuestbookMessage>('guestbook', fallbackGuestbook, (q) => q.eq('is_approved', true).order('created_at', { ascending: false }).limit(24));
}

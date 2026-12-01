// External links in one place. OWR app links have no trailing slash (Rails convention).
export const OWR_APP_URL = 'https://oldworldrankings.com';
export const OWR_AU_RANKINGS = `${OWR_APP_URL}/au/rankings`;
export const AU_DISCORD = 'https://discord.gg/uJ8CvHd9fz';
export const AU_FACEBOOK = 'https://www.facebook.com/groups/warhammertheoldworldaus';

export const COMMUNITY_LINKS = [
  { label: 'Australian Discord', note: 'Chat, LFG, event news', href: AU_DISCORD },
  { label: 'The Old World Australia', note: 'Facebook group', href: AU_FACEBOOK },
  { label: 'AU Old World Tournaments', note: 'Facebook group', href: 'https://www.facebook.com/groups/1546555169415634' },
  { label: 'Old World Fanatics', note: 'YouTube', href: 'https://www.youtube.com/@oldworldfanatics' },
  { label: '2+ Podcast', note: 'YouTube', href: 'https://www.youtube.com/@2pluspodcast' },
  { label: 'Old World Behemoths', note: 'YouTube', href: 'https://www.youtube.com/@OldWorldBehemoths' },
] as const;

// Kickoff survey (Google Form). Empty until the form is published; /vote shows "opening soon" while it's empty.
export const KICKOFF_SURVEY = '';

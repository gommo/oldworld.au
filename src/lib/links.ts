// External links in one place. OWR app links have no trailing slash (Rails convention).
export const OWR_APP_URL = 'https://oldworldrankings.com';
export const OWR_AU_RANKINGS = `${OWR_APP_URL}/au/rankings`;
export const AU_DISCORD = 'https://discord.gg/uJ8CvHd9fz';
export const AU_DISCORD_SERVER_ID = '1198884832743280671';
export const AU_FACEBOOK = 'https://www.facebook.com/groups/warhammertheoldworldaus';

export const COMMUNITY_LINKS = [
  { label: 'Australian Discord', note: 'Chat, LFG, event news', href: AU_DISCORD },
  { label: 'The Old World Australia', note: 'Facebook group', href: AU_FACEBOOK },
  { label: 'AU Old World Tournaments', note: 'Facebook group', href: 'https://www.facebook.com/groups/1546555169415634' },
  { label: 'Old World Fanatics', note: 'YouTube', href: 'https://www.youtube.com/@oldworldfanatics' },
  { label: '2+ Podcast', note: 'YouTube', href: 'https://www.youtube.com/@2pluspodcast' },
  { label: 'Old World Behemoths', note: 'YouTube', href: 'https://www.youtube.com/@OldWorldBehemoths' },
] as const;

// Kickoff survey (Google Form). /vote shows "opening soon" if this is empty.
export const KICKOFF_SURVEY = 'https://docs.google.com/forms/d/e/1FAIpQLSd8IJveTyBtbJDyoKJjWTari5_e6yYwRydX9pURgjDJA1F63A/viewform';
export const COMMITTEE_APPLICATIONS = 'https://docs.google.com/forms/d/e/1FAIpQLSfNSW2dPDGJvg3Oq3M0MNS7K-ppKtGlgakUYhL65vsnSCFcBw/viewform';

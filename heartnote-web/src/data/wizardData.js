// ─── HeartNote Wizard Mock Data ───
// Replaces API calls for W4. Real data fetched in a future module.

export const WIZARD_CATEGORIES = [
  { id: 'birthday',    label: 'Birthday',    emoji: '🎂', tagline: 'Make their day unforgettable',      accent: '#c9a96e', accent2: '#e8b86d' },
  { id: 'anniversary', label: 'Anniversary', emoji: '💍', tagline: 'Celebrate every year of love',       accent: '#c9a96e', accent2: '#e8d5a3' },
  { id: 'sorry',       label: 'Sorry',       emoji: '🕊️', tagline: 'Mend what matters most',             accent: '#8b7ab5', accent2: '#b5a8d4' },
  { id: 'proposal',    label: 'Proposal',    emoji: '💌', tagline: 'Ask the question beautifully',       accent: '#c9645a', accent2: '#e88a82' },
  { id: 'love',        label: 'Love',        emoji: '💗', tagline: 'Say it louder than words can',       accent: '#c9645a', accent2: '#c9a96e' },
  { id: 'wedding',     label: 'Wedding',     emoji: '🌸', tagline: 'A page for your forever day',        accent: '#e8c4b8', accent2: '#c9a96e' },
  { id: 'friendship',  label: 'Friendship',  emoji: '✨', tagline: 'The friends who feel like home',     accent: '#c9a96e', accent2: '#5a9bc9' },
  { id: 'thankyou',    label: 'Thank You',   emoji: '🌹', tagline: 'Gratitude that truly lands',         accent: '#5a9bc9', accent2: '#82b9e8' },
  { id: 'festival',    label: 'Festival',    emoji: '🪔', tagline: 'Light up every celebration',         accent: '#e8a840', accent2: '#c9645a' },
  { id: 'graduation',  label: 'Graduation',  emoji: '🎓', tagline: 'Honour the milestone they earned',  accent: '#4ade80', accent2: '#c9a96e' },
  { id: 'farewell',    label: 'Farewell',    emoji: '🌊', tagline: 'Send them off with love',            accent: '#5a9bc9', accent2: '#8b7ab5' },
  { id: 'custom',      label: 'Custom',      emoji: '🎨', tagline: 'Your story, your way',               accent: '#c9a96e', accent2: '#c9645a' },
]

export const WIZARD_TEMPLATES = [
  // Birthday
  { id: 'tpl_01', name: 'Midnight Bloom',   category: 'birthday',    accent: '#c9a96e', accent2: '#c9645a', emoji: '🎂', badge: 'Premium', popular: true  },
  { id: 'tpl_02', name: 'Golden Hour',      category: 'birthday',    accent: '#e8b86d', accent2: '#c9a96e', emoji: '🎈', badge: 'Free',    popular: false },
  { id: 'tpl_03', name: 'Confetti Dream',   category: 'birthday',    accent: '#c9645a', accent2: '#8b7ab5', emoji: '🥳', badge: 'Premium', popular: false },
  // Anniversary
  { id: 'tpl_04', name: 'Golden Years',     category: 'anniversary', accent: '#c9a96e', accent2: '#e8d5a3', emoji: '💍', badge: 'Premium', popular: true  },
  { id: 'tpl_05', name: 'Timeless',         category: 'anniversary', accent: '#8b7ab5', accent2: '#c9a96e', emoji: '🌹', badge: 'Free',    popular: false },
  { id: 'tpl_06', name: 'Eternal Flame',    category: 'anniversary', accent: '#c9645a', accent2: '#e8a840', emoji: '🕯️', badge: 'Premium', popular: false },
  // Sorry
  { id: 'tpl_07', name: 'From the Heart',   category: 'sorry',       accent: '#8b7ab5', accent2: '#b5a8d4', emoji: '🕊️', badge: 'Premium', popular: true  },
  { id: 'tpl_08', name: 'Gentle Rain',      category: 'sorry',       accent: '#5a9bc9', accent2: '#8b7ab5', emoji: '🌧️', badge: 'Free',    popular: false },
  // Proposal
  { id: 'tpl_09', name: 'On One Knee',      category: 'proposal',    accent: '#c9645a', accent2: '#e88a82', emoji: '💌', badge: 'Premium', popular: true  },
  { id: 'tpl_10', name: 'Say Yes',          category: 'proposal',    accent: '#c9a96e', accent2: '#c9645a', emoji: '💍', badge: 'Premium', popular: false },
  // Love
  { id: 'tpl_11', name: 'Always You',       category: 'love',        accent: '#c9645a', accent2: '#c9a96e', emoji: '💗', badge: 'Premium', popular: true  },
  { id: 'tpl_12', name: 'Just Us',          category: 'love',        accent: '#8b7ab5', accent2: '#c9645a', emoji: '💞', badge: 'Free',    popular: false },
  // Wedding
  { id: 'tpl_13', name: 'Ever After',       category: 'wedding',     accent: '#e8c4b8', accent2: '#c9a96e', emoji: '🌸', badge: 'Premium', popular: true  },
  { id: 'tpl_14', name: 'White Orchid',     category: 'wedding',     accent: '#c9a96e', accent2: '#e8d5a3', emoji: '🤍', badge: 'Premium', popular: false },
  // Friendship
  { id: 'tpl_15', name: 'Best of Times',    category: 'friendship',  accent: '#c9a96e', accent2: '#5a9bc9', emoji: '✨', badge: 'Free',    popular: true  },
  { id: 'tpl_16', name: 'Always There',     category: 'friendship',  accent: '#5a9bc9', accent2: '#8b7ab5', emoji: '🌟', badge: 'Premium', popular: false },
  // Thank You
  { id: 'tpl_17', name: 'With Gratitude',   category: 'thankyou',    accent: '#5a9bc9', accent2: '#82b9e8', emoji: '🌹', badge: 'Premium', popular: true  },
  { id: 'tpl_18', name: 'From the Soul',    category: 'thankyou',    accent: '#c9a96e', accent2: '#5a9bc9', emoji: '🙏', badge: 'Free',    popular: false },
  // Festival
  { id: 'tpl_19', name: 'Festival Lights',  category: 'festival',    accent: '#e8a840', accent2: '#c9645a', emoji: '🪔', badge: 'Premium', popular: true  },
  { id: 'tpl_20', name: 'Celebration',      category: 'festival',    accent: '#c9a96e', accent2: '#e8a840', emoji: '🎆', badge: 'Free',    popular: false },
  // Graduation
  { id: 'tpl_21', name: 'Cap & Gown',       category: 'graduation',  accent: '#4ade80', accent2: '#c9a96e', emoji: '🎓', badge: 'Premium', popular: true  },
  // Farewell
  { id: 'tpl_22', name: 'Bon Voyage',       category: 'farewell',    accent: '#5a9bc9', accent2: '#8b7ab5', emoji: '🌊', badge: 'Premium', popular: true  },
  // Custom
  { id: 'tpl_23', name: 'Blank Canvas',     category: 'custom',      accent: '#c9a96e', accent2: '#c9645a', emoji: '🎨', badge: 'Free',    popular: false },
  { id: 'tpl_24', name: 'Your Story',       category: 'custom',      accent: '#8b7ab5', accent2: '#5a9bc9', emoji: '📖', badge: 'Premium', popular: true  },
]

export const WIZARD_MUSIC_TRACKS = [
  { id: 'mus_01', title: 'A Thousand Years',     artist: 'Christina Perri',     duration: '4:45', mood: 'Romantic',    accent: '#c9645a' },
  { id: 'mus_02', title: 'Perfect',              artist: 'Ed Sheeran',           duration: '4:23', mood: 'Romantic',    accent: '#c9a96e' },
  { id: 'mus_03', title: 'Can\'t Help Falling',  artist: 'Elvis Presley',        duration: '3:01', mood: 'Classic',     accent: '#8b7ab5' },
  { id: 'mus_04', title: 'Tum Hi Ho',            artist: 'Arijit Singh',         duration: '4:33', mood: 'Emotional',   accent: '#c9645a' },
  { id: 'mus_05', title: 'Kal Ho Na Ho',         artist: 'Sonu Nigam',           duration: '5:12', mood: 'Nostalgic',   accent: '#5a9bc9' },
  { id: 'mus_06', title: 'Kesariya',             artist: 'Arijit Singh',         duration: '4:28', mood: 'Romantic',    accent: '#e8a840' },
  { id: 'mus_07', title: 'Channa Mereya',        artist: 'Arijit Singh',         duration: '5:48', mood: 'Emotional',   accent: '#8b7ab5' },
  { id: 'mus_08', title: 'Photograph',           artist: 'Ed Sheeran',           duration: '4:18', mood: 'Warm',        accent: '#c9a96e' },
  { id: 'mus_09', title: 'All of Me',            artist: 'John Legend',          duration: '4:29', mood: 'Romantic',    accent: '#c9645a' },
  { id: 'mus_10', title: 'Hawayein',             artist: 'Arijit Singh',         duration: '4:46', mood: 'Dreamy',      accent: '#5a9bc9' },
  { id: 'mus_11', title: 'Fix You',              artist: 'Coldplay',             duration: '4:55', mood: 'Hopeful',     accent: '#4ade80' },
  { id: 'mus_12', title: 'Tera Ban Jaunga',      artist: 'Akhil Sachdeva',       duration: '3:58', mood: 'Romantic',    accent: '#c9a96e' },
]

export const WIZARD_PRICING = {
  starter:  { name: 'Starter',  price: 0,   label: 'Free' },
  premium:  { name: 'Premium',  price: 499, label: '₹499' },
  ultimate: { name: 'Ultimate', price: 999, label: '₹999' },
}

export const WIZARD_STEPS = [
  { id: 1, label: 'Category',  short: 'Category'  },
  { id: 2, label: 'Template',  short: 'Template'  },
  { id: 3, label: 'Details',   short: 'Details'   },
  { id: 4, label: 'Memories',  short: 'Media'     },
  { id: 5, label: 'Music',     short: 'Music'     },
  { id: 6, label: 'Preview',   short: 'Preview'   },
  { id: 7, label: 'Summary',   short: 'Summary'   },
]

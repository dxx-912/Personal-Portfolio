import type { Profile } from './types';

/** Contact logos Daniel provided (public/assets/logos/, cleaned up small transparent copies). */
const LOGOS = {
    github: '/assets/logos/github.png',
    gmail: '/assets/logos/gmail.png',
    instagram: '/assets/logos/instagram.png',
    linkedin: '/assets/logos/linkedin.png'
};

// From Daniel (iteration 5 feedback). The phone screens in the rooms use the instagram-logo decor slot.
const instagram = {
    handle: '@dxx_912',
    url: 'https://www.instagram.com/dxx_912/',
    logo: LOGOS.instagram
};

/**
 * The major, in one place (CONTENT_FINAL.md 1.4). Daniel is double checking it against his resume,
 * which says Business Economics: change it here and everything follows.
 */
export const MAJOR = 'B.A. Economics, B.S. Cognitive Science';

/** The major in a sentence ("economics and cognitive science"), worked out from MAJOR so the two never drift. */
export const MAJOR_PLAIN = (() => {
    const parts = MAJOR.split(',').map((m) => m.trim().replace(/^B\.\s?[A-Z]+\.\s*/, '').toLowerCase()).filter(Boolean);
    return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0] ?? '';
})();

// Contact details, HUD stats, and the little lines Daniel says (CONTENT_FINAL.md section 1).
export const profile: Profile = {
    name: 'Daniel Xing',
    // quick view hero: each line is its own paragraph; lines starting with "- " become a list; then the focus line
    tagline: 'UCLA sophomore studying economics and cognitive science, originally from North York, Toronto.\nI like\n- Doing creative things\n- Building things\n- Working with people to ship things',
    location: 'UCLA, Los Angeles. From North York, Toronto.',
    links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dxing01/', icon: LOGOS.linkedin },
        { label: 'Email', href: 'mailto:dxing01@ucla.edu', icon: LOGOS.gmail },
        { label: 'GitHub', href: 'https://github.com/dxx-912', icon: LOGOS.github },
        { label: 'Instagram', href: instagram.url, icon: instagram.logo },
        { label: 'Resume (PDF)', href: '/Daniel_Xing_Resume.pdf' }
    ],

    // HUD portrait stats. They start here on every visit and change in play (src/game/session.ts):
    // the fridge Red Bull fills Caffeine, Sleep drains over time and refills in bed. Creativity never moves.
    stats: [
        { label: 'Caffeine', value: 0, max: 7, color: '#d4493a' },
        { label: 'Sleep', value: 8, max: 8, color: '#8a96a5' },
        { label: 'Creativity', value: 200, max: 200, color: '#3d7fd4' }
    ],

    // The home phone card, the dorm phone panel, and the contact links show this.
    instagram,

    wakeLine: "Hey, I'm Daniel. Welcome to my dorm at UCLA.",

    idleThoughts: [
        'should probably do my readings',
        'where did I leave my charger?...',
        'I need to do my laundry',
        'hmm...',
        "I'm him",
        'I need to apply to more jobs...'
    ],

    focus: 'Looking for product, growth, or whatever roles that satisfy the above.',

    // Public URL for canonical and Open Graph tags, e.g. 'https://example.com'. [TODO: custom domain]
    siteUrl: ''
};

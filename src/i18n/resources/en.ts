const en = {
  common: {
    languages: {
      en: 'English',
      'zh-CN': 'Simplified Chinese',
    },
  },
  settings: {
    home: {
      title: 'Settings',
      subtitle: 'Control your account experience',
      heroBadgeText: 'Cozy settings',
      heroTitle: 'A softer space for your account',
      heroDescription:
        'Keep everything organized, but with a warmer and more personal mood inspired by the calm travel feel of your route pages.',
      heroTags: {
        personal: 'Personal',
        lightBlue: 'Light blue',
        gentle: 'Gentle',
      },
      personalSetupTitle: 'Personal setup',
      personalSetupDescription:
        'Core settings for account, preferences and notifications.',
      supportTitle: 'Support',
      supportDescription: 'Helpful information and product details.',
      footer: {
        switchAccount: 'Switch account',
        logout: 'Log out',
      },
      items: {
        account: {
          label: 'Account',
          description: 'Manage password, phone number and connected services.',
        },
        preferences: {
          label: 'User preferences',
          description: 'Language, date, distance and time formats.',
        },
        notifications: {
          label: 'Notifications',
          description:
            'Fine tune alerts, mentions and recommendation messages.',
        },
        mailboxes: {
          label: 'Linked mailboxes',
          description:
            'Connect email to sync travel reservations automatically.',
        },
        helpCenter: {
          label: 'Help center',
          description:
            'Find answers and get support for common account questions.',
          value: 'Soon',
        },
        about: {
          label: 'About Pioneer',
          description: 'Version details, privacy terms and product information.',
          value: 'v1.0',
        },
      },
    },
    preference: {
      title: 'User preferences',
      subtitle: 'Regional and reading preferences',
      heroTitle: 'A simpler personal setup',
      heroDescription:
        'Visual density, language and formatting controls are grouped into smaller cards so they are easier to scan and maintain.',
      displayTitle: 'Display',
      displayDescription:
        'Quick controls for the way content appears across the app.',
      language: {
        label: 'Language',
        description: 'App interface language currently used across your account.',
        selectorTitle: 'App language',
        selectorDescription:
          'Choose the language used by the interface across supported screens.',
      },
      fontSize: {
        label: 'Font size',
        value: 'Default',
        description:
          'Balanced sizing tuned for readability and compact screens.',
      },
      formatsTitle: 'Formats',
      formatsDescription:
        'Independent selectors make each preference explicit and easier to extend later.',
      dateFormat: {
        title: 'Date format',
        subtitle:
          'Choose the default date display used in itinerary and booking views.',
        options: ['Month / Day (e.g. 3/21)', 'Day / Month (e.g. 21/3)'],
      },
      distanceFormat: {
        title: 'Distance format',
        subtitle:
          'Used when route distances and navigation estimates are shown.',
        options: ['Miles (e.g. 50 mi)', 'Kilometers (e.g. 80 km)'],
      },
      timeFormat: {
        title: 'Time format',
        subtitle: 'Applies to event times, trip schedules and reminders.',
        options: ['12-hour (e.g. 2:00 PM)', '24-hour (e.g. 14:00)'],
      },
    },
  },
  home: {
    hero: {
      eyebrow: 'Pioneer Home',
      title: 'Find a calmer, brighter way to travel.',
      subtitle: 'Plan softly, explore beautifully, and keep every trip warm.',
    },
    search: {
      label: 'Where would you like to go?',
      hint: 'Discover cities, routes and soft travel ideas',
    },
    metrics: {
      savedSpots: 'saved spots',
      activePlans: 'active plans',
      newStories: 'new stories',
    },
    quickActions: {
      plan: {
        title: 'Build a plan',
        subtitle: 'Open your main planner',
      },
      map: {
        title: 'Explore map',
        subtitle: 'See places around you',
      },
      buddy: {
        title: 'Find a buddy',
        subtitle: 'Meet warm travel partners',
      },
      story: {
        title: 'Read stories',
        subtitle: 'See what others loved',
      },
    },
    sections: {
      quickStart: {
        eyebrow: 'Quick start',
        title: 'Pick the mood of your next move',
        subtitle:
          'A few calm entry points to keep the homepage useful, simple and inviting.',
      },
      planning: {
        eyebrow: 'Planning',
        title: 'Continue a gentle city plan',
        subtitle:
          'Your unfinished route stays visible so the next decision feels light.',
        actionLabel: 'Open planner',
      },
      travelTogether: {
        eyebrow: 'Travel together',
        title: 'People with a warm rhythm',
        subtitle:
          'Find friendly companions whose travel pace feels close to yours.',
        actionLabel: 'See more',
        moreLabel: 'See more',
        moreCaption: 'More people, routes and stories',
      },
      bluePicks: {
        eyebrow: 'Blue picks',
        title: 'Destinations that feel clear and warm',
        subtitle:
          'A large spotlight card plus smaller ideas keeps the section lively without feeling noisy.',
        actionLabel: 'Explore map',
      },
      inspiration: {
        eyebrow: 'Inspiration',
        title: 'Small ideas for your next easy escape',
        subtitle:
          'A gentle carousel adds motion to the page while still keeping the content readable.',
      },
      community: {
        eyebrow: 'Community',
        title: 'Stories that keep travel human',
        subtitle:
          'Short notes from the community make the homepage feel alive, warm and useful.',
        actionLabel: 'Open social',
      },
    },
    planner: {
      badge: 'In progress',
      title: 'Blue weekend in Beijing',
      description:
        'A soft mix of gallery light, slow brunch, and an evening river walk.',
      date: 'Sep 11 - Sep 18',
      travelers: '3 travelers',
    },
    spotlight: {
      tag: "Editor's soft pick",
      title: 'Chengdu for a quiet, glowing weekend',
      description:
        'Old streets, leafy corners and easy local flavor make this city feel both playful and grounding.',
      footer: 'See the route details',
    },
    companions: {
      luna: {
        role: 'Photo lover',
        requirement: 'Looking for a calm museum and cafe weekend in Chengdu.',
        tag: 'Soft trip',
      },
      milo: {
        role: 'Slow explorer',
        requirement: 'Planning a 3-day walk through old streets and river views.',
        tag: '3 days',
      },
      nina: {
        role: 'Food buddy',
        requirement: 'Would love someone to try local breakfast spots together.',
        tag: 'Foodie',
      },
    },
    destinations: {
      chengdu: {
        title: 'Chengdu',
        description: 'Leafy streets, panda energy and a slow, warm rhythm.',
        meta: '2 day reset',
      },
      qingdao: {
        title: 'Qingdao',
        description: 'Sea breeze, golden sunset and easy coastal walks.',
        meta: 'Weekend coast',
      },
      hangzhou: {
        title: 'Hangzhou',
        description: 'Quiet mornings by the lake and elegant tea houses.',
        meta: 'Gentle escape',
      },
    },
    inspirations: {
      route: {
        title: 'Blue Morning Route',
        description:
          'Start with a riverside walk, then drift into a local market.',
        period: 'This weekend',
        mood: 'Light & fresh',
      },
      cityBreak: {
        title: 'Warm City Break',
        description:
          'A soft balance of street food, bookstores and cozy corners.',
        period: '2 nights',
        mood: 'Comfort trip',
      },
      sea: {
        title: 'Sea Breeze Notes',
        description:
          'Slow down with a bright coastline and one simple backpack.',
        period: '3 days',
        mood: 'Calm mood',
      },
    },
    stories: {
      authorRole: 'Shared with warmth',
      story1: {
        title: 'A tiny guide to a softer Chengdu',
        content:
          'I followed shade, tea, and old alleys for one afternoon, and it became my favorite city memory this month.',
        role: 'Community note',
      },
      story2: {
        title: 'How I built a blue weekend plan',
        content:
          'I mixed one scenic stop, one local meal and one slow evening walk. The trip felt simple, but complete.',
        role: 'Trip journal',
      },
    },
    location: {
      loading: 'Locating...',
      retry: 'Enable location',
      error: 'Location unavailable',
      permissionTitle: 'Location Permission',
      permissionMessage:
        'PioneerUI needs your location to show your current city.',
      permissionAllow: 'Allow',
      permissionLater: 'Not now',
    },
  },
  picker: {
    dateRangeTitle: 'Select Date Range',
    confirm: 'Confirm',
  },
} as const;

export default en;

import {useMemo} from 'react';
import type {ImageSourcePropType} from 'react-native';
import {useTranslation} from '../../i18n';

export type QuickActionTone = 'blue' | 'warm' | 'deep' | 'soft';

export interface HomeQuickActionCopy {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tone: QuickActionTone;
}

export interface HomeCompanionItem {
  id: string;
  avatar: ImageSourcePropType;
  name: string;
  role: string;
  requirement: string;
  tag: string;
}

export interface HomeDestinationItem {
  id: string;
  image: ImageSourcePropType;
  title: string;
  description: string;
  meta: string;
}

export interface HomeInspirationItem {
  id: string;
  image: ImageSourcePropType;
  title: string;
  description: string;
  period: string;
  mood: string;
}

export interface HomeStoryItem {
  id: string;
  image: ImageSourcePropType;
  avatar: ImageSourcePropType;
  title: string;
  content: string;
  author: string;
  role: string;
  authorRole: string;
}

const heroImage = require('../../../assets/Image/BgImg/WechatIMG3598.jpeg');
const warmImage = require('../../../assets/Image/BgImg/WechatIMG3145.jpeg');
const coastImage = require('../../../assets/Image/BgImg/WechatIMG3152.jpeg');
const cityImage = require('../../../assets/Image/BgImg/WechatIMG3596.jpeg');
const portraitImage = require('../../../assets/Image/BgImg/WechatIMG3597.jpeg');

export const useHomeCopy = () => {
  const {t} = useTranslation();

  return useMemo(() => {
    const quickActions: HomeQuickActionCopy[] = [
      {
        id: 'quick-plan',
        title: t('home.quickActions.plan.title'),
        subtitle: t('home.quickActions.plan.subtitle'),
        icon: 'compass-outline',
        tone: 'blue',
      },
      {
        id: 'quick-map',
        title: t('home.quickActions.map.title'),
        subtitle: t('home.quickActions.map.subtitle'),
        icon: 'pin-outline',
        tone: 'soft',
      },
      {
        id: 'quick-buddy',
        title: t('home.quickActions.buddy.title'),
        subtitle: t('home.quickActions.buddy.subtitle'),
        icon: 'people-outline',
        tone: 'deep',
      },
      {
        id: 'quick-story',
        title: t('home.quickActions.story.title'),
        subtitle: t('home.quickActions.story.subtitle'),
        icon: 'message-circle-outline',
        tone: 'warm',
      },
    ];

    const companions: HomeCompanionItem[] = [
      {
        id: 'companion-1',
        avatar: portraitImage,
        name: 'Luna',
        role: t('home.companions.luna.role'),
        requirement: t('home.companions.luna.requirement'),
        tag: t('home.companions.luna.tag'),
      },
      {
        id: 'companion-2',
        avatar: heroImage,
        name: 'Milo',
        role: t('home.companions.milo.role'),
        requirement: t('home.companions.milo.requirement'),
        tag: t('home.companions.milo.tag'),
      },
      {
        id: 'companion-3',
        avatar: warmImage,
        name: 'Nina',
        role: t('home.companions.nina.role'),
        requirement: t('home.companions.nina.requirement'),
        tag: t('home.companions.nina.tag'),
      },
    ];

    const destinations: HomeDestinationItem[] = [
      {
        id: 'destination-1',
        image: heroImage,
        title: t('home.destinations.chengdu.title'),
        description: t('home.destinations.chengdu.description'),
        meta: t('home.destinations.chengdu.meta'),
      },
      {
        id: 'destination-2',
        image: cityImage,
        title: t('home.destinations.qingdao.title'),
        description: t('home.destinations.qingdao.description'),
        meta: t('home.destinations.qingdao.meta'),
      },
      {
        id: 'destination-3',
        image: coastImage,
        title: t('home.destinations.hangzhou.title'),
        description: t('home.destinations.hangzhou.description'),
        meta: t('home.destinations.hangzhou.meta'),
      },
    ];

    const inspirations: HomeInspirationItem[] = [
      {
        id: 'inspiration-1',
        image: heroImage,
        title: t('home.inspirations.route.title'),
        description: t('home.inspirations.route.description'),
        period: t('home.inspirations.route.period'),
        mood: t('home.inspirations.route.mood'),
      },
      {
        id: 'inspiration-2',
        image: warmImage,
        title: t('home.inspirations.cityBreak.title'),
        description: t('home.inspirations.cityBreak.description'),
        period: t('home.inspirations.cityBreak.period'),
        mood: t('home.inspirations.cityBreak.mood'),
      },
      {
        id: 'inspiration-3',
        image: coastImage,
        title: t('home.inspirations.sea.title'),
        description: t('home.inspirations.sea.description'),
        period: t('home.inspirations.sea.period'),
        mood: t('home.inspirations.sea.mood'),
      },
    ];

    const stories: HomeStoryItem[] = [
      {
        id: 'story-1',
        image: cityImage,
        avatar: portraitImage,
        title: t('home.stories.story1.title'),
        content: t('home.stories.story1.content'),
        author: 'Claire',
        role: t('home.stories.story1.role'),
        authorRole: t('home.stories.authorRole'),
      },
      {
        id: 'story-2',
        image: heroImage,
        avatar: warmImage,
        title: t('home.stories.story2.title'),
        content: t('home.stories.story2.content'),
        author: 'Ethan',
        role: t('home.stories.story2.role'),
        authorRole: t('home.stories.authorRole'),
      },
    ];

    return {
      heroImage,
      cityImage,
      quickActions,
      companions,
      destinations,
      inspirations,
      stories,
      hero: {
        eyebrow: t('home.hero.eyebrow'),
        title: t('home.hero.title'),
        subtitle: t('home.hero.subtitle'),
      },
      search: {
        label: t('home.search.label'),
        hint: t('home.search.hint'),
      },
      metrics: [
        {value: '12', label: t('home.metrics.savedSpots')},
        {value: '3', label: t('home.metrics.activePlans')},
        {value: '5', label: t('home.metrics.newStories')},
      ],
      sections: {
        quickStart: {
          eyebrow: t('home.sections.quickStart.eyebrow'),
          title: t('home.sections.quickStart.title'),
          subtitle: t('home.sections.quickStart.subtitle'),
        },
        planning: {
          eyebrow: t('home.sections.planning.eyebrow'),
          title: t('home.sections.planning.title'),
          subtitle: t('home.sections.planning.subtitle'),
          actionLabel: t('home.sections.planning.actionLabel'),
        },
        travelTogether: {
          eyebrow: t('home.sections.travelTogether.eyebrow'),
          title: t('home.sections.travelTogether.title'),
          subtitle: t('home.sections.travelTogether.subtitle'),
          actionLabel: t('home.sections.travelTogether.actionLabel'),
          moreLabel: t('home.sections.travelTogether.moreLabel'),
          moreCaption: t('home.sections.travelTogether.moreCaption'),
        },
        bluePicks: {
          eyebrow: t('home.sections.bluePicks.eyebrow'),
          title: t('home.sections.bluePicks.title'),
          subtitle: t('home.sections.bluePicks.subtitle'),
          actionLabel: t('home.sections.bluePicks.actionLabel'),
        },
        inspiration: {
          eyebrow: t('home.sections.inspiration.eyebrow'),
          title: t('home.sections.inspiration.title'),
          subtitle: t('home.sections.inspiration.subtitle'),
        },
        community: {
          eyebrow: t('home.sections.community.eyebrow'),
          title: t('home.sections.community.title'),
          subtitle: t('home.sections.community.subtitle'),
          actionLabel: t('home.sections.community.actionLabel'),
        },
      },
      planner: {
        badge: t('home.planner.badge'),
        title: t('home.planner.title'),
        description: t('home.planner.description'),
        date: t('home.planner.date'),
        travelers: t('home.planner.travelers'),
      },
      spotlight: {
        tag: t('home.spotlight.tag'),
        title: t('home.spotlight.title'),
        description: t('home.spotlight.description'),
        footer: t('home.spotlight.footer'),
      },
      location: {
        loading: t('home.location.loading'),
        retry: t('home.location.retry'),
        error: t('home.location.error'),
        permissionTitle: t('home.location.permissionTitle'),
        permissionMessage: t('home.location.permissionMessage'),
        permissionAllow: t('home.location.permissionAllow'),
        permissionLater: t('home.location.permissionLater'),
      },
    };
  }, [t]);
};

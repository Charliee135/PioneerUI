import type {
  ChatContextCard,
  ChatMessage,
  ConversationMeta,
  NotificationChatContext,
  PartnerChatRouteParams,
  PostChatContext,
} from './chatTypes';

export const bgImg = require('../../../../assets/Image/BgImg/WechatIMG3596.jpeg');
export const avatarImg = require('../../../../assets/Image/BgImg/WechatIMG3597.jpeg');

const createIsoTime = (minutesAgo: number) =>
  new Date(Date.now() - minutesAgo * 60 * 1000).toISOString();

export const defaultPartnerConversationMeta: ConversationMeta = {
  conversationId: 'demo-conversation-aaaa',
  peerId: 'partner-aaaa',
  peerName: 'Aaaa',
  peerAvatar: avatarImg,
  peerLocation: '北京',
  peerBio: 'Life is always full of surprises ✨',
  isOnline: true,
  lastActiveLabel: '刚刚在线',
  themeTag: '海风日记',
  tripStatus: '想找有趣旅伴',
  source: 'partnerDetail',
};

export const quickReplyTemplates = [
  '你好呀，最近有想去的地方吗？',
  '你的旅行计划我很感兴趣。',
  '周末有空一起聊聊路线吗？',
  '我也喜欢海边和日落。',
];

export const defaultChatMessages: ChatMessage[] = [
  {
    id: 'seed-1',
    text: '嗨，看到你也想找旅行搭子，就先来打个招呼。',
    createdAt: createIsoTime(42),
    sender: 'peer',
  },
  {
    id: 'seed-2',
    text: '你好呀，我最近在看澳大利亚的路线，感觉你的主页风格很对胃口。',
    createdAt: createIsoTime(36),
    sender: 'self',
    status: 'read',
  },
  {
    id: 'seed-3',
    text: '太巧了，我刚整理完一版轻松一点的海岸线行程，想找人一起商量节奏。',
    createdAt: createIsoTime(28),
    sender: 'peer',
  },
  {
    id: 'seed-4',
    text: '那我们可以先聊聊出发时间和预算，我比较偏向舒服一点的节奏。',
    createdAt: createIsoTime(21),
    sender: 'self',
    status: 'read',
  },
];

export const buildConversationMeta = (
  params?: PartnerChatRouteParams,
): ConversationMeta => {
  const conversationMeta = params?.conversationMeta ?? {};

  return {
    ...defaultPartnerConversationMeta,
    ...conversationMeta,
    source:
      params?.source ??
      conversationMeta.source ??
      defaultPartnerConversationMeta.source,
  };
};

const createPostContextCard = (postContext?: PostChatContext): ChatContextCard => ({
  title: '来自帖子私信',
  subtitle: postContext?.postTitle
    ? `你们正在围绕“${postContext.postTitle}”继续聊天`
    : '你们正在围绕一条旅行帖子继续聊天',
  tag: '帖子上下文',
  icon: 'file-text-outline',
  tone: 'warm',
});

const createNotificationContextCard = (
  notificationContext?: NotificationChatContext,
): ChatContextCard => ({
  title: '从消息提醒进入',
  subtitle:
    notificationContext?.preview ??
    '你是从消息通知回到会话的，重要内容会优先展示在这里。',
  tag: '通知回流',
  icon: 'bell-outline',
  tone: 'soft',
});

export const createChatContextCard = (
  params?: PartnerChatRouteParams,
): ChatContextCard => {
  if (params?.source === 'post') {
    return createPostContextCard(params.postContext);
  }

  if (params?.source === 'notification') {
    return createNotificationContextCard(params.notificationContext);
  }

  return {
    title: '从旅伴主页发起聊天',
    subtitle: '先从轻松的话题开始，更容易让对话自然升温。',
    tag: '旅伴主页',
    icon: 'heart-outline',
    tone: 'primary',
  };
};

export const buildInitialMessages = (
  params?: PartnerChatRouteParams,
): ChatMessage[] => {
  if (params?.initialMessages?.length) {
    return params.initialMessages;
  }

  const baseMessages = [...defaultChatMessages];

  if (params?.source === 'post' && params.postContext?.postTitle) {
    baseMessages.unshift({
      id: 'seed-post-entry',
      text: `我刚看到你发的“${params.postContext.postTitle}”，感觉路线很有趣。`,
      createdAt: createIsoTime(55),
      sender: 'peer',
    });
  }

  if (params?.source === 'notification' && params.notificationContext?.preview) {
    baseMessages.push({
      id: 'seed-notification-preview',
      text: params.notificationContext.preview,
      createdAt: createIsoTime(8),
      sender: 'peer',
    });
  }

  return baseMessages;
};

export const buildPartnerChatRouteParams = (
  params?: PartnerChatRouteParams,
): PartnerChatRouteParams => ({
  ...params,
  conversationMeta: {
    ...defaultPartnerConversationMeta,
    ...(params?.conversationMeta ?? {}),
  },
  source:
    params?.source ??
    params?.conversationMeta?.source ??
    defaultPartnerConversationMeta.source,
});

export const buildDetailChatParams = (
  conversationMeta?: Partial<ConversationMeta>,
): PartnerChatRouteParams =>
  buildPartnerChatRouteParams({
    source: 'partnerDetail',
    conversationMeta,
  });

export const buildPostChatParams = (
  postContext: PostChatContext,
  conversationMeta?: Partial<ConversationMeta>,
): PartnerChatRouteParams =>
  buildPartnerChatRouteParams({
    source: 'post',
    postContext,
    conversationMeta,
  });

export const buildNotificationChatParams = (
  notificationContext: NotificationChatContext,
  conversationMeta?: Partial<ConversationMeta>,
): PartnerChatRouteParams =>
  buildPartnerChatRouteParams({
    source: 'notification',
    notificationContext,
    conversationMeta,
  });

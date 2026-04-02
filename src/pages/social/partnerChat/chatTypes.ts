import type {ImageSourcePropType} from 'react-native';

export type ChatEntrySource = 'partnerDetail' | 'notification' | 'post';

export type MessageSender = 'self' | 'peer';

export type DeliveryStatus =
  | 'sending'
  | 'sent'
  | 'delivered'
  | 'read'
  | 'failed';

export interface ChatMessage {
  id: string;
  text: string;
  createdAt: string;
  sender: MessageSender;
  status?: DeliveryStatus;
}

export interface ConversationMeta {
  conversationId: string;
  peerId: string;
  peerName: string;
  peerAvatar: ImageSourcePropType;
  peerLocation: string;
  peerBio: string;
  isOnline: boolean;
  lastActiveLabel: string;
  themeTag: string;
  tripStatus: string;
  source: ChatEntrySource;
}

export interface PostChatContext {
  postId?: string;
  postTitle?: string;
}

export interface NotificationChatContext {
  trigger: 'newMessage' | 'reply' | 'mention';
  preview?: string;
}

export interface PartnerChatRouteParams {
  source?: ChatEntrySource;
  conversationMeta?: Partial<ConversationMeta>;
  initialMessages?: ChatMessage[];
  postContext?: PostChatContext;
  notificationContext?: NotificationChatContext;
}

export interface ChatContextCard {
  title: string;
  subtitle: string;
  tag: string;
  icon: string;
  tone: 'primary' | 'warm' | 'soft';
}

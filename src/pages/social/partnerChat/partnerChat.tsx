import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {styles} from '../styles/partnerChatStyle';
import {Icon} from '@ui-kitten/components';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  buildConversationMeta,
  buildInitialMessages,
  createChatContextCard,
  quickReplyTemplates,
} from './chatMockData';
import type {
  ChatMessage,
  ChatContextCard,
  DeliveryStatus,
  PartnerChatRouteParams,
} from './chatTypes';

type ChatRenderItem =
  | {
      id: string;
      type: 'time';
      label: string;
    }
  | {
      id: string;
      type: 'message';
      message: ChatMessage;
    };

const MESSAGE_GROUP_GAP = 20 * 60 * 1000;

const formatClock = (isoTime: string) =>
  new Date(isoTime).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  });

const formatDividerLabel = (isoTime: string) => {
  const messageDate = new Date(isoTime);
  const now = new Date();
  const isToday = messageDate.toDateString() === now.toDateString();

  if (isToday) {
    return `今天 ${formatClock(isoTime)}`;
  }

  return `${messageDate.getMonth() + 1}月${messageDate.getDate()}日 ${formatClock(
    isoTime,
  )}`;
};

const buildChatRenderItems = (messages: ChatMessage[]): ChatRenderItem[] => {
  return messages.reduce<ChatRenderItem[]>((items, message, index) => {
    const previousMessage = messages[index - 1];
    const shouldShowDivider =
      !previousMessage ||
      new Date(message.createdAt).getTime() -
        new Date(previousMessage.createdAt).getTime() >
        MESSAGE_GROUP_GAP ||
      new Date(message.createdAt).toDateString() !==
        new Date(previousMessage.createdAt).toDateString();

    if (shouldShowDivider) {
      items.push({
        id: `divider-${message.id}`,
        type: 'time',
        label: formatDividerLabel(message.createdAt),
      });
    }

    items.push({
      id: message.id,
      type: 'message',
      message,
    });

    return items;
  }, []);
};

const getStatusText = (status?: DeliveryStatus) => {
  switch (status) {
    case 'sending':
      return '发送中';
    case 'sent':
      return '已发送';
    case 'delivered':
      return '已送达';
    case 'read':
      return '已读';
    case 'failed':
      return '发送失败';
    default:
      return '';
  }
};

const buildAutoReply = (input: string) => {
  if (input.includes('预算')) {
    return '预算上我更倾向舒服一点，住得顺手最重要，路线可以慢一点。';
  }

  if (input.includes('时间') || input.includes('周末')) {
    return '时间我比较灵活，周末或者小长假都可以细聊一下。';
  }

  if (input.includes('路线') || input.includes('计划')) {
    return '路线我可以把我整理的版本发你，我们一起再删减成更轻松的节奏。';
  }

  return '收到啦，我也觉得这件事可以继续往下聊，我们慢慢把计划拼完整。';
};

export const PartnerChat = ({navigation, route}): React.ReactElement => {
  const routeParams = route?.params as PartnerChatRouteParams | undefined;
  const conversationMeta = useMemo(
    () => buildConversationMeta(routeParams),
    [routeParams],
  );
  const contextCard = useMemo<ChatContextCard>(
    () => createChatContextCard(routeParams),
    [routeParams],
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildInitialMessages(routeParams),
  );
  const [inputText, setInputText] = useState('');
  const [isPeerTyping, setIsPeerTyping] = useState(false);
  const listRef = useRef<FlatList<ChatRenderItem>>(null);
  const timeoutsRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const renderItems = useMemo(() => buildChatRenderItems(messages), [messages]);

  const scheduleTimeout = (callback: () => void, delay: number) => {
    const timer = setTimeout(callback, delay);
    timeoutsRef.current.push(timer);
  };

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToEnd({animated: true});
    }, 80);

    return () => clearTimeout(timer);
  }, [renderItems, isPeerTyping]);

  const updateMessageStatus = (messageId: string, status: DeliveryStatus) => {
    setMessages(prevMessages =>
      prevMessages.map(message =>
        message.id === messageId ? {...message, status} : message,
      ),
    );
  };

  const sendMessage = (presetText?: string) => {
    const nextText = (presetText ?? inputText).trim();

    if (!nextText) {
      return;
    }

    const messageId = `${Date.now()}`;
    const newMessage: ChatMessage = {
      id: messageId,
      text: nextText,
      createdAt: new Date().toISOString(),
      sender: 'self',
      status: 'sending',
    };

    // 这里先把消息插入列表，再异步推进状态，让页面保留真实聊天的节奏感。
    setMessages(prevMessages => [...prevMessages, newMessage]);
    setInputText('');
    setIsPeerTyping(false);

    scheduleTimeout(() => updateMessageStatus(messageId, 'sent'), 400);
    scheduleTimeout(() => updateMessageStatus(messageId, 'delivered'), 900);
    scheduleTimeout(() => updateMessageStatus(messageId, 'read'), 1600);

    scheduleTimeout(() => {
      setIsPeerTyping(true);
    }, 1200);

    scheduleTimeout(() => {
      setIsPeerTyping(false);
      setMessages(prevMessages => [
        ...prevMessages,
        {
          id: `${Date.now()}-reply`,
          text: buildAutoReply(nextText),
          createdAt: new Date().toISOString(),
          sender: 'peer',
        },
      ]);
    }, 2500);
  };

  const renderContextCard = () => {
    const toneStyle =
      contextCard.tone === 'warm'
        ? styles.contextCardWarm
        : contextCard.tone === 'soft'
          ? styles.contextCardSoft
          : null;

    return (
      <View style={[styles.contextCard, toneStyle]}>
        <View style={styles.contextIconWrap}>
          <Icon
            name={contextCard.icon}
            width={20}
            height={20}
            fill="#1F2937"
          />
        </View>
        <View style={styles.contextContent}>
          <Text style={styles.contextTitle}>{contextCard.title}</Text>
          <Text style={styles.contextSubtitle}>{contextCard.subtitle}</Text>
          <View style={styles.contextTag}>
            <Text style={styles.contextTagText}>{contextCard.tag}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderMessageItem = ({item}: {item: ChatRenderItem}) => {
    if (item.type === 'time') {
      return (
        <View style={styles.timeDivider}>
          <Text style={styles.timeDividerText}>{item.label}</Text>
        </View>
      );
    }

    const isSelf = item.message.sender === 'self';

    return (
      <View style={[styles.messageRow, isSelf ? styles.selfRow : styles.peerRow]}>
        {!isSelf ? (
          <Image source={conversationMeta.peerAvatar} style={styles.messageAvatar} />
        ) : null}
        <View style={styles.bubbleColumn}>
          <View
            style={[
              styles.bubble,
              isSelf ? styles.selfBubble : styles.peerBubble,
            ]}>
            <Text style={isSelf ? styles.selfMessageText : styles.peerMessageText}>
              {item.message.text}
            </Text>
            <View
              style={[
                styles.bubbleMeta,
                isSelf ? styles.selfBubbleMeta : null,
              ]}>
              <Text
                style={[
                  styles.messageTime,
                  isSelf ? styles.selfMessageTime : null,
                ]}>
                {formatClock(item.message.createdAt)}
              </Text>
              {isSelf && item.message.status ? (
                <Text style={styles.messageStatus}>
                  {getStatusText(item.message.status)}
                </Text>
              ) : null}
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView edges={[]} style={styles.container}>
      <View style={styles.heroGradient}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 6 : 0}>
          <View style={styles.headerCard}>
            <TouchableOpacity
              style={styles.backButton}
              activeOpacity={0.85}
              onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-ios-back-outline"
                width={24}
                height={24}
                fill="#1D4ED8"
              />
            </TouchableOpacity>

            <View style={styles.headerCenter}>
              <View style={styles.avatarWrapper}>
                <Image source={conversationMeta.peerAvatar} style={styles.avatar} />
                {conversationMeta.isOnline ? <View style={styles.onlineDot} /> : null}
              </View>

              <View style={styles.headerInfo}>
                <View style={styles.userNameRow}>
                  <Text style={styles.userName}>{conversationMeta.peerName}</Text>
                  <View style={styles.sourcePill}>
                    <Text style={styles.sourcePillText}>
                      {conversationMeta.source === 'post'
                        ? '帖子私信'
                        : conversationMeta.source === 'notification'
                          ? '消息回流'
                          : '旅伴聊天'}
                    </Text>
                  </View>
                </View>

                <View style={styles.userSubline}>
                  <Icon
                    name={conversationMeta.isOnline ? 'radio-button-on' : 'clock-outline'}
                    width={14}
                    height={14}
                    fill={conversationMeta.isOnline ? '#22C55E' : '#9CA3AF'}
                  />
                  <Text style={styles.userSublineText}>
                    {conversationMeta.isOnline
                      ? '在线，通常 1 分钟内回复'
                      : conversationMeta.lastActiveLabel}
                  </Text>
                </View>

                <View style={styles.userSubline}>
                  <Icon
                    name="pin-outline"
                    width={14}
                    height={14}
                    fill="#6B7280"
                  />
                  <Text style={styles.userSublineText}>
                    {conversationMeta.peerLocation}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.headerAction} activeOpacity={0.85}>
              <Icon
                name="more-horizontal"
                width={22}
                height={22}
                fill="#6B7280"
              />
            </TouchableOpacity>
          </View>

          <FlatList
            ref={listRef}
            data={renderItems}
            renderItem={renderMessageItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <>
                <View style={styles.introCard}>
                  <Text style={styles.introTitle}>慢一点，聊天也可以很有温度</Text>
                  <Text style={styles.introText}>
                    这个页面已经按实时聊天的状态流组织好了，后续接入真实实时服务时，
                    可以直接替换消息来源，不需要重做界面。
                  </Text>
                  <View style={styles.introBadges}>
                    <View style={styles.introBadge}>
                      <Icon
                        name="flash-outline"
                        width={14}
                        height={14}
                        fill="#3B82F6"
                      />
                      <Text style={styles.introBadgeText}>实时状态预留</Text>
                    </View>
                    <View style={[styles.introBadge, styles.introBadgeWarm]}>
                      <Icon
                        name="heart-outline"
                        width={14}
                        height={14}
                        fill="#D97706"
                      />
                      <Text
                        style={[
                          styles.introBadgeText,
                          styles.introBadgeTextWarm,
                        ]}>
                        {conversationMeta.themeTag}
                      </Text>
                    </View>
                  </View>
                </View>

                {renderContextCard()}

                <View style={styles.quickReplySection}>
                  <Text style={styles.quickReplyTitle}>可以先从这些轻松话题开始</Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{paddingRight: 6}}>
                    {quickReplyTemplates.map(reply => (
                      <TouchableOpacity
                        key={reply}
                        style={styles.quickReplyChip}
                        activeOpacity={0.85}
                        onPress={() => setInputText(reply)}>
                        <Text style={styles.quickReplyChipText}>{reply}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </>
            }
            ListFooterComponent={
              isPeerTyping ? (
                <View style={styles.typingRow}>
                  <Image
                    source={conversationMeta.peerAvatar}
                    style={styles.messageAvatar}
                  />
                  <View style={styles.typingBubble}>
                    <View style={styles.typingDots}>
                      <View style={styles.typingDot} />
                      <View style={styles.typingDot} />
                      <View style={styles.typingDot} />
                    </View>
                  </View>
                </View>
              ) : null
            }
          />

          <View style={styles.composerShell}>
            <View style={styles.composerCard}>
              <TouchableOpacity style={styles.composerToolButton} activeOpacity={0.85}>
                <Icon
                  name="smiling-face-outline"
                  width={20}
                  height={20}
                  fill="#3B82F6"
                />
              </TouchableOpacity>

              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={inputText}
                  onChangeText={setInputText}
                  placeholder="说点温柔又具体的话，会更容易开启一段好聊天"
                  placeholderTextColor="#9CA3AF"
                  multiline
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.sendButton,
                  !inputText.trim() ? styles.sendButtonDisabled : null,
                ]}
                activeOpacity={0.85}
                disabled={!inputText.trim()}
                onPress={() => sendMessage()}>
                <Icon
                  name="paper-plane-outline"
                  width={20}
                  height={20}
                  fill="#374151"
                />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

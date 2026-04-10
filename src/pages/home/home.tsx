import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {Icon} from '@ui-kitten/components';
import {getTabScreenBottomSpacing} from '../../navigation/tab-bar-layout';
import {ActionCard} from './components/action-card';
import {CompanionCard} from './components/companion-card';
import {DestinationCard} from './components/destination-card';
import {SectionHeader} from './components/section-header';
import {StoryCard} from './components/story-card';
import {
  type HomeInspirationItem,
  useHomeCopy,
} from './copy';
import {useCurrentCity} from './use-current-city';
import {CAROUSEL_INTERVAL, styles} from './styles/homeStyle';
const HOME_BOTTOM_SECTION_BREATHING_ROOM = 54;

export const Home = ({navigation}: any): React.ReactElement => {
  const insets = useSafeAreaInsets();
  const copy = useHomeCopy();
  const {cityName, canRequestPermission, refreshLocation} = useCurrentCity();
  const [currentInspirationIndex, setCurrentInspirationIndex] = useState(0);
  const inspirationListRef = useRef<FlatList<HomeInspirationItem> | null>(null);
  const currentIndexRef = useRef(0);
  const bottomContentInset =
    getTabScreenBottomSpacing(insets.bottom) + HOME_BOTTOM_SECTION_BREATHING_ROOM;

  const quickActionPressMap = {
    'quick-plan': () => navigation.getParent()?.navigate('main'),
    'quick-map': () => navigation.navigate('map'),
    'quick-buddy': () => navigation.navigate('social'),
    'quick-story': () => navigation.navigate('socialPost'),
  };

  useEffect(() => {
    // 轮播索引通过 ref 持有，避免 interval 依赖 state 后频繁重新创建。
    const interval = setInterval(() => {
      const nextIndex = (currentIndexRef.current + 1) % copy.inspirations.length;
      inspirationListRef.current?.scrollToOffset({
        offset: nextIndex * CAROUSEL_INTERVAL,
        animated: true,
      });
      currentIndexRef.current = nextIndex;
      setCurrentInspirationIndex(nextIndex);
    }, 3600);

    return () => clearInterval(interval);
  }, [copy.inspirations.length]);

  const handleCarouselScrollEnd = (offsetX: number) => {
    const nextIndex = Math.round(offsetX / CAROUSEL_INTERVAL);
    currentIndexRef.current = nextIndex;
    setCurrentInspirationIndex(nextIndex);
  };

  const renderInspirationCard = ({
    item,
  }: {
    item: HomeInspirationItem;
  }): React.ReactElement => (
    <TouchableOpacity
      activeOpacity={0.92}
      style={styles.inspirationCard}
      onPress={() => navigation.navigate('map')}>
      <ImageBackground
        source={item.image}
        imageStyle={styles.inspirationImage}
        style={styles.inspirationImage}>
        <View style={styles.inspirationOverlay}>
          <View style={styles.inspirationMetaRow}>
            <View style={styles.inspirationMetaPill}>
              <Text style={styles.inspirationMetaText}>{item.period}</Text>
            </View>
            <View style={styles.inspirationWarmPill}>
              <Text style={styles.inspirationWarmPillText}>{item.mood}</Text>
            </View>
          </View>
          <Text style={styles.inspirationTitle}>{item.title}</Text>
          <Text style={styles.inspirationDescription}>{item.description}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={[]} >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainer,
          {paddingBottom: bottomContentInset},
        ]}
        showsVerticalScrollIndicator={false}>
        {/* 顶部是主要入口。 */}
        <ImageBackground
          source={copy.heroImage}
          resizeMode="cover"
          imageStyle={styles.heroImage}
          style={styles.heroCard}>
          <View style={styles.heroOverlay}>
            <View style={styles.heroTopRow}>
              <TouchableOpacity
                activeOpacity={0.86}
                style={styles.locationChip}
                onPress={() => {
                  if (canRequestPermission) {
                    void refreshLocation();
                  }
                }}>
                <Icon
                  name="pin-outline"
                  width={16}
                  height={16}
                  fill="#EAF2FF"
                />
                <Text
                  style={[
                    styles.locationText,
                    canRequestPermission && styles.locationActionText,
                  ]}>
                  {cityName}
                </Text>
              </TouchableOpacity>
              <View style={styles.heroActionGroup}>
                <TouchableOpacity activeOpacity={0.86} style={styles.heroIconButton}>
                  <Icon
                    name="message-circle-outline"
                    width={18}
                    height={18}
                    fill="#F6FAFF"
                  />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.86} style={styles.heroIconButton}>
                  <Icon name="person-outline" width={18} height={18} fill="#F6FAFF" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroEyebrow}>{copy.hero.eyebrow}</Text>
              <Text style={styles.heroTitle}>{copy.hero.title}</Text>
              <Text style={styles.heroSubtitle}>{copy.hero.subtitle}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.searchCard}
              onPress={() => navigation.getParent()?.navigate('main')}>
              <View style={styles.searchIconWrap}>
                <Icon name="search-outline" width={18} height={18} fill="#2D63D6" />
              </View>
              <View style={styles.searchTextWrap}>
                <Text style={styles.searchLabel}>{copy.search.label}</Text>
                <Text style={styles.searchHint}>{copy.search.hint}</Text>
              </View>
              <Icon
                name="arrowhead-right-outline"
                width={18}
                height={18}
                fill="#6C86AD"
              />
            </TouchableOpacity>

            <View style={styles.heroMetricsRow}>
              {copy.metrics.map(item => (
                <View key={item.label} style={styles.metricPill}>
                  <Text style={styles.metricValue}>{item.value}</Text>
                  <Text style={styles.metricLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </ImageBackground>

        <View style={styles.mainContent}>
          <SectionHeader
            eyebrow={copy.sections.quickStart.eyebrow}
            title={copy.sections.quickStart.title}
            subtitle={copy.sections.quickStart.subtitle}
          />

          <View style={styles.quickActionGrid}>
            {copy.quickActions.map(item => (
              <ActionCard
                key={item.id}
                title={item.title}
                subtitle={item.subtitle}
                icon={item.icon}
                tone={item.tone}
                onPress={quickActionPressMap[item.id]}
              />
            ))}
          </View>

          <View style={styles.sectionSpacing}>
            <SectionHeader
              eyebrow={copy.sections.planning.eyebrow}
              title={copy.sections.planning.title}
              subtitle={copy.sections.planning.subtitle}
              actionLabel={copy.sections.planning.actionLabel}
              onPress={() => navigation.getParent()?.navigate('main')}
            />

            <TouchableOpacity
              activeOpacity={0.94}
              style={styles.plannerCard}
              onPress={() => navigation.getParent()?.navigate('main')}>
              <View style={styles.plannerTextBlock}>
                <View style={styles.plannerBadge}>
                  <Text style={styles.plannerBadgeText}>{copy.planner.badge}</Text>
                </View>
                <Text style={styles.plannerTitle}>{copy.planner.title}</Text>
                <Text style={styles.plannerDescription}>
                  {copy.planner.description}
                </Text>
                <View style={styles.plannerMetaRow}>
                  <View style={styles.plannerMetaPill}>
                    <Icon
                      name="calendar-outline"
                      width={16}
                      height={16}
                      fill="#2B63D3"
                    />
                    <Text style={styles.plannerMetaText}>{copy.planner.date}</Text>
                  </View>
                  <View style={styles.plannerMetaPill}>
                    <Icon
                      name="people-outline"
                      width={16}
                      height={16}
                      fill="#2B63D3"
                    />
                    <Text style={styles.plannerMetaText}>{copy.planner.travelers}</Text>
                  </View>
                </View>
              </View>
              <ImageBackground
                source={copy.cityImage}
                imageStyle={styles.plannerImage}
                style={styles.plannerImage}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.sectionSpacing}>
            <SectionHeader
              eyebrow={copy.sections.travelTogether.eyebrow}
              title={copy.sections.travelTogether.title}
              subtitle={copy.sections.travelTogether.subtitle}
              actionLabel={copy.sections.travelTogether.actionLabel}
              onPress={() => navigation.navigate('social')}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalListContent}>
              {copy.companions.map(item => (
                <CompanionCard key={item.id} item={item} />
              ))}
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.moreCompanionCard}
                onPress={() => navigation.navigate('social')}>
                <Text style={styles.moreCompanionText}>
                  {copy.sections.travelTogether.moreLabel}
                </Text>
                <Text style={styles.moreCompanionCaption}>
                  {copy.sections.travelTogether.moreCaption}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          <View style={styles.sectionSpacing}>
            <SectionHeader
              eyebrow={copy.sections.bluePicks.eyebrow}
              title={copy.sections.bluePicks.title}
              subtitle={copy.sections.bluePicks.subtitle}
              actionLabel={copy.sections.bluePicks.actionLabel}
              onPress={() => navigation.navigate('map')}
            />

            <TouchableOpacity
              activeOpacity={0.93}
              style={styles.spotlightCard}
              onPress={() => navigation.navigate('map')}>
              <ImageBackground
                source={copy.heroImage}
                imageStyle={styles.spotlightImage}
                style={styles.spotlightImage}>
                <View style={styles.spotlightOverlay}>
                  <View style={styles.spotlightTag}>
                    <Text style={styles.spotlightTagText}>{copy.spotlight.tag}</Text>
                  </View>
                  <Text style={styles.spotlightTitle}>{copy.spotlight.title}</Text>
                  <Text style={styles.spotlightDescription}>
                    {copy.spotlight.description}
                  </Text>
                  <View style={styles.spotlightFooter}>
                    <Text style={styles.spotlightFooterText}>{copy.spotlight.footer}</Text>
                    <Icon
                      name="arrowhead-right-outline"
                      width={18}
                      height={18}
                      fill="#F5F9FF"
                    />
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity>

            <View style={styles.destinationGrid}>
              {copy.destinations.map(item => (
                <DestinationCard
                  key={item.id}
                  item={item}
                  onPress={() => navigation.navigate('map')}
                />
              ))}
            </View>
          </View>

          <View style={styles.sectionSpacing}>
            <SectionHeader
              eyebrow={copy.sections.inspiration.eyebrow}
              title={copy.sections.inspiration.title}
              subtitle={copy.sections.inspiration.subtitle}
            />

            <FlatList
              ref={inspirationListRef}
              data={copy.inspirations}
              renderItem={renderInspirationCard}
              horizontal
              snapToInterval={CAROUSEL_INTERVAL}
              decelerationRate="fast"
              snapToAlignment="start"
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselListContent}
              keyExtractor={item => item.id}
              onMomentumScrollEnd={event =>
                handleCarouselScrollEnd(event.nativeEvent.contentOffset.x)
              }
              getItemLayout={(_, index) => ({
                length: CAROUSEL_INTERVAL,
                offset: CAROUSEL_INTERVAL * index,
                index,
              })}
            />

            <View style={styles.paginationRow}>
              {copy.inspirations.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.paginationDot,
                    index === currentInspirationIndex && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.bottomSectionSpacing}>
            <SectionHeader
              eyebrow={copy.sections.community.eyebrow}
              title={copy.sections.community.title}
              subtitle={copy.sections.community.subtitle}
              actionLabel={copy.sections.community.actionLabel}
              onPress={() => navigation.navigate('socialPost')}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalListContent}>
              {copy.stories.map(item => (
                <StoryCard
                  key={item.id}
                  item={item}
                  onPress={() => navigation.navigate('socialPost')}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

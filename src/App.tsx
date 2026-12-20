/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useMemo, useState} from 'react';
import {AdSlot} from './components/AdSlot';
import {ArticleModal} from './components/ArticleModal';
import {ReaderComment} from './components/CommentsSection';
import {ConsentBanner} from './components/ConsentBanner';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {HighlightsSection} from './components/HighlightsSection';
import {MatchModal} from './components/MatchModal';
import {PolicyModal, PolicyPage} from './components/PolicyModal';
import {SavedView} from './components/SavedView';
import {ScheduleSection} from './components/ScheduleSection';
import {ScoreboardStrip} from './components/ScoreboardStrip';
import {SearchModal} from './components/SearchModal';
import {
  ConnectedSocialAccount,
  SocialConnectSection,
  SocialPlatformId,
} from './components/SocialConnectSection';
import {StandingsSection} from './components/StandingsSection';
import {StoriesSection} from './components/StoriesSection';
import {VideoHighlightModal} from './components/VideoHighlightModal';
import {
  ARTICLES,
  HIGHLIGHTS,
  MATCHES,
  SCHEDULE_FIXTURES,
} from './data/sportsData';
import {
  ArticleItem,
  HighlightVideo,
  MatchItem,
  NavSection,
  SportCategory,
} from './types/sports';

type ConsentMode = 'personalized' | 'non-personalized' | 'unset';

const STORAGE_KEYS = {
  savedArticles: 'sports_check_saved_articles',
  trackedFixtures: 'sports_check_tracked_fixtures',
  adConsent: 'sports_check_ad_consent',
  socialAccounts: 'sports_check_social_accounts',
  following: 'sports_check_following',
  likes: 'sports_check_likes',
  comments: 'sports_check_comments',
};

const BASE_FOLLOWERS = 12840;

const INITIAL_LIKE_COUNTS: Record<string, number> = {
  'art-london-rain-derby': 142,
  'art-nba-spacing-shift': 89,
  'art-clay-serve-science': 64,
  'art-f1-dusk-aero': 117,
  'art-tactical-press-traps': 73,
  'art-sprint-biomechanics': 58,
  'vid-ars-liv': 318,
  'vid-bos-den': 196,
  'vid-alc-sin': 124,
  'vid-f1-pole': 285,
  'vid-mci-tot': 171,
  'vid-track-100m': 93,
  'm-ars-liv': 210,
  'm-bos-den': 134,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function readConsent(): ConsentMode {
  try {
    const value = window.localStorage.getItem(STORAGE_KEYS.adConsent);
    if (value === 'personalized' || value === 'non-personalized') return value;
    return 'unset';
  } catch {
    return 'unset';
  }
}

function advanceLiveClock(clock: string, sport: MatchItem['sport']): string {
  if (sport === 'Football') {
    const num = parseInt(clock.replace("'", ''), 10);
    if (!Number.isNaN(num) && num < 90) {
      return `${num + 1}'`;
    }
    return "90+1'";
  }
  if (sport === 'Basketball') {
    const match = /^Q(\d)\s+(\d{2}):(\d{2})$/.exec(clock);
    if (match) {
      const q = Number(match[1]);
      let total = Number(match[2]) * 60 + Number(match[3]) - 15;
      if (total < 0) total = 0;
      const m = Math.floor(total / 60);
      const s = total % 60;
      return `Q${q} ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }
  return clock;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('scores');
  const [scoreSport, setScoreSport] = useState<SportCategory>('All');
  const [storySport, setStorySport] = useState<SportCategory>('All');

  const [liveMatches, setLiveMatches] = useState<MatchItem[]>(MATCHES);
  const [lastUpdated, setLastUpdated] = useState<string>(() =>
    typeof window !== 'undefined' ? formatTimeNow() : '12:00'
  );

  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<HighlightVideo | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyPage>(null);

  const [savedArticleIds, setSavedArticleIds] = useState<string[]>(() =>
    typeof window !== 'undefined'
      ? readJson<string[]>(STORAGE_KEYS.savedArticles, [])
      : []
  );
  const [trackedFixtureIds, setTrackedFixtureIds] = useState<string[]>(() =>
    typeof window !== 'undefined'
      ? readJson<string[]>(STORAGE_KEYS.trackedFixtures, [])
      : []
  );
  const [connectedAccounts, setConnectedAccounts] = useState<
    ConnectedSocialAccount[]
  >(() =>
    typeof window !== 'undefined'
      ? readJson<ConnectedSocialAccount[]>(STORAGE_KEYS.socialAccounts, [])
      : []
  );
  const [following, setFollowing] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? readJson<boolean>(STORAGE_KEYS.following, false)
      : false
  );
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    typeof window !== 'undefined'
      ? readJson<string[]>(STORAGE_KEYS.likes, [])
      : []
  );
  const [comments, setComments] = useState<ReaderComment[]>(() =>
    typeof window !== 'undefined'
      ? readJson<ReaderComment[]>(STORAGE_KEYS.comments, [])
      : []
  );
  const [consentMode, setConsentMode] = useState<ConsentMode>(() =>
    typeof window !== 'undefined' ? readConsent() : 'unset'
  );
  const [consentBannerForced, setConsentBannerForced] = useState(false);

  // Subtle live match clock updates every 60s for active fixtures
  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveMatches((prev) =>
        prev.map((m) =>
          m.status === 'LIVE'
            ? {...m, clock: advanceLiveClock(m.clock, m.sport)}
            : m
        )
      );
      setLastUpdated(formatTimeNow());
    }, 60000);
    return () => window.clearInterval(interval);
  }, []);

  // Persist user preferences and engagement state
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.savedArticles,
        JSON.stringify(savedArticleIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedArticleIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.trackedFixtures,
        JSON.stringify(trackedFixtureIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [trackedFixtureIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.socialAccounts,
        JSON.stringify(connectedAccounts)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [connectedAccounts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.following, JSON.stringify(following));
    } catch {
      // Ignore storage quota errors
    }
  }, [following]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.likes, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Dynamically sync canonical & OpenGraph URL for Google indexing
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const leadArticle = useMemo(
    () => ARTICLES.find((a) => a.featured) || ARTICLES[0],
    []
  );

  const sideArticles = useMemo(
    () => ARTICLES.filter((a) => a.id !== leadArticle.id).slice(0, 3),
    [leadArticle.id]
  );

  const savedArticles = useMemo(
    () => ARTICLES.filter((a) => savedArticleIds.includes(a.id)),
    [savedArticleIds]
  );

  const trackedFixtures = useMemo(
    () => SCHEDULE_FIXTURES.filter((f) => trackedFixtureIds.includes(f.id)),
    [trackedFixtureIds]
  );

  const handleRefreshScores = () => {
    setLastUpdated(formatTimeNow());
  };

  const handleToggleSaveArticle = (id: string) => {
    setSavedArticleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleTrackFixture = (id: string) => {
    setTrackedFixtureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleLike = (targetId: string) => {
    setLikedIds((prev) =>
      prev.includes(targetId)
        ? prev.filter((item) => item !== targetId)
        : [...prev, targetId]
    );
  };

  const getLikeCount = (targetId: string) => {
    const base = INITIAL_LIKE_COUNTS[targetId] ?? 18;
    return likedIds.includes(targetId) ? base + 1 : base;
  };

  const handleAddComment = (targetId: string, author: string, body: string) => {
    const newComment: ReaderComment = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      targetId,
      author,
      body,
      createdAt: formatTimeNow(),
      likes: 0,
      likedByMe: false,
    };
    setComments((prev) => [newComment, ...prev]);
  };

  const handleToggleCommentLike = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        const nextLiked = !c.likedByMe;
        return {
          ...c,
          likedByMe: nextLiked,
          likes: Math.max(0, c.likes + (nextLiked ? 1 : -1)),
        };
      })
    );
  };

  const handleDeleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const handleConnectSocial = (account: ConnectedSocialAccount) => {
    setConnectedAccounts((prev) => {
      const rest = prev.filter((a) => a.id !== account.id);
      return [...rest, account];
    });
  };

  const handleDisconnectSocial = (id: SocialPlatformId) => {
    setConnectedAccounts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleConsentChoice = (mode: 'personalized' | 'non-personalized') => {
    setConsentMode(mode);
    setConsentBannerForced(false);
    try {
      window.localStorage.setItem(STORAGE_KEYS.adConsent, mode);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToElement = (elementId: string) => {
    if (activeSection === 'saved') {
      setActiveSection('scores');
      window.setTimeout(() => {
        document.getElementById(elementId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
      return;
    }
    document.getElementById(elementId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    if (section === 'saved') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    window.setTimeout(() => {
      if (section === 'scores') {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 30);
  };

  const handlePlayHighlightByMatchId = (matchId: string) => {
    const found = HIGHLIGHTS.find((v) => v.relatedMatchId === matchId) || HIGHLIGHTS[0];
    setSelectedMatch(null);
    setSelectedVideo(found);
  };

  const handleOpenMatchById = (matchId: string) => {
    const found = liveMatches.find((m) => m.id === matchId);
    if (found) setSelectedMatch(found);
  };

  const savedTotal = savedArticleIds.length + trackedFixtureIds.length;
  const followerCount = BASE_FOLLOWERS + (following ? 1 : 0);
  const showConsentBanner = consentMode === 'unset' || consentBannerForced;

  const activeArticleComments = selectedArticle
    ? comments.filter((c) => c.targetId === selectedArticle.id)
    : [];
  const activeVideoComments = selectedVideo
    ? comments.filter((c) => c.targetId === selectedVideo.id)
    : [];
  const activeMatchComments = selectedMatch
    ? comments.filter((c) => c.targetId === selectedMatch.id)
    : [];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#111318]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        savedCount={savedTotal}
      />

      <main className="flex-1">
        {activeSection === 'saved' ? (
          <SavedView
            savedArticles={savedArticles}
            trackedFixtures={trackedFixtures}
            onBack={() => handleNavigate('scores')}
            onOpenArticle={setSelectedArticle}
            onRemoveArticle={handleToggleSaveArticle}
            onRemoveFixture={handleToggleTrackFixture}
          />
        ) : (
          <>
            <ScoreboardStrip
              matches={liveMatches}
              selectedSport={scoreSport}
              lastUpdated={lastUpdated}
              onSelectSport={setScoreSport}
              onRefresh={handleRefreshScores}
              onOpenMatch={setSelectedMatch}
            />

            <HeroSection
              leadArticle={leadArticle}
              sideArticles={sideArticles}
              savedArticleIds={savedArticleIds}
              onOpenArticle={setSelectedArticle}
              onToggleSave={handleToggleSaveArticle}
            />

            <HighlightsSection
              videos={HIGHLIGHTS}
              onPlayVideo={setSelectedVideo}
            />

            {/* AdSense Responsive Leaderboard Slot #1 */}
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
              <AdSlot variant="leaderboard" consentMode={consentMode} />
            </div>

            <StoriesSection
              articles={ARTICLES}
              selectedSport={storySport}
              onSelectSport={setStorySport}
              savedArticleIds={savedArticleIds}
              onOpenArticle={setSelectedArticle}
              onToggleSave={handleToggleSaveArticle}
            />

            <StandingsSection />

            {/* AdSense Responsive Leaderboard Slot #2 */}
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
              <AdSlot variant="leaderboard" consentMode={consentMode} />
            </div>

            <ScheduleSection
              fixtures={SCHEDULE_FIXTURES}
              trackedIds={trackedFixtureIds}
              onToggleTrack={handleToggleTrackFixture}
            />

            <SocialConnectSection
              connectedAccounts={connectedAccounts}
              onConnect={handleConnectSocial}
              onDisconnect={handleDisconnectSocial}
            />
          </>
        )}
      </main>

      <Footer
        following={following}
        followerCount={followerCount}
        connectedAccounts={connectedAccounts}
        onToggleFollow={() => setFollowing((f) => !f)}
        onNavigate={handleNavigate}
        onJumpToId={scrollToElement}
        onOpenPolicy={(page) => setActivePolicy(page)}
        onOpenConsent={() => setConsentBannerForced(true)}
      />

      <ArticleModal
        article={selectedArticle}
        isSaved={
          selectedArticle ? savedArticleIds.includes(selectedArticle.id) : false
        }
        liked={selectedArticle ? likedIds.includes(selectedArticle.id) : false}
        likeCount={selectedArticle ? getLikeCount(selectedArticle.id) : 0}
        following={following}
        comments={activeArticleComments}
        consentMode={consentMode}
        onClose={() => setSelectedArticle(null)}
        onToggleSave={handleToggleSaveArticle}
        onToggleLike={handleToggleLike}
        onToggleFollow={() => setFollowing((f) => !f)}
        onAddComment={handleAddComment}
        onToggleCommentLike={handleToggleCommentLike}
        onDeleteComment={handleDeleteComment}
      />

      <MatchModal
        match={selectedMatch}
        liked={selectedMatch ? likedIds.includes(selectedMatch.id) : false}
        likeCount={selectedMatch ? getLikeCount(selectedMatch.id) : 0}
        following={following}
        comments={activeMatchComments}
        onClose={() => setSelectedMatch(null)}
        onPlayHighlight={handlePlayHighlightByMatchId}
        onToggleLike={handleToggleLike}
        onToggleFollow={() => setFollowing((f) => !f)}
        onAddComment={handleAddComment}
        onToggleCommentLike={handleToggleCommentLike}
        onDeleteComment={handleDeleteComment}
      />

      <VideoHighlightModal
        video={selectedVideo}
        liked={selectedVideo ? likedIds.includes(selectedVideo.id) : false}
        likeCount={selectedVideo ? getLikeCount(selectedVideo.id) : 0}
        following={following}
        comments={activeVideoComments}
        onClose={() => setSelectedVideo(null)}
        onOpenMatch={handleOpenMatchById}
        onToggleLike={handleToggleLike}
        onToggleFollow={() => setFollowing((f) => !f)}
        onAddComment={handleAddComment}
        onToggleCommentLike={handleToggleCommentLike}
        onDeleteComment={handleDeleteComment}
      />

      <SearchModal
        open={searchOpen}
        articles={ARTICLES}
        matches={liveMatches}
        highlights={HIGHLIGHTS}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={setSelectedArticle}
        onSelectMatch={setSelectedMatch}
        onSelectVideo={setSelectedVideo}
      />

      <PolicyModal
        page={activePolicy}
        onClose={() => setActivePolicy(null)}
        onOpenConsent={() => setConsentBannerForced(true)}
      />

      <ConsentBanner
        visible={showConsentBanner}
        onChoose={handleConsentChoice}
        onOpenPolicy={(page) => setActivePolicy(page)}
      />
    </div>
  );
}

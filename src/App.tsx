import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { NetworkPage } from './pages/NetworkPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { AboutPage } from './pages/AboutPage';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Existing 10 core YouTube creator tools
import { EarningsCalculatorPage } from './tools/EarningsCalculatorPage';
import { WatchTimeCalculatorPage } from './tools/WatchTimeCalculatorPage';
import { MonetizationCalculatorPage } from './tools/MonetizationCalculatorPage';
import { ThumbnailCheckerPage } from './tools/ThumbnailCheckerPage';
import { VideoDurationCalculatorPage } from './tools/VideoDurationCalculatorPage';
import { UploadSchedulePlannerPage } from './tools/UploadSchedulePlannerPage';
import { EngagementCalculatorPage } from './tools/EngagementCalculatorPage';
import { SubscriberGrowthCalculatorPage } from './tools/SubscriberGrowthCalculatorPage';
import { VideoFileSizeEstimatorPage } from './tools/VideoFileSizeEstimatorPage';
import { RevenueGoalCalculatorPage } from './tools/RevenueGoalCalculatorPage';

// Previous 12 international YouTube creator tools
import { TitleGeneratorPage } from './tools/TitleGeneratorPage';
import { DescriptionGeneratorPage } from './tools/DescriptionGeneratorPage';
import { TagGeneratorPage } from './tools/TagGeneratorPage';
import { HashtagGeneratorPage } from './tools/HashtagGeneratorPage';
import { ChapterGeneratorPage } from './tools/ChapterGeneratorPage';
import { ThumbnailPreviewPage } from './tools/ThumbnailPreviewPage';
import { AspectRatioCalculatorPage } from './tools/AspectRatioCalculatorPage';
import { UploadTimeCalculatorPage } from './tools/UploadTimeCalculatorPage';
import { RpmCpmCalculatorPage } from './tools/RpmCpmCalculatorPage';
import { ShortsDurationPlannerPage } from './tools/ShortsDurationPlannerPage';
import { AbTitleComparisonPage } from './tools/AbTitleComparisonPage';
import { VideoIdeaGeneratorPage } from './tools/VideoIdeaGeneratorPage';

// 15 new premium studio creator tools (37 total)
import { ViewsCalculatorPage } from './tools/ViewsCalculatorPage';
import { CtrCalculatorPage } from './tools/CtrCalculatorPage';
import { AvdRetentionCalculatorPage } from './tools/AvdRetentionCalculatorPage';
import { ViewsToSubscribersPage } from './tools/ViewsToSubscribersPage';
import { VideoBitrateCalculatorPage } from './tools/VideoBitrateCalculatorPage';
import { BannerPfpCheckerPage } from './tools/BannerPfpCheckerPage';
import { ThumbnailSafeAreaPage } from './tools/ThumbnailSafeAreaPage';
import { SrtValidatorPage } from './tools/SrtValidatorPage';
import { AudioBitrateCalculatorPage } from './tools/AudioBitrateCalculatorPage';
import { ChannelNameGeneratorPage } from './tools/ChannelNameGeneratorPage';
import { ChannelDescriptionGeneratorPage } from './tools/ChannelDescriptionGeneratorPage';
import { VideoSeoChecklistPage } from './tools/VideoSeoChecklistPage';
import { VideoScriptOutlinePage } from './tools/VideoScriptOutlinePage';
import { KeywordPlannerPage } from './tools/KeywordPlannerPage';
import { ShortsAspectCheckerPage } from './tools/ShortsAspectCheckerPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<AllToolsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoriesPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/saved" element={<SavedToolsPage />} />

          {/* Existing 10 Core Tool Routes */}
          <Route path="/tools/youtube-earnings-calculator" element={<EarningsCalculatorPage />} />
          <Route path="/tools/youtube-watch-time-calculator" element={<WatchTimeCalculatorPage />} />
          <Route path="/tools/youtube-monetization-calculator" element={<MonetizationCalculatorPage />} />
          <Route path="/tools/youtube-thumbnail-size-checker" element={<ThumbnailCheckerPage />} />
          <Route path="/tools/video-duration-calculator" element={<VideoDurationCalculatorPage />} />
          <Route path="/tools/youtube-upload-schedule-planner" element={<UploadSchedulePlannerPage />} />
          <Route path="/tools/youtube-engagement-calculator" element={<EngagementCalculatorPage />} />
          <Route path="/tools/subscriber-growth-calculator" element={<SubscriberGrowthCalculatorPage />} />
          <Route path="/tools/video-file-size-estimator" element={<VideoFileSizeEstimatorPage />} />
          <Route path="/tools/youtube-revenue-goal-calculator" element={<RevenueGoalCalculatorPage />} />

          {/* Previous 12 International Tool Routes */}
          <Route path="/tools/youtube-title-generator" element={<TitleGeneratorPage />} />
          <Route path="/tools/youtube-description-generator" element={<DescriptionGeneratorPage />} />
          <Route path="/tools/youtube-tag-generator" element={<TagGeneratorPage />} />
          <Route path="/tools/youtube-hashtag-generator" element={<HashtagGeneratorPage />} />
          <Route path="/tools/youtube-chapter-timestamp-generator" element={<ChapterGeneratorPage />} />
          <Route path="/tools/youtube-thumbnail-preview-tool" element={<ThumbnailPreviewPage />} />
          <Route path="/tools/youtube-aspect-ratio-calculator" element={<AspectRatioCalculatorPage />} />
          <Route path="/tools/video-upload-time-calculator" element={<UploadTimeCalculatorPage />} />
          <Route path="/tools/youtube-rpm-cpm-calculator" element={<RpmCpmCalculatorPage />} />
          <Route path="/tools/youtube-shorts-duration-planner" element={<ShortsDurationPlannerPage />} />
          <Route path="/tools/youtube-ab-title-comparison-tool" element={<AbTitleComparisonPage />} />
          <Route path="/tools/youtube-video-idea-generator" element={<VideoIdeaGeneratorPage />} />

          {/* 15 New Studio Tool Routes */}
          <Route path="/tools/youtube-views-calculator" element={<ViewsCalculatorPage />} />
          <Route path="/tools/click-through-rate-calculator" element={<CtrCalculatorPage />} />
          <Route path="/tools/audience-retention-calculator" element={<AvdRetentionCalculatorPage />} />
          <Route path="/tools/views-to-subscribers-calculator" element={<ViewsToSubscribersPage />} />
          <Route path="/tools/video-bitrate-calculator" element={<VideoBitrateCalculatorPage />} />
          <Route path="/tools/youtube-banner-profile-checker" element={<BannerPfpCheckerPage />} />
          <Route path="/tools/thumbnail-safe-area-checker" element={<ThumbnailSafeAreaPage />} />
          <Route path="/tools/srt-subtitle-validator" element={<SrtValidatorPage />} />
          <Route path="/tools/audio-bitrate-calculator" element={<AudioBitrateCalculatorPage />} />
          <Route path="/tools/channel-name-generator" element={<ChannelNameGeneratorPage />} />
          <Route path="/tools/channel-description-generator" element={<ChannelDescriptionGeneratorPage />} />
          <Route path="/tools/video-seo-checklist" element={<VideoSeoChecklistPage />} />
          <Route path="/tools/video-script-outline-generator" element={<VideoScriptOutlinePage />} />
          <Route path="/tools/youtube-keyword-planner" element={<KeywordPlannerPage />} />
          <Route path="/tools/shorts-aspect-ratio-checker" element={<ShortsAspectCheckerPage />} />

          {/* Platform & Legal Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-founder" element={<AboutFounderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

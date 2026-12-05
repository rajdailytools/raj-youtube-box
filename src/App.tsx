import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { NotFoundPage } from './pages/NotFoundPage';

// All 10 functional YouTube creator tools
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

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<AllToolsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoriesPage />} />

          {/* All 10 Dedicated Tool Routes */}
          <Route path="/tools/youtube-earnings-calculator" element={<EarningsCalculatorPage />} />
          <Route path="/tools/youtube-watch-time-calculator" element={<WatchTimeCalculatorPage />} />
          <Route
            path="/tools/youtube-monetization-calculator"
            element={<MonetizationCalculatorPage />}
          />
          <Route
            path="/tools/youtube-thumbnail-size-checker"
            element={<ThumbnailCheckerPage />}
          />
          <Route
            path="/tools/video-duration-calculator"
            element={<VideoDurationCalculatorPage />}
          />
          <Route
            path="/tools/youtube-upload-schedule-planner"
            element={<UploadSchedulePlannerPage />}
          />
          <Route
            path="/tools/youtube-engagement-calculator"
            element={<EngagementCalculatorPage />}
          />
          <Route
            path="/tools/subscriber-growth-calculator"
            element={<SubscriberGrowthCalculatorPage />}
          />
          <Route
            path="/tools/video-file-size-estimator"
            element={<VideoFileSizeEstimatorPage />}
          />
          <Route
            path="/tools/youtube-revenue-goal-calculator"
            element={<RevenueGoalCalculatorPage />}
          />

          {/* Platform & Legal Pages */}
          <Route path="/about" element={<AboutPage />} />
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

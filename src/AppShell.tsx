import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";
import FaqPage from "./pages/FaqPage";
import Blog from "./pages/Blog";
import ScreenTimeNotAvailable7Days from "./pages/ScreenTimeNotAvailable7Days";
import ScreenTimeNewIphoneNotWorking from "./pages/ScreenTimeNewIphoneNotWorking";
import LimitChatgptUseIphone from "./pages/LimitChatgptUseIphone";
import StopReinstallingApps from "./pages/StopReinstallingApps";
import BlockSnapchatIphone from "./pages/BlockSnapchatIphone";
import ThirtyDayPhoneReset from "./pages/ThirtyDayPhoneReset";
import ScreenTimeNotSyncing from "./pages/ScreenTimeNotSyncing";
import BlockAppsAtCertainTimesIphone from "./pages/BlockAppsAtCertainTimesIphone";
import ScreenTimeNotShowing from "./pages/ScreenTimeNotShowing";
import RemoveIgnoreLimitScreenTime from "./pages/RemoveIgnoreLimitScreenTime";
import DeleteAppBlockerBypassIphone from "./pages/DeleteAppBlockerBypassIphone";
import BestAppBlockersIphone from "./pages/BestAppBlockersIphone";
import BlockSocialMediaIphone from "./pages/BlockSocialMediaIphone";
import OpalAlternatives from "./pages/OpalAlternatives";
import BrickAlternatives from "./pages/BrickAlternatives";
import JomoAlternatives from "./pages/JomoAlternatives";
import AppBlockersAdhd from "./pages/AppBlockersAdhd";
import StopScrollingAtNight from "./pages/StopScrollingAtNight";
import AppBlockersForStudents from "./pages/AppBlockersForStudents";
import BlockRedditIphone from "./pages/BlockRedditIphone";
import BrickVsOpal from "./pages/BrickVsOpal";
import OpalVsFreedom from "./pages/OpalVsFreedom";
import HowAppBlockersWorkIphone from "./pages/HowAppBlockersWorkIphone";
import ReduceScreenTimeNewYear from "./pages/ReduceScreenTimeNewYear";
import BlockInstagramIphone from "./pages/BlockInstagramIphone";
import BlockTiktokIphone from "./pages/BlockTiktokIphone";
import StopCheckingPhoneAtWork from "./pages/StopCheckingPhoneAtWork";
import ScreenTimeNotWorking from "./pages/ScreenTimeNotWorking";
import AppBlockerYouCantDelete from "./pages/AppBlockerYouCantDelete";
import BlockedAppStillWorksInBrowser from "./pages/BlockedAppStillWorksInBrowser";
import BlockYoutubeIphone from "./pages/BlockYoutubeIphone";
import BlockXTwitterIphone from "./pages/BlockXTwitterIphone";
import IphoneDumbphoneMode from "./pages/IphoneDumbphoneMode";
import ScreenTimePasscodeBackdoor from "./pages/ScreenTimePasscodeBackdoor";
import IphoneScreenTimeWrong from "./pages/IphoneScreenTimeWrong";
import DeleteOrBlockInstagram from "./pages/DeleteOrBlockInstagram";
import HowMuchScreenTimeTooMuch from "./pages/HowMuchScreenTimeTooMuch";
import PhoneInsteadOfReading from "./pages/PhoneInsteadOfReading";
import DoAppBlockersWork from "./pages/DoAppBlockersWork";
import NotFound from "./pages/NotFound";

const AppShell = () => {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/screen-time-new-iphone-not-working" element={<ScreenTimeNewIphoneNotWorking />} />
          <Route path="/blog/screen-time-not-available-7-days" element={<ScreenTimeNotAvailable7Days />} />
          <Route path="/blog/limit-chatgpt-use-iphone" element={<LimitChatgptUseIphone />} />
          <Route path="/blog/stop-reinstalling-apps" element={<StopReinstallingApps />} />
          <Route path="/blog/block-snapchat-iphone" element={<BlockSnapchatIphone />} />
          <Route path="/blog/30-day-phone-reset" element={<ThirtyDayPhoneReset />} />
          <Route path="/blog/screen-time-not-syncing" element={<ScreenTimeNotSyncing />} />
          <Route path="/blog/block-apps-at-certain-times-iphone" element={<BlockAppsAtCertainTimesIphone />} />
          <Route path="/blog/screen-time-not-showing" element={<ScreenTimeNotShowing />} />
          <Route path="/blog/iphone-dumbphone-mode" element={<IphoneDumbphoneMode />} />
          <Route path="/blog/block-x-twitter-iphone" element={<BlockXTwitterIphone />} />
          <Route path="/blog/block-youtube-iphone" element={<BlockYoutubeIphone />} />
          <Route path="/blog/screen-time-passcode-backdoor" element={<ScreenTimePasscodeBackdoor />} />
          <Route path="/blog/iphone-screen-time-wrong" element={<IphoneScreenTimeWrong />} />
          <Route path="/blog/delete-or-block-instagram" element={<DeleteOrBlockInstagram />} />
          <Route path="/blog/how-much-screen-time-too-much" element={<HowMuchScreenTimeTooMuch />} />
          <Route path="/blog/blocked-app-still-works-in-browser" element={<BlockedAppStillWorksInBrowser />} />
          <Route path="/blog/phone-instead-of-reading" element={<PhoneInsteadOfReading />} />
          <Route path="/blog/do-app-blockers-work" element={<DoAppBlockersWork />} />
          <Route path="/blog/screen-time-not-working" element={<ScreenTimeNotWorking />} />
          <Route path="/blog/app-blocker-you-cant-delete" element={<AppBlockerYouCantDelete />} />
          <Route path="/blog/block-instagram-iphone" element={<BlockInstagramIphone />} />
          <Route path="/blog/block-tiktok-iphone" element={<BlockTiktokIphone />} />
          <Route path="/blog/stop-checking-phone-at-work" element={<StopCheckingPhoneAtWork />} />
          <Route path="/blog/remove-ignore-limit-screen-time" element={<RemoveIgnoreLimitScreenTime />} />
          <Route path="/blog/delete-app-blocker-bypass-iphone" element={<DeleteAppBlockerBypassIphone />} />
          <Route path="/blog/best-app-blockers-iphone" element={<BestAppBlockersIphone />} />
          <Route path="/blog/block-social-media-iphone" element={<BlockSocialMediaIphone />} />
          <Route path="/blog/opal-alternatives" element={<OpalAlternatives />} />
          <Route path="/blog/brick-alternatives" element={<BrickAlternatives />} />
          <Route path="/blog/jomo-alternatives" element={<JomoAlternatives />} />
          <Route path="/blog/app-blockers-adhd" element={<AppBlockersAdhd />} />
          <Route path="/blog/stop-scrolling-at-night" element={<StopScrollingAtNight />} />
          <Route path="/blog/app-blockers-for-students" element={<AppBlockersForStudents />} />
          <Route path="/blog/block-reddit-iphone" element={<BlockRedditIphone />} />
          <Route path="/blog/brick-vs-opal" element={<BrickVsOpal />} />
          <Route path="/blog/opal-vs-freedom" element={<OpalVsFreedom />} />
          <Route path="/blog/how-app-blockers-work-iphone" element={<HowAppBlockersWorkIphone />} />
          <Route path="/blog/reduce-screen-time-new-year" element={<ReduceScreenTimeNewYear />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default AppShell;

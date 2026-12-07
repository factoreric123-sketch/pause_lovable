import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const path = "/blog/screen-time-not-syncing";
const { title, description, headline } = getRoute(path);
export const faqs: { question: string; answer: string }[] = [];
const schema = blogPostSchema(path, faqs, true);

const ScreenTimeNotSyncing = () => {
  useEffect(() => {
    setCanonical(path);
    setSocialMeta({ title, description, path, type: "article" });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to the blog
        </Link>
        <article className="blog-content mt-10">
          <header className="border-b border-border pb-10">
            <p className="section-label">Screen Time</p>
            <h1>{headline}</h1>
            <PostDates path={path} showModified className="mt-4" />
          </header>
          <p className="blog-callout">{"Share Across Devices has to be switched on separately on every device, not once on one of them. If it is already on everywhere and still not working, the connection to Apple's Screen Time server has usually got stuck, and toggling the setting off and back on across all your devices clears it. There are also good reasons to leave it off."}</p>
          <h2>{"What Share Across Devices actually does"}</h2>
          <p>{"When it is on, Screen Time settings and reports sync across every Apple device signed in to the same Apple Account. Your iPhone, iPad and Mac become one combined report, and limits set on one apply to the others."}</p>
          <p>{"When it is off, each device keeps its own separate settings and its own separate report. Neither state is wrong. They are different setups, and most problems come from expecting one while having the other."}</p>
          <h2>{"Turn it on in the right place, on every device"}</h2>
          <p>{"This is the most common cause and the simplest to fix."}</p>
          <p>{"On iPhone and iPad, go to Settings, Screen Time, and turn on Share Across Devices. On Mac, open System Settings, Screen Time, and enable the same option there. On older macOS versions it sits under System Preferences, Screen Time, Options."}</p>
          <p>{"Switching it on once does not cover your other devices. Every device needs it set individually, and every device needs to be signed in to the same Apple Account. A device using a different account will never join the group no matter what you toggle."}</p>
          <h2>{"If it is on everywhere and still not syncing"}</h2>
          <p>{"The connection between your Apple Account and Apple's Screen Time server can get stuck, and resetting the toggle forces a refresh."}</p>
          <p>{"On each device in turn, go to Screen Time, switch Share Across Devices off, wait around thirty seconds, then switch it back on. Do this on every device you own rather than just the one that looks wrong."}</p>
          <p>{"If that does not work, sign out of Screen Time itself rather than your Apple Account. On iPhone, go to Settings, Screen Time, and scroll down to Turn Off Screen Time, then set it up again. Be aware this clears your existing limits, so note them first."}</p>
          <p>{"Also check that date and time are set automatically on every device, since Screen Time assigns activity to days using system time."}</p>
          <h2>{"There is a known bug after adding a new device"}</h2>
          <p>{"If the trouble started when you added an iPad, a Mac or a replacement phone, you are not imagining it. Apple's support community identifies a Screen Time sync and data collection bug that appears when Share Across Devices is enabled, particularly after a new device joins the account."}</p>
          <p>{"The toggle reset above is the usual fix. It may need repeating."}</p>
          <h2>{"When to turn it off instead"}</h2>
          <p>{"Worth saying, because almost every guide assumes on is correct."}</p>
          <p>{"Turn it off if you want accurate per-device numbers. A combined report makes a morning on your Mac and an evening on your iPhone look like impossible phone use, which is one of the most common reasons people believe their \u201c"}<Link to="/blog/iphone-screen-time-wrong">Screen Time numbers are wrong</Link>{"\u201d."}</p>
          <p>{"Turn it off if you use a third-party app blocker. The setting has a reputation for interfering with apps built on the Screen Time framework, and if your blocker behaves oddly this is worth ruling out early."}</p>
          <p>{"And if your report has gone completely \u201c"}<Link to="/blog/screen-time-not-showing">empty rather than merely wrong</Link>{"\u201d, that is a different problem with different causes."}</p>
          <p>{"Pause works on a single iPhone and does not depend on this setting, so turning it off costs you nothing on that side."}</p>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ScreenTimeNotSyncing;

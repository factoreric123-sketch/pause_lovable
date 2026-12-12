import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { SITE } from "@/config/site";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const title = "How to Block Social Media on iPhone (5 Methods That Hold)";
const description =
  "Blocking the app leaves the website open. Here are five ways to block social media on iPhone, ranked by how hard each one is to tap past.";
const path = "/blog/block-social-media-iphone";

const faqs = [
  {
    question: "How do I block all social media on my iPhone?",
    answer:
      "Combine two steps: add a Screen Time App Limit for the Social category, then block the matching websites under Content & Privacy Restrictions → Web Content → Never Allow. Blocking apps alone leaves every browser version open.",
  },
  {
    question: "Can I block social media apps for free on iPhone?",
    answer:
      "Yes. Screen Time App Limits, website blocking, and reinstall restrictions are all built into iOS at no cost. The limitation isn't price; it's that you hold the passcode.",
  },
  {
    question: "Why can I still use social media after blocking the app?",
    answer:
      "Because you blocked only the app. The browser version can remain available. Add the matching website domains under Never Allow to close that route.",
  },
  {
    question: "How do I block social media but keep my messages?",
    answer:
      "An app-level block also blocks messages inside that app. Keep a separate messaging app available for the contacts that matter, and block only the social apps that distract you.",
  },
  {
    question: "Can Screen Time block only part of a social media app?",
    answer:
      "No. Screen Time blocks whole apps rather than individual feeds or screens. For platform-specific controls and their limitations, use the dedicated guides above.",
  },
  {
    question: "How do I block social media only at night?",
    answer:
      "Use Screen Time Downtime with a schedule, and enable Block at Downtime. For a block that holds when you're tired, use a dedicated blocker instead; Downtime can be skipped in one tap.",
  },
  {
    question: "What's the best way to block social media permanently on iPhone?",
    answer:
      "Delete the apps, block reinstalls, block the websites, and add a blocker without an override button. Any single layer on its own can be undone in under a minute.",
  },
];

const schema = blogPostSchema(path, faqs);

const BlockSocialMediaIphone = () => {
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
            <h1>{getRoute(path).headline}</h1>
            <PostDates path={path} showModified className="mt-4" />
          </header>

          <p>Most guides on how to block social media on iPhone tell you to set a Screen Time limit and stop there. Then you hit the limit, open Safari, and the same feed loads anyway.</p>
          <p>Here's the rule every guide skips: blocking the app is only half a block. Every major social platform has a full browser version, so a real block is always two blocks: the app and the website.</p>
          <p>Here are the methods that work, from free to strongest.</p>

          <h2>Method 1: Block social media apps with Screen Time</h2>
          <p>The built-in option, free on every iPhone.</p>
          <ul>
            <li>Settings → Screen Time → App Limits → Add Limit</li>
            <li>Select Social, or pick the individual apps that distract you</li>
            <li>Set the limit: on recent iOS versions, you can set it to zero for a full block</li>
            <li>Turn on Block at End of Limit</li>
            <li>Set a Screen Time passcode under Lock Screen Time Settings</li>
          </ul>
          <p>The weakness: without that passcode, iOS hands you "Ignore Limit for Today" and the block is one tap from gone. With it, you still know the code you just created. Screen Time was designed for parents controlling a child's device, not for blocking yourself.</p>

          <h2>Method 2: Block social media websites in Safari</h2>
          <p>This is the step almost everyone misses, and it's the one that makes the block hold.</p>
          <p>Settings → Screen Time → Content & Privacy Restrictions → Content Restrictions → Web Content → Limit Adult Websites, then add domains under Never Allow.</p>
          <p>Add every domain used by the apps you block, including alternate and mobile addresses. The dedicated guides below list the domains for each platform.</p>
          <p>Blocking the app without its website leaves a browser route open. Add both every time.</p>

          <h2>Method 3: Delete the app and block reinstalls</h2>
          <p>If you don't need the account on your phone, the cleanest option is to remove it.</p>
          <ul>
            <li>Long-press the app → Remove App → Delete App</li>
            <li>Settings → Screen Time → Content & Privacy Restrictions → iTunes & App Store Purchases → Installing Apps → Don't Allow</li>
          </ul>
          <p>Without step two, the App Store is one search away at 1 am. With it, reinstalling requires turning the restriction off first, a real barrier.</p>

          <h2>Method 4: Block social media with DNS filtering</h2>
          <p>DNS services like NextDNS, CleanBrowsing, or OpenDNS block social platforms across every device on your network, and they're hard to bypass casually.</p>
          <p>The catch is important: router-level blocking only covers your Wi-Fi. Switch to cellular data and every blocked site loads instantly. Treat DNS as a home-network layer, never as your only block.</p>

          <h2>Method 5: Use a dedicated app blocker</h2>
          <p>Every method above shares one flaw: you hold the off switch, and turning it off takes seconds.</p>
          <p>That's the actual failure point. People rarely delete their blocker or reset their phone; they tap the override, because it's free and instant.</p>
          <p>A dedicated iPhone app blocker fixes that by making the unlock cost something. That's what Pause does: no pause button to tap, a challenge before access instead of a one-tap escape, daily limits that hold instead of quietly resetting, and website blocking alongside app blocking so Safari isn't a side door.</p>
          <p><a href={SITE.appStoreUrl} className="font-semibold text-accent transition-opacity hover:opacity-80">Download Pause for iPhone</a> if you already know you're the one who bypasses.</p>

          <h2>Platform-specific guides</h2>
          <h3>Instagram</h3>
          <p>Blocking the app leaves its website and Threads available unless you cover them too. For the complete setup, see <Link to="/blog/block-instagram-iphone">how to block Instagram on iPhone</Link>.</p>
          <h3>TikTok</h3>
          <p>An app limit alone leaves the browser version open, and in-app reminders can be dismissed. For the app and website setup, see <Link to="/blog/block-tiktok-iphone">how to block TikTok on iPhone</Link>.</p>
          <h3>YouTube</h3>
          <p>Blocking the whole app is different from limiting Shorts, and website access needs its own block. For the options and their limits, see <Link to="/blog/block-youtube-iphone">how to block YouTube on iPhone</Link>.</p>
          <h3>Reddit</h3>
          <p>The main website and its old interface can remain accessible after an app block. For the full domain list and setup, see <Link to="/blog/block-reddit-iphone">how to block Reddit on iPhone</Link>.</p>
          <h3>X</h3>
          <p>The old Twitter address still works, so blocking only the app or one domain leaves another route open. For every address to cover, see <Link to="/blog/block-x-twitter-iphone">how to block X on iPhone</Link>.</p>
          <h3>Snapchat</h3>
          <p>Streaks make a full block harder to sustain, and the web version needs its own block. For a setup that accounts for both, see <Link to="/blog/block-snapchat-iphone">how to block Snapchat on iPhone</Link>.</p>

          <h2>Which method should you use?</h2>
          <p>Match the method to how you fail:</p>
          <ul>
            <li>You've never set anything up → Screen Time App Limits today. Free, five minutes.</li>
            <li>You keep opening the browser version → Method 2, the website block. Non-negotiable.</li>
            <li>You reinstall the app late at night → Method 3, delete plus block reinstalls.</li>
            <li>You want it gone for the whole household → Method 4, DNS, plus a device-level block for cellular.</li>
            <li>You set everything up and still tap past it → Method 5, a blocker with no override.</li>
          </ul>
          <p>Most people need two of these, not one. App block plus website block is the minimum that actually holds.</p>

          <aside className="surface-card my-12 p-7 sm:p-8" aria-label="Download Pause">
            <h2 className="mt-0">Block the app and the browser, in one place.</h2>
            <p>Pause makes your own limits harder to undo when the impulse hits.</p>
            <a href={SITE.appStoreUrl} className="inline-flex items-center gap-2 font-semibold text-accent transition-opacity hover:opacity-80">
              Download Pause for iPhone <ArrowRight className="h-4 w-4" />
            </a>
          </aside>

          <h2>FAQs</h2>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map(({ question, answer }) => (
              <section key={question} className="py-6">
                <h3 className="mt-0">{question}</h3>
                <p className="mb-0">{answer}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlockSocialMediaIphone;

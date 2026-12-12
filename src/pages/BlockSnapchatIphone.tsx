import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const path = "/blog/block-snapchat-iphone";
const { title, description, headline } = getRoute(path);
const faqs = [
  { question: "Can you block Snapchat and keep your streaks?", answer: "Not completely. A streak only continues if you open the app and send a snap within 24 hours, so any block that runs all day ends the streak. The workable compromise is a short scheduled window each day with Snapchat blocked outside it." },
  { question: "How do I block Snapchat on iPhone for free?", answer: "Screen Time covers it. Set an App Limit on Snapchat, called a Time Allowance on iOS 27, with blocking at the end of the limit, then add snapchat.com and web.snapchat.com under Web Content. Both are built into iOS at no cost." },
  { question: "Does Snapchat have its own time limit setting?", answer: "No. Snapchat does not offer a usage limit for your own account, unlike TikTok and YouTube which both have in-app time tools. Anything you set has to come from Screen Time or a third-party blocker." },
  { question: "Will I lose my streaks if I delete the Snapchat app?", answer: "Yes, unless you keep sending snaps another way before the 24 hours are up. Deleting the app does not delete your account, your friends or your history, so everything else survives and reinstalling restores it. The streaks are the one thing that does not wait for you." },
  { question: "How do I block Snapchat in Safari?", answer: "Go to Settings, Screen Time, Content and Privacy Restrictions, Content Restrictions, Web Content, then add both snapchat.com and web.snapchat.com under Never Allow. Adding only snapchat.com leaves the web app reachable, and Screen Time's web filtering does not apply to Chrome or Firefox at all." },
  { question: "How do I stop myself unblocking Snapchat?", answer: "Set a Screen Time passcode that is different from your unlock code, and have someone else choose it if you can. Then turn off Screen Time Passcode Recovery, otherwise you can reset that passcode yourself using your Apple Account regardless of who set it." },
];
const schema = blogPostSchema(path, faqs, true);

const BlockSnapchatIphone = () => {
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
            <p className="section-label">Social media</p>
            <h1>{headline}</h1>
            <PostDates path={path} showModified className="mt-4" />
          </header>
          <p className="blog-callout">{"You cannot block Snapchat completely and keep your streaks, because a streak only survives if you open the app and send something every day. What you can do is schedule a short daily window and block the rest of the day, which keeps the streaks alive and removes the hours around them."}</p>
          <h2>{"Why Snapchat is harder to block than other apps"}</h2>
          <p>{"Every other app you might block costs you nothing to stop using. Snapchat costs you something measurable, and it was designed that way."}</p>
          <p>{"A streak only continues if both people send a snap within 24 hours. Miss a day and a count you have built over months is gone. That is a sunk cost sitting between you and any decision to cut back, and it is the reason most people read a guide like this and then do nothing."}</p>
          <p>{"So before the settings, the honest part."}</p>
          <h2>{"The honest answer about streaks"}</h2>
          <p>{"There is no configuration that preserves a streak while keeping you out of the app. Keeping it requires opening Snapchat, and once it is open the feed is open too."}</p>
          <p>{"That leaves two real options, and it is worth picking deliberately rather than drifting."}</p>
          <h2>{"Option 1: a scheduled daily window"}</h2>
          <p>{"This is the version most people actually want. Snapchat is available for a short window each day, long enough to send your snaps, and blocked the rest of the time."}</p>
          <p>{"Set a schedule covering the hours you want it gone, leaving a gap where you normally check. The full setup, including the one setting that turns a schedule into a real block rather than a reminder, is in our guide to \""}<Link to="/blog/block-apps-at-certain-times-iphone">blocking apps at certain times on iPhone</Link>{"\"."}</p>
          <p>{"On iOS 16 to 26, use App Limits with Block at End of Limit. On iOS 27, App Limits are now Time Allowances, and you may need Manage Categories to find which category Snapchat sits in."}</p>
          <p>{"Be realistic about the window. Fifteen minutes is enough to send snaps. Two hours is not a window, it is permission."}</p>
          <h2>{"Option 2: block it properly and let the streaks go"}</h2>
          <p>{"If the streaks are the problem rather than an obstacle, this is the cleaner choice."}</p>
          <p>{"Set a limit of one minute with blocking at the end of the limit, or remove the app entirely. Deleting it does not delete your account, your friends or your history, so you can come back whenever you want. The streaks will not survive, and for a lot of people that turns out to be the point."}</p>
          <h2>{"Block the web version too"}</h2>
          <p>{"Snapchat runs in a browser, and this is the step most guides miss."}</p>
          <p>{"Under Settings, Screen Time, Content and Privacy Restrictions, Content Restrictions, Web Content, add both snapchat.com and web.snapchat.com to the Never Allow list. Adding only the first leaves the web app fully working."}</p>
          <p>{"This covers Safari only. \""}<Link to="/blog/blocked-app-still-works-in-browser">Chrome, Firefox and other browsers</Link>{"\" receive no Screen Time web restrictions at all, so an unfiltered browser defeats the whole setup."}</p>
          <h2>{"Making it hold"}</h2>
          <p>{"Snapchat is a daily habit, which means your block gets tested every single day rather than occasionally."}</p>
          <p>{"Set a Screen Time passcode different from your unlock code, ideally chosen by someone else. Then check \""}<Link to="/blog/screen-time-passcode-backdoor">Screen Time Passcode Recovery</Link>{"\", because if it is active you can reset that passcode with your Apple Account even when a friend set it, which quietly undoes the whole arrangement."}</p>
          <p>{"If you want the window without managing four settings, a blocker with scheduled sessions and no override button does it in one place. Pause is free."}</p>
          <p>{"For the other platforms, see our guide to \""}<Link to="/blog/block-social-media-iphone">blocking social media on iPhone</Link>{"\"."}</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="snapchat-faq">
            <h2 id="snapchat-faq">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent forceMount className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlockSnapchatIphone;

import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const path = "/blog/screen-time-not-showing";
const { title, description, headline } = getRoute(path);
export const faqs = [
  {
    "question": "What does \"Screen Time has not been available for 7 days\" mean?",
    "answer": "It means no new usage data has arrived from that device for a week. The device either has not been recording, because App and Website Activity is off, or has not been reporting, because it has not been online or is not properly linked to the account you are viewing from."
  },
  {
    "question": "Why is Screen Time not showing any apps?",
    "answer": "Most often because App and Website Activity is switched off in Settings, Screen Time. It can also happen when you are viewing a different device's report than the one you used, or shortly after enabling Screen Time, since data only starts accumulating from the moment it is turned on."
  },
  {
    "question": "Why did my Screen Time settings reset on their own?",
    "answer": "Because this is a real and long-running bug rather than user error. Apple confirmed in 2023 that it was aware of an issue where Screen Time settings were unexpectedly reset. If yours have vanished more than once, re-create them and set a Screen Time passcode, which makes accidental changes less likely even if it does not prevent the bug."
  },
  {
    "question": "If I turn Screen Time off and on again, do I lose my history?",
    "answer": "Yes, in practical terms. Recording stops while it is off and restarts when you turn it back on, and the gap is not filled in retrospectively. This is worth knowing before troubleshooting by toggling things, because you will lose the period you spend testing."
  },
  {
    "question": "Why is Screen Time greyed out on my iPhone?",
    "answer": "Usually because a configuration profile is overriding it, which happens on work and school devices managed through MDM, and sometimes on second-hand devices still enrolled by a previous owner. The managing profile takes precedence over your own settings by design."
  },
  {
    "question": "How long should I wait before assuming Screen Time is broken?",
    "answer": "Give it 24 hours after enabling App and Website Activity, and make sure the device has been online and unlocked during that period. If the report is still empty after a full day of normal use, with the correct device selected, then something is genuinely wrong rather than simply catching up."
  }
];
const schema = blogPostSchema(path, faqs, true);

const ScreenTimeNotShowing = () => {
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
          <p className="blog-callout">{"Short answer: Screen Time only records while App and Website Activity is switched on, so an empty report almost always means that setting is off, that the data is not reaching the device you are looking at, or that Screen Time was reset at some point. The message \""}<Link to="/blog/screen-time-not-available-7-days">Screen Time has not been available for 7 days</Link>{"\" means no new usage data has arrived from that device for a week."}</p>
          <p>{"Here are the four causes, in the order worth checking."}</p>
          <h2>{"Check App and Website Activity first"}</h2>
          <p>{"This is the setting the whole feature depends on, and it is the one most people have never looked at."}</p>
          <p>{"Go to Settings, then Screen Time. If App and Website Activity is off, nothing is being recorded at all, and your report will be blank no matter how much you use the phone. Turn it on."}</p>
          <p>{"Important to know: turning it on starts collection from that moment. It does not recover the days you missed. If you have just switched it on, give it 24 hours before deciding something is still broken."}</p>
          <h2>{"Check you are looking at the right device"}</h2>
          <p>{"Screen Time can combine several Apple devices on the same account, which also means it can show you one device when you meant another."}</p>
          <p>{"In the Screen Time report, tap Devices and pick the iPhone you actually want. If Share Across Devices is on, your Mac and iPad are folded into the same figures, which is a common reason the numbers look wrong rather than missing."}</p>
          <p>{"If one device in the list is the one showing nothing, that device is not reporting. Make sure it is on a current iOS version and signed in to the same Apple Account."}</p>
          <h2>{"Check whether Screen Time reset itself"}</h2>
          <p>{"Screen Time settings do sometimes disappear on their own, and this is not you imagining it. Apple publicly acknowledged a bug causing Screen Time settings to be unexpectedly reset, telling the Wall Street Journal in 2023 that it was aware some users were experiencing it."}</p>
          <p>{"If your limits vanished along with your data, a reset is the likely explanation. Turn Screen Time back on, set App and Website Activity, and re-create your limits. Then set a Screen Time passcode, which on iOS 27 lives under Manage Screen Time, Lock Screen Time Settings."}</p>
          <h2>{"Check whether something above Screen Time is overriding it"}</h2>
          <p>{"If the Screen Time menu is greyed out or options are missing entirely, the cause is usually not Screen Time at all."}</p>
          <p>{"A work or school device managed by an MDM profile can lock Screen Time options, and that profile wins. The same applies to a second-hand device still enrolled somewhere. If you see a message about the device being supervised or managed by an organisation, that is what you are dealing with."}</p>
          <h2>{"If this is about a child's device"}</h2>
          <p>{"The seven-day message appears most often in Family Sharing reports, where the causes are different: the child's device is not in Family Sharing, you are not set as the guardian, the device has not been online, or Screen Time was already enabled separately on that device before sharing was set up."}</p>
          <p>{"That is a different problem from an empty report on your own phone, and it is worth treating separately rather than working through the steps above."}</p>
          <h2>{"When the data is fine, and the numbers look wrong"}</h2>
          <p>{"Worth separating two complaints that get mixed. A blank report means collection is broken. A report full of figures that look impossible usually means collection is working and you are reading background activity, audio with the screen off, or another device's usage. Those have completely different fixes."}</p>
          <p>{"If your report is populated but the numbers do not match your sense of the day, that is the second problem, not this one."}</p>
          <p>Related guides: <Link to="/blog/iphone-screen-time-wrong">what iPhone Screen Time measures</Link>, <Link to="/blog/screen-time-not-working">why Screen Time limits stop working</Link>, <Link to="/blog/screen-time-not-syncing">Screen Time not syncing between devices</Link>, and <Link to="/blog/screen-time-passcode-backdoor">Screen Time passcode recovery</Link>.</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="report-faq">
            <h2 id="report-faq">Frequently asked questions</h2>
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

export default ScreenTimeNotShowing;

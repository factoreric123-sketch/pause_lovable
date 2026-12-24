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

const path = "/blog/screen-time-new-iphone-not-working";
const { title, description, headline } = getRoute(path);
export const faqs = [
  { question: "Does Screen Time transfer to a new iPhone?", answer: "The settings usually do. App Limits, Downtime, Communication settings and the Screen Time passcode come across with a standard transfer or backup restore. The usage history mostly does not, and the enforcement sometimes does not either, which is why limits can appear in the list on a new iPhone while no longer blocking anything." },
  { question: "Why are my App Limits not blocking apps on my new iPhone?", answer: "Most often the limit transferred as a record rather than as a working rule. Delete it and recreate it on the new phone rather than editing it, then set a Screen Time passcode and switch Block at End of Limit back on. If the new iPhone runs iOS 27, also check whether the app sits in the category you actually limited." },
  { question: "Where did my App Limits go on my new iPhone?", answer: "If the new phone runs iOS 27, App Limits are called Time Allowances and Downtime is called Screen Time Schedule. Both are under Settings, Screen Time. Time Allowances apply to app categories rather than single apps, so an old per-app limit will not appear as one." },
  { question: "Can I get my old Screen Time history back on a new phone?", answer: "No. The usage detail does not reliably survive the move, and nothing on the new device restores it. If you want a record before switching phones in future, screenshot the weekly view in Settings, Screen Time, See All App and Website Activity." },
  { question: "Should I set up a new iPhone as new to fix Screen Time?", answer: "Rarely worth it. Setting up as new wipes everything else you were trying to keep, and the six causes above fix the problem in almost every case. Try the device rename first, since that one resolves it fastest when it is the cause." },
  { question: "Does the same thing happen to a child's iPhone?", answer: "Yes, and more often, because the report has to travel between two people's devices. Check the child's phone is online and signed in, that both phones run the same iOS version, and that the new phone was not given the old phone's name. Until it is fixed, assume no limits are being enforced on that device." },
];
const schema = blogPostSchema(path, faqs, true);

const ScreenTimeNewIphoneNotWorking = () => {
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
          <p className="blog-callout">{"A new iPhone breaks Screen Time in two different ways, and they need different fixes. Either the settings did not survive the move at all, or they came across and quietly stopped enforcing. Nothing on the phone tells you which has happened, so start by checking whether a limit actually blocks anything."}</p>
          <h2>{"First, find out which failure you have"}</h2>
          <p>{"Open an app you have a limit on and use it past the limit. If it blocks, your Screen Time is fine and only the data looks wrong. If it opens, the enforcement is gone, whatever the settings screen says."}</p>
          <p>{"This matters because the settings list on a new iPhone often looks completely correct while nothing behind it is running. People have reported losing their Screen Time setup in a device-to-device transfer and not noticing for weeks, because the screen kept showing the old limits."}</p>
          <h2>{"Cause 1: your new iPhone has the old iPhone's name"}</h2>
          <p>{"The most common cause, and the one almost no guide mentions."}</p>
          <p>{"If Quick Start or a backup restore gave your new iPhone the same name as the old one, Screen Time can keep reporting to a device that no longer exists. Parents on Apple's support forums have had the problem clear within minutes of renaming the newer phone."}</p>
          <p>{"Go to Settings, General, About, Name on the new iPhone and change it to something clearly different. Wait a minute, power both phones off, then turn the new one on first."}</p>
          <p>{"This is the same fault behind the \""}<Link to="/blog/screen-time-not-available-7-days">Screen Time has not been available for 7 days</Link>{"\" message."}</p>
          <h2>{"Cause 2: the limits arrived but stopped enforcing"}</h2>
          <p>{"Your App Limits and Downtime are listed, and apps open anyway. The rule transferred as a record without transferring as an active block."}</p>
          <p>{"Delete the limit completely and build it again on the new iPhone. Do not edit it, delete it. Then set a Screen Time passcode, which many transfers drop, and turn Block at End of Limit back on."}</p>
          <h2>{"Cause 3: Screen Time was switched off during setup"}</h2>
          <p>{"A structural trap rather than a bug. You cannot sign a device out of iCloud without disabling Screen Time first, so when the device signs back in during setup, Screen Time is off and has to be set up again from scratch. Nothing prompts you."}</p>
          <p>{"Check Settings, Screen Time and look at whether it is on at all before assuming anything is broken."}</p>
          <h2>{"Cause 4: App and Website Activity is off"}</h2>
          <p>{"Screen Time records nothing while this is off, and a new iPhone frequently arrives with it off. Settings, Screen Time, App and Website Activity. Turn it on."}</p>
          <h2>{"Cause 5: the old iPhone is still signed in"}</h2>
          <p>{"If the old phone is still on, signed in and connected, Share Across Devices keeps counting it, and your new phone's numbers will look wrong even when everything works."}</p>
          <p>{"Erase the old iPhone properly, or at minimum sign it out. Our guide to \""}<Link to="/blog/screen-time-not-syncing">Screen Time not syncing between devices</Link>{"\" covers the sync side in full."}</p>
          <h2>{"Cause 6: iOS 27 reorganised your limits on the way over"}</h2>
          <p>{"The one that catches people moving from an older iPhone. New iPhones ship with iOS 27, where App Limits are now Time Allowances and Downtime is now Screen Time Schedule."}</p>
          <p>{"Time Allowances work by app category rather than by single app, so a limit you had on one specific app does not exist in the same form any more. To cap one app, create a category under Manage Categories containing only that app. Your old per-app limit did not fail; iOS 27 has nowhere to put it."}</p>
          <h2>{"What you will not get back"}</h2>
          <p>{"Your settings travel with your Apple Account. Your usage history largely does not, and no fix recovers it. The charts on a new iPhone start close to empty and fill from day one."}</p>
          <h2>{"Why nobody warns you"}</h2>
          <p>{"This is the real problem with relying on Screen Time to control your own use. It fails silently. There is no alert, no badge and no email telling you your limits stopped running, so you find out when you notice you have been scrolling freely for a fortnight."}</p>
          <p>{"Pause is free and blocks on the device itself, so there is no transfer step that can quietly switch it off."}</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="new-iphone-faq">
            <h2 id="new-iphone-faq">Frequently asked questions</h2>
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

export default ScreenTimeNewIphoneNotWorking;

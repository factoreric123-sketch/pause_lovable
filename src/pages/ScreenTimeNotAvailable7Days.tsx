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

const path = "/blog/screen-time-not-available-7-days";
const { title, description, headline } = getRoute(path);
export const faqs = [
  { question: "What does \"Screen Time has not been available for 7 days\" mean?", answer: "It means your iPhone has not received a Screen Time report from the device named in the message for a week. Apple's wording points you at the internet connection and the iCloud sign-in, but the most common real cause is two devices sharing the same name, usually after a phone was replaced." },
  { question: "Are my Screen Time limits still working while this message shows?", answer: "Usually not, and this is the part that catches people out. When reports stop arriving, the settings on that device have generally stopped applying too, so apps you thought were limited are open. Treat the message as a warning that enforcement has stopped, not just that the chart is empty." },
  { question: "Why does renaming the iPhone fix it?", answer: "Screen Time identifies devices by name. If a new iPhone was set up with the same name as the one it replaced, reports can keep being attributed to a device that no longer reports anything. Renaming the newer device at Settings, General, About, Name separates them. Restart both phones afterwards, the child's first." },
  { question: "How long does it take to come back after I fix it?", answer: "Usually a few minutes, and people often see the error and the red exclamation mark clear almost immediately after a rename and restart. Give it up to a day before deciding a fix has failed, since reports sync on Apple's schedule rather than on demand." },
  { question: "Will I get the missing week of data back?", answer: "No. The data was never collected or never delivered, so there is nothing to recover. The fixes restore reporting going forward only. If you need the history, that week is gone." },
  { question: "Does this happen on your own iPhone, or only with Family Sharing?", answer: "Both, though it is far more common with Family Sharing because the report has to travel between two people's devices. On a single iPhone the usual causes are App and Website Activity being switched off, or Share Across Devices failing to pull data from an iPad or Mac that is signed in to the same Apple Account." },
];
const schema = blogPostSchema(path, faqs, true);

const ScreenTimeNotAvailable7Days = () => {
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
          <p className="blog-callout">{"The message means no Screen Time data has reached your iPhone from that device in a week. It is not only a reporting problem. If the report stopped arriving, your limits on that device have almost certainly stopped applying too. Start with the device name, because that is the cause people miss most often."}</p>
          <h2>{"What the message actually means"}</h2>
          <p>{"Your iPhone is saying it has not received a Screen Time report from the device named in the message for seven days. Apple's own wording points at the two usual suspects, telling you to make sure the iPhone is connected to the internet and signed in to iCloud with an Apple Account."}</p>
          <p>{"The part worth knowing: this is not just a gap in your charts. When the report stops arriving, the settings on that device have usually stopped applying as well, so any limits you set are no longer being enforced."}</p>
          <h2>{"Fix 1: Two devices with the same name"}</h2>
          <p>{"This is the fix that solves it most often and gets mentioned least."}</p>
          <p>{"If the device in the message replaced an older one, and both were given the same name, Screen Time can sit waiting on the old phone forever. Parents on Apple's own support forums have reported the error clearing within minutes of renaming the newer device."}</p>
          <p>{"Go to Settings, General, About, Name on the newer device and change it to something clearly different. Wait a minute or two, then power off both phones. Turn the child's phone on first, then yours."}</p>
          <p>{"If the old device is still sitting in a drawer, erase it properly rather than leaving it to confuse things."}</p>
          <h2>{"Fix 2: App and Website Activity"}</h2>
          <p>{"Screen Time only records anything while App and Website Activity is switched on, and this setting can quietly switch itself off."}</p>
          <p>{"On your own iPhone, go to Settings, Screen Time and check it is on. For a child, open Settings, Family, your child's name, Screen Time."}</p>
          <p>{"Even when it looks on, switching it off and back on can shake the connection loose. Turn it off, leave that screen completely, go back in, and turn it on again when prompted."}</p>
          <h2>{"Fix 3: The device has to be online"}</h2>
          <p>{"Obvious, and still the answer surprisingly often. An iPad that lived in a car or a drawer all week genuinely has nothing to report."}</p>
          <p>{"Pick the device up, unlock it, connect it to Wi-Fi, and give it a few minutes to check in."}</p>
          <h2>{"Fix 4: Check the date and time"}</h2>
          <p>{"Screen Time leans heavily on the device clock, and a wrong clock breaks reporting in ways that look like a sync fault."}</p>
          <p>{"On the device in question, go to Settings, General, Date and Time and turn on Set Automatically."}</p>
          <h2>{"Fix 5: Get everyone onto the same iOS version"}</h2>
          <p>{"Apple recommends keeping every device in a Family Sharing group on the latest software so Screen Time settings sync properly. A family split between iOS 26 and iOS 27 is a common trigger, especially since iOS 27 rebuilt Screen Time."}</p>
          <p>{"Update every device in the group, not just the one showing the error."}</p>
          <h2>{"Fix 6: Sign out of iCloud and back in"}</h2>
          <p>{"The last of the gentle fixes. On the affected device, sign out of iCloud, power the phone off and on, then sign back in. This is Apple Community's standard answer when the device is clearly online and the error persists."}</p>
          <h2>{"If none of this works"}</h2>
          <p>{"You are not doing anything wrong. Apple has confirmed Screen Time bugs before, including one that reset settings and silently removed limits altogether, and reports continued after the fix shipped."}</p>
          <p>{"That is the honest limitation of Screen Time as a self-control tool. It depends on iCloud sync, and when sync fails it fails quietly, leaving you to assume limits are running when they are not. If you are trying to limit your own use, a blocker that works on the device itself does not have that failure mode. Pause is free and does not rely on a sync round trip to hold a block."}</p>
          <p>{"Worth checking while you are here: \""}<Link to="/blog/blocked-app-still-works-in-browser">whether your limits are being bypassed in a browser</Link>{"\", which is a separate and very common reason limits look broken."}</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="not-available-faq">
            <h2 id="not-available-faq">Frequently asked questions</h2>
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

export default ScreenTimeNotAvailable7Days;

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

const path = "/blog/30-day-phone-reset";
const { title, description, headline } = getRoute(path);
export const faqs = [
  {
    "question": "How long does a digital detox need to be?",
    "answer": "There is no established minimum. A 2022 German trial found that cutting phone use by an hour a day for a single week produced improvements, so meaningful change does not require a month. Thirty days is useful less for the duration than because it is long enough to test whether a change survives a normal week rather than a motivated one."
  },
  {
    "question": "Should I give up my phone completely or just cut back?",
    "answer": "Cut back. In that same trial, people who reduced use by an hour a day and people who gave the phone up entirely both felt better, and complete removal was not the better outcome. It is also far harder to sustain and tends to end in a rebound."
  },
  {
    "question": "What should I actually do in the first week?",
    "answer": "Nothing except measure. Record your daily average, your pickup count and your top two apps from Screen Time, and leave your settings alone. Without a baseline you cannot tell at the end whether anything worked, and most people misjudge which app is the real problem."
  },
  {
    "question": "Why do most January phone resolutions fail?",
    "answer": "Because they are written as intentions rather than changes to the environment. \"Use my phone less\" depends on willpower at the exact moments willpower is lowest. Turning off notifications and scheduling a block change what the phone does, which does not require you to feel strong."
  },
  {
    "question": "Do I need an app for this?",
    "answer": "No. Everything in weeks one, two and four uses settings built into iOS, and week three can be done with Screen Time alone. A dedicated blocker helps only with one specific weakness, which is that you hold the passcode and can undo your own limits whenever you choose."
  },
  {
    "question": "What happens after the 30 days?",
    "answer": "Keep whichever changes cost you least and gave you most, and drop the rest. A reset that ends with you reverting everything on day 31 has told you something useful anyway, which is that the changes were too big. Smaller ones that persist beat larger ones that do not."
  }
];
const schema = blogPostSchema(path, faqs, true);

const ThirtyDayPhoneReset = () => {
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
            <p className="section-label">New year</p>
            <h1>{headline}</h1>
            <PostDates path={path} showModified className="mt-4" />
          </header>
          <p className="blog-callout">{"Four weeks, one change each. Week one you measure and change nothing. Week two you kill notifications. Week three you block the two apps that actually cost you time. Week four you lock it so you cannot quietly undo it. Nothing here asks you to give up your phone, because the research does not support that being better."}</p>
          <h2>{"Why four weeks beats going cold turkey"}</h2>
          <p>{"Most January phone plans fail in the same way. They start on the first with a dramatic rule, break around the fourth, and get abandoned by the second week."}</p>
          <p>{"The evidence favours reduction over removal. A 2022 German study of 619 adults compared cutting phone use by one hour a day for a week against giving the phone up entirely for a week. Both groups felt better. Giving it up completely was not the better option, and it is considerably harder to sustain."}</p>
          <p>{"So this plan reduces and keeps reducing, one change a week, each one small enough to survive a bad day."}</p>
          <h2>{"Week 1: Measure, and change nothing"}</h2>
          <p>{"Resist the urge to start fixing things. You need a baseline you trust."}</p>
          <p>{"Open Settings, then Screen Time. Note three numbers: your daily average, how many times you pick up the phone, and your top two apps. Write them down, because the figure in the app resets weekly and you will want to compare at the end."}</p>
          <p>{"One caution before you panic at the number. Screen Time counts background activity and can combine other devices, so a figure that looks impossible often is. If yours seems far too high, check whether your \""}<Link to="/blog/iphone-screen-time-wrong">Screen Time number is accurate</Link>{"\" before acting on it."}</p>
          <h2>{"Week 2: Cut the notification layer"}</h2>
          <p>{"This is the highest return change in the whole plan and the one people skip."}</p>
          <p>{"Go to Settings, Notifications, and work through the list. Keep calls, messages from actual people, and anything genuinely time-sensitive. Turn off everything else: social apps, news, shopping, games, delivery updates, anything that exists to pull you back."}</p>
          <p>{"You are not reducing usage here. You are removing the thing that starts it. Most sessions begin with an interruption rather than a decision."}</p>
          <h2>{"Week 3: Block the two apps that cost you most"}</h2>
          <p>{"From week one you know which two they are. Only those two. A plan that blocks fourteen apps collapses by Thursday."}</p>
          <p>{"Set a schedule covering the hours where the damage happens, which for most people is evenings and the first hour of the day. The full setup is in our guide to \""}<Link to="/blog/block-apps-at-certain-times-iphone">blocking apps at certain times on iPhone</Link>{"\", including the setting that turns a schedule into an actual block rather than a reminder."}</p>
          <p>{"Block the website version too. Blocking the app and leaving the site open is the most common reason week three quietly fails."}</p>
          <h2>{"Week 4: Lock it, then review"}</h2>
          <p>{"Everything so far can be undone in about ten seconds, which is the whole problem with January plans."}</p>
          <p>{"Set a Screen Time passcode different from your unlock code, and have someone else choose it if you can. Then check \""}<Link to="/blog/screen-time-passcode-backdoor">Screen Time Passcode Recovery</Link>{"\", because if it is active you can reset that passcode with your Apple Account even when a friend set it."}</p>
          <p>{"At the end of the week, compare your Screen Time numbers against what you wrote down on day one."}</p>
          <h2>{"What to do on day 31"}</h2>
          <p>{"Nothing dramatic. The point was never the month."}</p>
          <p>{"Keep the two changes that cost you least and gave you most, which for most people are the notification cull and the evening block. Drop anything that felt like punishment, because that is the part you will abandon in March anyway."}</p>
          <p>{"If the blocking is the piece you want to keep, a blocker without an override button removes the daily decision entirely. Pause is free, so keeping it costs nothing."}</p>
          <p>{"For the longer argument about why resolutions fail, see our guide to \""}<Link to="/blog/reduce-screen-time-new-year">reducing screen time in 2027</Link>{"\"."}</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="phone-reset-faq">
            <h2 id="phone-reset-faq">Frequently asked questions</h2>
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

export default ThirtyDayPhoneReset;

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

const path = "/blog/stop-reinstalling-apps";
const { title, description, headline } = getRoute(path);
const faqs = [
  { question: "Why do I keep reinstalling apps I deleted?", answer: "Because deleting removes the icon and nothing else. Your account, friends, messages and history survive untouched, reinstalling takes seconds, and the website was available the whole time. The reinstall is usually triggered by a genuine need rather than a craving, which is what makes it feel reasonable at the time." },
  { question: "How do I stop myself reinstalling apps on iPhone?", answer: "Set Installing Apps to Don't Allow under Settings, Screen Time, Content and Privacy Restrictions, iTunes and App Store Purchases, then lock it with a Screen Time passcode. Without the passcode you can undo the restriction as quickly as you could have reinstalled the app." },
  { question: "Does blocking app installs stop all downloads?", answer: "Yes. It is a blanket restriction rather than a per-app one, so banking, travel, work and authentication apps are all affected too. Install everything you expect to need before turning it on, because repeatedly switching it off for legitimate downloads is how the restriction ends up permanently off." },
  { question: "Does deleting an app delete my account?", answer: "No. Deleting the app from your phone leaves your account, photos, followers, messages and login completely intact. Deleting the account itself is a separate process on each platform, and on some it involves a waiting period before anything is permanent." },
  { question: "Is it better to delete the app or block it?", answer: "Deleting is cleaner for apps you genuinely do not need. Blocking tends to last longer for anything you depend on, because the dependency is what pulls you back. If you have deleted and reinstalled the same app more than twice, that is good evidence you depend on part of it and blocking is the better fit." },
  { question: "How long does the delete and reinstall cycle usually last?", answer: "Most people describe reinstalling within a few days to a couple of weeks, often prompted by a specific message or login rather than boredom. Some report running the same loop for years. The length tells you less than the repetition does, since a cycle that has run more than twice is unlikely to break on the next attempt without something changing." },
];
const schema = blogPostSchema(path, faqs, true);

const StopReinstallingApps = () => {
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
            <p className="section-label">App blockers</p>
            <h1>{headline}</h1>
            <PostDates path={path} showModified className="mt-4" />
          </header>
          <p className="blog-callout">{"Because deleting the app removes the icon, not the access. Your account, your messages and your history are all still there, reinstalling takes about fifteen seconds, and the website never went anywhere. Nothing about deleting an app adds friction to coming back, which is why the loop repeats."}</p>
          <h2>{"The loop, in order"}</h2>
          <p>{"It runs the same way almost every time."}</p>
          <p>{"You delete the app, usually at night, usually after a session that went longer than you meant. The first two days feel good and slightly empty."}</p>
          <p>{"Around day three or four you notice a gap. Not dramatically. You just do not know something you would have known."}</p>
          <p>{"Then a real reason arrives. Someone asks if you saw what they sent. A link only exists in a message thread. A login somewhere wants that account. The reason is legitimate, which is the important part."}</p>
          <p>{"So you reinstall, and that is not really a decision either. It is a solution to the reason, and it costs fifteen seconds."}</p>
          <h2>{"This is not a willpower problem"}</h2>
          <p>{"Worth saying plainly, because most people reading this think it is."}</p>
          <p>{"Deleting an app is the only habit change where undoing it is free. If you cancel a gym membership you have to rejoin. If you throw out the biscuits you have to go to the shop. If you delete Instagram, it is three taps and everything is exactly as you left it, down to your place in the feed."}</p>
          <p>{"You did not fail at a hard thing. You attempted a thing that has no friction in it."}</p>
          <h2>{"The setting that closes the door"}</h2>
          <p>{"There is one change that makes deletion actually mean something."}</p>
          <p>{"Go to Settings, Screen Time, Content and Privacy Restrictions. Turn it on, open iTunes and App Store Purchases, tap Installing Apps, and set it to Don't Allow."}</p>
          <p>{"Now the App Store cannot install anything. The reinstall stops being fifteen seconds and becomes a deliberate trip into Settings, which is exactly the friction deletion was missing."}</p>
          <p>{"This only holds with a Screen Time passcode on it, ideally one someone else chose. Also check \""}<Link to="/blog/screen-time-passcode-backdoor">Screen Time Passcode Recovery</Link>{"\", because if it is active you can reset that passcode with your Apple Account even when a friend set it."}</p>
          <h2>{"The tradeoff nobody mentions"}</h2>
          <p>{"Blocking installs is not selective. It blocks every download, not just the ones you are avoiding."}</p>
          <p>{"So before you switch it on, install what you will realistically need over the next few months: banking, transport, authentication apps, anything your job might require, and whatever you book travel with. Turning the restriction off and on again every time you need a legitimate app defeats the point, because by the third time you will simply leave it off."}</p>
          <h2>{"The alternative: keep the app, block the app"}</h2>
          <p>{"There is a version of this that avoids the whole problem."}</p>
          <p>{"If the app stays installed but is blocked during the hours that matter, there is nothing to reinstall. The loop cannot run, because step one never happens. You also keep the messages and the account access that pulled you back in the first place, which is usually the real reason the deletion collapsed."}</p>
          <p>{"That is the argument for blocking rather than deleting, and we go through \""}<Link to="/blog/delete-or-block-instagram">when each one is the better choice</Link>{"\" separately."}</p>
          <p>{"Pause is free, so testing whether a block holds better than a deletion costs nothing."}</p>
          <section className="mt-14 border-t border-border pt-8" aria-labelledby="reinstalling-faq">
            <h2 id="reinstalling-faq">Frequently asked questions</h2>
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

export default StopReinstallingApps;

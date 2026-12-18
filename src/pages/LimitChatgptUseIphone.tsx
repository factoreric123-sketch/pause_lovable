import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const path = "/blog/limit-chatgpt-use-iphone";
const { title, description, headline } = getRoute(path);
const schema = blogPostSchema(path, [], true);

const LimitChatgptUseIphone = () => {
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
          <p className="blog-callout">{"There are three doors, not one. Limit the app in Screen Time, block chatgpt.com under Web Content, and turn off the ChatGPT extension inside Siri. Most guides cover the first two and leave the third wide open, which is why people block ChatGPT and then find themselves using it anyway."}</p>
          <h2>{"First, is heavy use actually a problem?"}</h2>
          <p>{"Worth answering honestly before the settings, because most pages covering this are run by addiction treatment centres with an obvious incentive."}</p>
          <p>{"AI addiction is not a clinical diagnosis. A 2025 paper argued against the idea of ChatGPT addiction entirely, pointing out that heavy use on its own does not equal addiction and that treating normal technology adoption as a disorder is premature. Using ChatGPT a lot for work is not a condition."}</p>
          <p>{"There is real evidence on the other side though. A four-week randomised study by the MIT Media Lab and OpenAI followed nearly a thousand ChatGPT users and found that people who spent more time with the chatbot reported more loneliness, more emotional dependence on it, more problematic use, and less time with real people."}</p>
          <p>{"So the honest summary: heavy use is not a disorder, and heavy use is associated with things you probably do not want. A limit is a reasonable response to that. A diagnosis is not."}</p>
          <h2>{"Block 1: the app"}</h2>
          <p>{"Settings, Screen Time, App Limits, Add Limit. Find ChatGPT, set your time, and turn on Block at End of Limit so the app actually locks rather than showing a dismissible notice."}</p>
          <p>{"On iOS 27, App Limits are now Time Allowances, found under Settings, Screen Time, Time Allowances."}</p>
          <p>{"If you would rather restrict it to certain hours than a daily budget, our guide to \""}<Link to="/blog/block-apps-at-certain-times-iphone">blocking apps at certain times on iPhone</Link>{"\" covers scheduling."}</p>
          <h2>{"Block 2: the website"}</h2>
          <p>{"The app limit does not cover chatgpt.com."}</p>
          <p>{"Go to Settings, Screen Time, Content and Privacy Restrictions, Content Restrictions, Web Content. Choose Limit Adult Websites, then add chatgpt.com under Never Allow."}</p>
          <p>{"As with everything in Screen Time, this covers Safari and does not cover \""}<Link to="/blog/blocked-app-still-works-in-browser">Chrome, Firefox or other browsers</Link>{"\", which receive no web filtering at all."}</p>
          <h2>{"Block 3: the one everyone misses"}</h2>
          <p>{"ChatGPT is also built into Siri on supported iPhones, and nothing above touches it."}</p>
          <p>{"Apple documents the control: Settings, Screen Time, Intelligence and Siri, ChatGPT Extension, then Don't Allow."}</p>
          <p>{"On iOS 27 there is a broader version at Settings, Screen Time, Content and Privacy Restrictions, Siri, where you can block Siri AI entirely or switch off individual capabilities. You can also turn the integration off outside Screen Time at Settings, Siri, ChatGPT, Use ChatGPT."}</p>
          <p>{"Skip this step and you have closed two doors out of three, which is why the block feels like it is not working."}</p>
          <h2>{"Making it hold"}</h2>
          <p>{"A limit you can lift in four taps is a reminder rather than a limit."}</p>
          <p>{"Set a Screen Time passcode different from your unlock code. Then check \""}<Link to="/blog/screen-time-passcode-backdoor">Screen Time Passcode Recovery</Link>{"\", because if it is on you can reset that passcode with your Apple Account even when someone else set it."}</p>
          <p>{"Pause is free and blocks apps without an override button, if the daily decision is the part you want gone."}</p>
          <h2>{"Which pattern are you actually in?"}</h2>
          <p>{"Researchers describe three different things people mean by heavy chatbot use: escapist roleplay, emotional attachment to an AI companion, and endless question and answer loops."}</p>
          <p>{"They are not the same problem. A work habit of asking fifty questions a day responds well to a time limit. Attachment to a companion app does not, and a Screen Time setting is the wrong tool for it. If your use is tied to loneliness, anxiety or low mood, that is worth raising with a professional rather than solving with a blocker."}</p>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default LimitChatgptUseIphone;

import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/pause/Footer";
import Navbar from "@/components/pause/Navbar";
import PostDates from "@/components/pause/PostDates";
import { setCanonical, setSocialMeta } from "@/lib/canonical";
import { blogPostSchema } from "@/lib/schema";
import { getRoute } from "@/prerender-routes";

const path = "/blog/block-apps-at-certain-times-iphone";
const { title, description, headline } = getRoute(path);
const schema = blogPostSchema(path, [], true);

const BlockAppsAtCertainTimesIphone = () => {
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
          <p className="blog-callout">{"Use Downtime, called Screen Time Schedule on iOS 27, and turn on Block at Downtime. That is the setting that turns a schedule into an actual block rather than a reminder you can tap past. App Limits control how long you use an app rather than when, and Focus mode does not block anything at all."}</p>
          <h2>{"Three tools, three different jobs"}</h2>
          <p>{"Most guides list Downtime, App Limits and Focus as three ways to do the same thing. They are not. Picking the wrong one is the most common reason scheduled blocking fails."}</p>
          <p>{"Downtime answers when. App Limits answer how long. Focus answers neither, because it hides rather than blocks."}</p>
          <h2>{"Downtime, or Screen Time Schedule on iOS 27"}</h2>
          <p>{"This is the one you want for time-based blocking."}</p>
          <p>{"Go to Settings, Screen Time, Downtime. Turn on Scheduled and set your start and end times. Overnight spans work fine, so 10pm to 7am is no problem."}</p>
          <p>{"Then open Always Allowed and trim it to genuine essentials. Phone, Messages, Maps for most people. Anything left on that list stays available during your window, and this is where people accidentally exempt the exact app they were trying to block."}</p>
          <p>{"On iOS 27 the names changed. Downtime is now Screen Time Schedule, under Settings, Screen Time, Screen Time Schedule, and it works the other way round: you set the windows when each category is available rather than when everything is blocked."}</p>
          <h2>{"App Limits, or Time Allowances on iOS 27"}</h2>
          <p>{"App Limits cap how much you use an app in a day, regardless of when. Reach the limit at noon and the app locks. Do not touch it until 9pm and you still have your full allowance."}</p>
          <p>{"Settings, Screen Time, App Limits, Add Limit. Pick a category or expand it to select individual apps, set your time, and turn on Block at End of Limit."}</p>
          <p>{"Each limit can also carry its own schedule, which is how you give one app different rules on weekdays and weekends."}</p>
          <h2>{"Focus mode does not block apps"}</h2>
          <p>{"Worth being clear about, because plenty of guides suggest it as a blocking method."}</p>
          <p>{"Focus hides apps from your Home Screen and silences their notifications on a schedule. It does not stop them opening. The app is still there in Search and the App Library, and finding it takes about four seconds."}</p>
          <p>{"Focus is genuinely useful for quiet, and useless for restraint. If you have been using it and wondering why it is not working, that is why."}</p>
          <h2>{"The setting that decides whether any of this works"}</h2>
          <p>{"Block at Downtime, and its sibling Block at End of Limit, have to be on."}</p>
          <p>{"Without them, Screen Time shows you a notification when you hit your window or your limit, with "}<Link to="/blog/remove-ignore-limit-screen-time">a button underneath to carry on anyway</Link>{". That is a reminder, not a block, and it is why so many people conclude Screen Time does not work."}</p>
          <h2>{"Making a schedule you cannot skip"}</h2>
          <p>{"Even with those switched on, you can walk into Settings and change the schedule in ten seconds."}</p>
          <p>{"Set a Screen Time passcode, different from your unlock code. On iOS 27 it lives under Manage Screen Time, Lock Screen Time Settings. If someone else chooses it, the schedule becomes something you cannot quietly adjust on a bad evening."}</p>
          <p>{"Also check \u201c"}<Link to="/blog/screen-time-passcode-backdoor">Screen Time Passcode Recovery</Link>{"\u201d, because if it is active you can reset that passcode with your Apple Account even when someone else set it."}</p>
          <p>{"If configuring four settings is more than you want, a blocker with scheduled sessions and no override button does the same job in one place. Pause is free, so trying it costs nothing."}</p>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlockAppsAtCertainTimesIphone;

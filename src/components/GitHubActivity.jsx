
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, RefreshCw, Github } from "lucide-react";

const USERNAME = "sushreeelinas-builds";

const CONTRIBUTION_API =
  `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

const GITHUB_STATS_IMAGE =
  `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${USERNAME}&theme=github_dark`;

const STREAK_IMAGE =
  `https://streak-stats.demolab.com/?user=${USERNAME}` +
  `&theme=dark&hide_border=true&background=080510` +
  `&ring=4ade80&fire=a78bfa&currStreakLabel=4ade80` +
  `&sideNums=a78bfa&sideLabels=4ade80&dates=FFFFFF`;

// Language colors
const LANGUAGE_COLORS = {
  "Jupyter Notebook": "#E36209",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  CSS: "#663399",
  Python: "#3572A5",
  TypeScript: "#3178C6",
  Java: "#B07219",
  "C++": "#F34B7D",
  C: "#555555",
  PHP: "#4F5D95",
  Shell: "#89E051",
  Go: "#00ADD8",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Vue: "#41B883",
};

const getLanguageColor = (language) =>
  LANGUAGE_COLORS[language] || "#A78BFA";

const getContributionLevel = (count, maxCount) => {
  if (count === 0) return 0;

  const ratio = count / Math.max(maxCount, 1);

  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;

  return 4;
};

// Convert contribution data into calendar weeks
const getCalendarWeeks = (contributions) => {
  if (!contributions.length) return [];

  const firstDate = new Date(`${contributions[0].date}T00:00:00`);
  const lastDate = new Date(
    `${contributions[contributions.length - 1].date}T00:00:00`
  );

  const start = new Date(firstDate);
  start.setDate(start.getDate() - start.getDay());

  const contributionMap = new Map(
    contributions.map((day) => [day.date, day])
  );

  const weeks = [];
  let currentWeek = [];
  const cursor = new Date(start);

  while (cursor <= lastDate || currentWeek.length > 0) {
    const dateKey = [
      cursor.getFullYear(),
      String(cursor.getMonth() + 1).padStart(2, "0"),
      String(cursor.getDate()).padStart(2, "0"),
    ].join("-");

    const day = contributionMap.get(dateKey);

    currentWeek.push({
      date: dateKey,
      count: day?.count || 0,
      level: day?.level || 0,
    });

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];

      if (cursor >= lastDate) break;
    }

    cursor.setDate(cursor.getDate() + 1);

    if (cursor > lastDate && currentWeek.length === 0) break;
  }

  return weeks;
};

export default function GitHubActivity() {
  const reduceMotion = useReducedMotion();

  // Contribution states
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Language states
  const [languages, setLanguages] = useState([]);
  const [languageLoading, setLanguageLoading] = useState(true);
  const [languageError, setLanguageError] = useState("");

  // Fetch GitHub contributions
  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(CONTRIBUTION_API);

      if (!response.ok) {
        throw new Error("Unable to load GitHub data.");
      }

      const data = await response.json();
      setContributions(data.contributions || []);
    } catch {
      setError(
        "GitHub activity is temporarily unavailable. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  // Fetch actual programming languages from GitHub
  useEffect(() => {
    const controller = new AbortController();

    const fetchGitHubLanguages = async () => {
      try {
        setLanguageLoading(true);
        setLanguageError("");

        // Get public repositories
        const response = await fetch(
          `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load GitHub language data.");
        }

        const repos = await response.json();

        // Exclude forked repositories
        const ownRepos = repos.filter((repo) => !repo.fork);

        // Get language bytes from each repository
        const languageResults = await Promise.all(
          ownRepos.map(async (repo) => {
            try {
              const languageResponse = await fetch(repo.languages_url, {
                signal: controller.signal,
              });

              return languageResponse.ok
                ? await languageResponse.json()
                : {};
            } catch (err) {
              if (err.name === "AbortError") throw err;
              return {};
            }
          })
        );

        // Combine language usage
        const totals = {};

        languageResults.forEach((repoLanguages) => {
          Object.entries(repoLanguages).forEach(([language, bytes]) => {
            totals[language] = (totals[language] || 0) + bytes;
          });
        });

        const totalBytes = Object.values(totals).reduce(
          (sum, bytes) => sum + bytes,
          0
        );

        const result = Object.entries(totals)
          .map(([name, bytes]) => ({
            name,
            bytes,
            percentage: totalBytes
              ? (bytes / totalBytes) * 100
              : 0,
          }))
          .sort((a, b) => b.bytes - a.bytes);

        setLanguages(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setLanguageError(
            err.message || "Unable to fetch language data."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLanguageLoading(false);
        }
      }
    };

    fetchGitHubLanguages();

    return () => controller.abort();
  }, []);

  // Total contributions
  const totalContributions = useMemo(
    () => contributions.reduce((sum, day) => sum + day.count, 0),
    [contributions]
  );

  const maxContribution = useMemo(
    () => Math.max(0, ...contributions.map((day) => day.count)),
    [contributions]
  );

  const weeks = useMemo(
    () => getCalendarWeeks(contributions),
    [contributions]
  );

  // Month labels
  const monthLabels = useMemo(() => {
    const labels = [];

    weeks.forEach((week, index) => {
      const firstDay = week.find(
        (day) => new Date(`${day.date}T00:00:00`).getDate() === 1
      );

      if (firstDay) {
        const date = new Date(`${firstDay.date}T00:00:00`);

        labels.push({
          index,
          label: date.toLocaleString("en-US", {
            month: "short",
          }),
        });
      }
    });

    return labels;
  }, [weeks]);

  const levelColors = [
    "bg-[#171322]",
    "bg-[#123b2b]",
    "bg-[#087a43]",
    "bg-[#22c55e]",
    "bg-[#86efac]",
  ];

  const getLevel = (day) => {
    if (day.count === 0) return 0;

    if (day.level >= 1 && day.level <= 4) {
      return day.level;
    }

    return getContributionLevel(day.count, maxContribution);
  };

  const formattedDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  // Common animation
  const cardAnimation = {
    initial: reduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
    },
  };

  // Reusable image card
  const ImageCard = ({
    title,
    highlight,
    image,
    alt,
    description,
    borderColor = "border-violet-500/30",
    glowColor = "bg-violet-500/20",
    delay = 0,
  }) => (
    <motion.div
      {...cardAnimation}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : delay,
      }}
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border ${borderColor} bg-[#080510]/90 p-3 shadow-[0_0_25px_rgba(139,92,246,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-green-400/60 hover:shadow-[0_0_30px_rgba(74,222,128,0.13)] sm:p-4`}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${glowColor} blur-[65px]`}
      />

      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-green-500/15 blur-[65px]" />

      <div className="relative mb-4 text-center">
        <h3 className="text-base font-extrabold tracking-[1.5px] sm:text-lg">
          <span className="text-green-400">{title}</span>{" "}
          <span className="text-pink-400">{highlight}</span>
        </h3>

        <div className="mx-auto mt-2 h-[2px] w-10 rounded-full bg-gradient-to-r from-green-400 to-pink-400" />
      </div>

      <motion.div
        whileHover={reduceMotion ? {} : { scale: 1.02 }}
        className="relative mt-auto flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-[#080510]/70 p-2"
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="block h-auto w-full rounded-md"
        />
      </motion.div>

      <p className="relative mt-3 text-center text-[9px] text-zinc-500">
        {description}
      </p>
    </motion.div>
  );

  return (
    <section
      id="github-activity"
      className="relative isolate w-full overflow-hidden bg-[#030107] px-5 py-12 text-white sm:px-8 lg:px-16"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-[#030107] via-[#090516] to-[#020906]" />

      {/* ANIMATED GRID */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : { backgroundPosition: ["0px 0px", "50px 50px"] }
        }
        transition={{
          duration: 15,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.16]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(74,222,128,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167,139,250,0.22) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* VIOLET GLOW */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 80, -35, 0],
                y: [0, 45, -25, 0],
                scale: [1, 1.2, 0.9, 1],
              }
        }
        transition={{
          duration: 17,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 -top-20 -z-10 h-[420px] w-[420px] rounded-full bg-violet-700/30 blur-[130px]"
      />

      {/* GREEN GLOW */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -70, 35, 0],
                y: [0, 55, -30, 0],
                scale: [1, 1.15, 0.9, 1],
              }
        }
        transition={{
          duration: 19,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-green-500/25 blur-[140px]"
      />

      {/* BOTTOM GLOW */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : { x: [0, 45, -30, 0], y: [0, -35, 25, 0] }
        }
        transition={{
          duration: 16,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[-180px] left-[30%] -z-10 h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[130px]"
      />

      {/* FLOATING PARTICLES */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion ? {} : { y: [0, -22, 0], x: [0, 12, 0] }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
        }}
        className="pointer-events-none absolute left-[8%] top-20 h-8 w-8 rounded-full bg-violet-400/80 shadow-[0_0_25px_8px_rgba(167,139,250,0.45)] blur-[1px]"
      />

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion ? {} : { y: [0, 20, 0], x: [0, -12, 0] }
        }
        transition={{
          duration: 7,
          repeat: reduceMotion ? 0 : Infinity,
          repeatType: "reverse",
        }}
        className="pointer-events-none absolute right-[9%] top-28 h-7 w-7 rounded-full bg-green-400/90 shadow-[0_0_30px_8px_rgba(74,222,128,0.45)] blur-[1px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <motion.div
          {...cardAnimation}
          className="relative mb-12 text-center"
        >
          <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-6xl font-black tracking-[12px] text-white/[0.035] sm:text-8xl lg:text-9xl">
            GITHUB
          </span>

          <h2 className="text-2xl font-bold tracking-[2px] text-white sm:text-4xl lg:text-5xl">
            <span className="text-green-400 drop-shadow-[0_0_12px_rgba(74,222,128,0.8)]">
              —
            </span>{" "}
            GITHUB ACTIVITY{" "}
            <span className="text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.8)]">
              —
            </span>
          </h2>
        </motion.div>

        {/* CONTRIBUTION CALENDAR */}
        <motion.div
          {...cardAnimation}
          className="group relative overflow-hidden rounded-xl border border-violet-500/25 bg-[#080510]/85 p-3 shadow-[0_0_25px_rgba(139,92,246,0.08),0_20px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-500 hover:border-green-400/50 sm:p-5"
        >
          <div className="pointer-events-none absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-violet-400 to-green-400 opacity-70" />

          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-600/20 blur-[70px]" />

          <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100 sm:text-base">
                {loading
                  ? "Loading GitHub activity..."
                  : `${totalContributions.toLocaleString()} contributions in the last year`}
              </h3>

              <p className="mt-1 text-[10px] text-green-300/70 sm:text-xs">
                @{USERNAME}
              </p>
            </div>

            <button
              type="button"
              onClick={fetchGitHubData}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-lg border border-violet-400/25 bg-violet-500/[0.06] px-2.5 py-1.5 text-[10px] text-zinc-300 transition-all duration-300 hover:border-green-400/60 hover:bg-green-400/10 hover:text-green-300 disabled:opacity-50 sm:text-xs"
            >
              <RefreshCw
                size={12}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {error ? (
            <div className="rounded-lg border border-red-400/20 bg-red-400/5 p-5 text-center">
              <p className="text-xs text-red-300">{error}</p>

              <button
                onClick={fetchGitHubData}
                className="mt-2 text-xs text-green-300 underline"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="flex h-24 items-center justify-center">
              <RefreshCw
                className="animate-spin text-violet-400"
                size={23}
              />
            </div>
          ) : (
            <>
              <div className="overflow-x-auto pb-2">
                <div className="min-w-[560px]">

                  {/* MONTH LABELS */}
                  <div
                    className="mb-1.5 grid gap-[3px]"
                    style={{
                      gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {weeks.map((_, index) => {
                      const month = monthLabels.find(
                        (item) => item.index === index
                      );

                      return (
                        <div
                          key={index}
                          className="h-4 whitespace-nowrap text-[9px] text-zinc-500 sm:text-[10px]"
                        >
                          {month?.label}
                        </div>
                      );
                    })}
                  </div>

                  {/* CONTRIBUTION SQUARES */}
                  <div className="grid grid-cols-[22px_1fr] gap-1.5">
                    <div className="grid grid-rows-7 gap-[3px] text-[9px] text-zinc-500">
                      <span />
                      <span>Mon</span>
                      <span />
                      <span>Wed</span>
                      <span />
                      <span>Fri</span>
                      <span />
                    </div>

                    <div
                      className="grid gap-[3px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, weekIndex) => (
                        <div
                          key={weekIndex}
                          className="grid grid-rows-7 gap-[3px]"
                        >
                          {week.map((day) => (
                            <motion.div
                              key={day.date}
                              title={`${day.count} contributions on ${formattedDate(day.date)}`}
                              whileHover={
                                reduceMotion
                                  ? {}
                                  : { scale: 1.4, zIndex: 10 }
                              }
                              className={`aspect-square w-full min-w-[5px] cursor-pointer rounded-[2px] ${levelColors[getLevel(day)]} transition-all duration-200 hover:ring-1 hover:ring-green-300 hover:shadow-[0_0_10px_rgba(74,222,128,0.8)]`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CALENDAR LEGEND */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-zinc-500 transition hover:text-violet-300 sm:text-xs"
                >
                  Learn how contributions work ↗
                </a>

                <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                  <span>Less</span>

                  {levelColors.map((color, index) => (
                    <span
                      key={index}
                      className={`h-2.5 w-2.5 rounded-[2px] ${color}`}
                    />
                  ))}

                  <span>More</span>
                </div>
              </div>
            </>
          )}

          <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-green-400 via-violet-500 to-green-400 opacity-60" />
        </motion.div>

      {/* THREE COMPACT GITHUB CARDS */}
<div className="mt-8 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">

{/* LEFT - GITHUB STATS */}
<motion.div
  {...cardAnimation}
  transition={{
    duration: reduceMotion ? 0 : 0.7,
    delay: reduceMotion ? 0 : 0.1,
  }}
  className="group relative flex h-48 min-w-0 flex-col overflow-hidden rounded-xl border border-green-400/30 bg-black p-0 shadow-[0_0_20px_rgba(74,222,128,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
>
  {/* CARD GLOW */}
  <div className="pointer-events-none absolute -left-10 -bottom-10 h-24 w-24 rounded-full bg-green-500/15 blur-[55px]" />

  <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-violet-500/15 blur-[55px]" />

  {/* HEADING */}
  <div className="relative z-10 mb-1 pt-2 text-center">
    <h3 className="text-sm font-extrabold tracking-[1.5px]">
      <span className="text-green-400">GITHUB</span>{" "}
      <span className="text-pink-400">STATS</span>
    </h3>

    <div className="mx-auto mt-1 h-[2px] w-8 rounded-full bg-gradient-to-r from-green-400 to-pink-400" />
  </div>

  {/* IMAGE CONTENT */}
  <motion.div
    whileHover={reduceMotion ? {} : { scale: 1.02 }}
    className="relative z-10 flex flex-1 items-center justify-center overflow-hidden px-2 py-1"
  >
    <img
      src={GITHUB_STATS_IMAGE}
      alt={`${USERNAME}'s GitHub profile summary statistics`}
      className="h-full max-h-full w-full object-contain transition-transform duration-500"
      loading="lazy"
    />
  </motion.div>
</motion.div>


  {/* CENTER - GITHUB STREAK */}
  <motion.div
    {...cardAnimation}
    transition={{
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : 0.15,
    }}
    className="group relative flex h-48 min-w-0 flex-col overflow-hidden rounded-xl border border-green-400/30 bg-[#080510]/90 p-0 shadow-[0_0_20px_rgba(74,222,128,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/60"
  >
    {/* GLOW */}
    <div className="pointer-events-none absolute -left-10 -bottom-10 h-24 w-24 rounded-full bg-green-500/15 blur-[55px]" />

    {/* HEADING */}
    <div className="relative mb-1 pt-2 text-center">
      <h3 className="text-sm font-extrabold tracking-[1.5px]">
        <span className="text-green-400">GITHUB</span>{" "}
        <span className="text-pink-400">STREAK</span>
      </h3>
      <div className="mx-auto mt-1 h-[2px] w-8 rounded-full bg-gradient-to-r from-green-400 to-pink-400" />
    </div>

    {/* IMAGE */}
    <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 py-1">
      <img
        src={STREAK_IMAGE}
        alt={`${USERNAME}'s GitHub streak statistics`}
        className="max-h-full w-full object-contain"
        loading="lazy"
      />
    </div>
  </motion.div>


  {/* RIGHT - MOST USED LANGUAGES */}
  <motion.div
    {...cardAnimation}
    transition={{
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : 0.2,
    }}
    className="group relative flex h-48 min-w-0 flex-col overflow-hidden rounded-xl border border-violet-500/30 bg-[#080510]/90 p-0 shadow-[0_0_20px_rgba(139,92,246,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-green-400/60"
  >
    {/* GLOWS */}
    <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-pink-500/15 blur-[55px]" />
    <div className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-green-500/15 blur-[55px]" />

    {/* HEADING */}
    <div className="relative mb-1 pt-2 text-center">
      <h3 className="text-sm font-extrabold tracking-[1.5px]">
        <span className="text-green-400">MOST USED</span>{" "}
        <span className="text-pink-400">LANGUAGES</span>
      </h3>
      <div className="mx-auto mt-1 h-[2px] w-8 rounded-full bg-gradient-to-r from-green-400 to-pink-400" />
    </div>

    {/* LANGUAGE CONTENT */}
    <motion.div
      whileHover={reduceMotion ? {} : { scale: 1.01 }}
      className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#080510]/70 px-3 py-2"
    >
      {languageLoading ? (
        <div className="flex items-center justify-center gap-2 text-xs text-violet-300">
          <RefreshCw size={14} className="animate-spin" />
          Loading language data...
        </div>
      ) : languageError ? (
        <div className="flex items-center justify-center text-center text-xs text-red-300">
          {languageError}
        </div>
      ) : languages.length === 0 ? (
        <div className="flex items-center justify-center text-center text-xs text-zinc-400">
          No public language data found.
        </div>
      ) : (
        <>
          {/* LANGUAGE BAR */}
          <div className="mb-3 flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            {languages.map((language) => (
              <div
                key={language.name}
                title={`${language.name}: ${language.percentage.toFixed(2)}%`}
                className="h-full transition-all duration-700"
                style={{
                  width: `${language.percentage}%`,
                  backgroundColor: getLanguageColor(language.name),
                }}
              />
            ))}
          </div>

          {/* TOP SIX LANGUAGES */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-2">
            {languages.slice(0, 6).map((language) => (
              <div
                key={language.name}
                className="flex min-w-0 items-center gap-1.5"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: getLanguageColor(language.name),
                  }}
                />
                <span className="truncate text-[11px] text-teal-300">
                  {language.name}{" "}
                  <span className="text-zinc-200">
                    {language.percentage.toFixed(2)}%
                  </span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  </motion.div>

</div>

        {/* GITHUB PROFILE BUTTON */}
        <motion.div
          {...cardAnimation}
          className="mt-10 flex justify-center"
        >
          <motion.a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduceMotion ? {} : { y: -3, scale: 1.03 }}
            whileTap={reduceMotion ? {} : { scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-lg border border-green-400/40 bg-green-400/[0.06] px-5 py-2.5 text-xs font-semibold text-green-300 shadow-[0_0_12px_rgba(74,222,128,0.08)] transition-all duration-300 hover:border-green-300 hover:bg-green-400/15 hover:text-white hover:shadow-[0_0_25px_rgba(74,222,128,0.3)]"
          >
            <Github
              size={15}
              className="transition-transform duration-300 group-hover:rotate-12"
            />

            View GitHub Profile

            <ExternalLink size={13} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

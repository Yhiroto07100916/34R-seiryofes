<template>
  <main class="home-page">
    <section class="hero">
      <div class="hero-frame is-playing">
        <div class="hero-film film-left" aria-hidden="true">
          <span v-for="n in 9" :key="`left-${n}`" />
        </div>

        <div class="film-frames">
          <div class="film-cell film-cell-top" aria-hidden="true">
            <span class="film-cell-label">34R CLASS PRODUCTION</span>
          </div>

          <div class="film-cell film-cell-main">
            <div class="hero-content">
              <p class="hero-overline">SEIRYO FESTIVAL {{ siteStatus?.event_year || 2027 }}</p>
              <p class="hero-present">A STORY MADE BY 34R</p>
              <h1>今夜、<br class="mobile-break">ロマンス劇場で</h1>
              <div class="hero-rule"><span>34</span><span>R</span></div>
              <p class="hero-caption">ONE CLASS, ONE STORY.</p>
            </div>
          </div>

          <div class="film-cell film-cell-bottom" aria-hidden="true">
            <span class="film-cell-label">OUR STORY, OUR FESTIVAL.</span>
          </div>
        </div>

        <div class="hero-film film-right" aria-hidden="true">
          <span v-for="n in 9" :key="`right-${n}`" />
        </div>
      </div>
    </section>

    <div ref="storyWorld" class="story-world">
      <HomeFilmLayer />
      <div class="home-content">
    <section class="content-section news-section">
      <div class="section-heading">
        <div>
          <p class="section-kicker">LATEST INFORMATION</p>
          <h2>News<span>.</span></h2>
        </div>
        <NuxtLink v-if="canViewNews" to="/news" class="section-link">
          ALL NEWS <span>↗</span>
        </NuxtLink>
      </div>

      <div v-if="newsLoading" class="loading-lines" aria-label="お知らせを読み込み中">
        <div v-for="n in 3" :key="n" class="loading-line" />
      </div>
      <div v-else-if="!canViewNews" class="empty-state">
        お知らせを閲覧する権限がありません。
      </div>
      <div v-else-if="newsList.length === 0" class="empty-state">
        現在掲載されているお知らせはありません。
      </div>
      <div v-else class="news-list">
        <NuxtLink
          v-for="item in newsList.slice(0, 3)"
          :key="item.id"
          :to="`/news/${item.id}`"
          class="news-item"
        >
          <time class="news-date">{{ formatNewsDate(item.created_at) }}</time>
          <div class="news-main">
            <span v-if="item.is_important === 1" class="news-tag important">IMPORTANT</span>
            <span v-else class="news-tag">NEWS</span>
            <strong>{{ item.title }}</strong>
          </div>
          <span class="news-arrow">↗</span>
        </NuxtLink>
      </div>
    </section>

    <section class="content-section today-section">
      <div class="section-heading">
        <div>
          <p class="section-kicker">WHAT'S HAPPENING</p>
          <h2>Today<span>.</span></h2>
        </div>
        <div class="today-date">{{ todayLabel }}</div>
      </div>

      <div class="today-list">
        <template v-if="calendarLoading || tasksLoading">
          <div v-for="n in 2" :key="n" class="today-row loading-row" />
        </template>
        <template v-else>
          <NuxtLink
            v-for="event in todayEvents"
            :key="`event-${event.id}`"
            to="/calendar"
            class="today-row"
          >
            <span class="today-type">予定</span>
            <span class="today-title">{{ event.title }}</span>
            <span class="today-meta">{{ formatEventTime(event) }}</span>
            <span class="today-arrow">↗</span>
          </NuxtLink>

          <NuxtLink
            v-for="task in todayTasks"
            :key="`task-${task.id}`"
            to="/tasks"
            class="today-row"
          >
            <span class="today-type task-type">タスク</span>
            <span class="today-title">{{ task.title }}</span>
            <span class="today-meta">{{ task.priority === 'urgent' ? '至急' : '期限' }}</span>
            <span class="today-arrow">↗</span>
          </NuxtLink>

          <div v-if="!canViewCalendar && !canViewTasks" class="empty-state">
            今日の予定・タスクを表示する権限がありません。
          </div>
          <div v-else-if="todayEvents.length === 0 && todayTasks.length === 0" class="empty-state">
            今日の予定・タスクはありません。
          </div>
        </template>
      </div>

      <div class="today-footer">
        <NuxtLink v-if="canViewCalendar" to="/calendar">カレンダーを見る <span>↗</span></NuxtLink>
        <NuxtLink v-if="canViewTasks" to="/tasks">タスクを見る <span>↗</span></NuxtLink>
      </div>
    </section>

    <footer class="home-footer">
      <div class="footer-mark">34R</div>
      <div class="footer-copy">
        <strong>{{ siteStatus?.event_name || '星陵祭' }}</strong>
        <span>{{ siteStatus?.event_year || 2027 }} · CLASS 34R</span>
      </div>
      <p>OUR STORY, OUR FESTIVAL.</p>
    </footer>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import HomeFilmLayer from '~/components/home/HomeFilmLayer.vue'
import { useHomeScrollColor } from '~/composables/useHomeScrollColor'
import type { CalendarEvent, News, Task } from '~/composables/useApi'
import { useApi } from '~/composables/useApi'
import { useAuthStore } from '~/stores/auth'
import { getDefaultTimeZone } from '~/utils/jst'

definePageMeta({
  middleware: 'auth',
})

const siteStatus = useSiteStatus()
const storyWorld = ref<HTMLElement | null>(null)
useHomeScrollColor(storyWorld)
const auth = useAuthStore()
const { getNews, getCalendarEvents, getTasks } = useApi()

const newsList = ref<News[]>([])
const todayEvents = ref<CalendarEvent[]>([])
const todayTasks = ref<Task[]>([])
const newsLoading = ref(false)
const calendarLoading = ref(false)
const tasksLoading = ref(false)

const canViewNews = computed(() => auth.hasPermission('news.view'))
const canViewCalendar = computed(() => auth.hasPermission('schedule.view'))
const canViewTasks = computed(() => auth.hasPermission('tasks.view'))

const now = ref(new Date())
const todayKey = computed(() => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: siteStatus.value?.timezone || getDefaultTimeZone(),
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now.value)
  const part = (type: string) => parts.find(item => item.type === type)?.value || ''
  return `${part('year')}-${part('month')}-${part('day')}`
})

const todayLabel = computed(() => new Intl.DateTimeFormat('ja-JP', {
  timeZone: siteStatus.value?.timezone || getDefaultTimeZone(),
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}).format(now.value))

const formatNewsDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: siteStatus.value?.timezone || getDefaultTimeZone(),
    month: '2-digit',
    day: '2-digit',
  }).format(date).replace('/', '.')
}

const formatEventTime = (event: CalendarEvent) => {
  if (event.is_all_day) return '終日'
  const date = new Date(event.starts_at)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: siteStatus.value?.timezone || getDefaultTimeZone(),
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

const loadHomeData = async () => {
  if (canViewNews.value) {
    newsLoading.value = true
    try {
      const response = await getNews()
      newsList.value = response.news
        .slice()
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    } catch (error) {
      console.error('Failed to load home news:', error)
    } finally {
      newsLoading.value = false
    }
  }

  if (canViewCalendar.value) {
    calendarLoading.value = true
    try {
      const response = await getCalendarEvents(
        `${todayKey.value}T00:00:00+09:00`,
        `${todayKey.value}T23:59:59+09:00`,
      )
      todayEvents.value = response.events
        .slice()
        .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())
    } catch (error) {
      console.error('Failed to load today calendar events:', error)
    } finally {
      calendarLoading.value = false
    }
  }

  if (canViewTasks.value) {
    tasksLoading.value = true
    try {
      const response = await getTasks('class')
      todayTasks.value = response.tasks
        .filter(task => task.status !== 'done' && task.due_at?.slice(0, 10) === todayKey.value)
        .sort((a, b) => {
          const priority = { urgent: 0, high: 1, medium: 2, low: 3 }
          return priority[a.priority] - priority[b.priority]
        })
    } catch (error) {
      console.error('Failed to load today tasks:', error)
    } finally {
      tasksLoading.value = false
    }
  }
}

onMounted(() => {
  loadHomeData()
})
</script>

<style scoped>
.home-page {
  --ink: #171719;
  --paper: #ffffff;
  --red: #813d48;
  --gold: #c5a56d;
  --blue: #7295a0;
  --muted: #857c70;
  --line: rgba(23, 23, 25, .17);
  min-height: 100%;
  overflow-x: clip;
  background: #ffffff;
  color: var(--ink);
  font-family: "Noto Sans JP", sans-serif;
}

.story-world {
  position: relative;
  isolation: isolate;
  overflow: clip;
  background: #fff;
  --color-progress: 0;
}
.home-content {
  position: relative;
  z-index: 1;
  filter: grayscale(calc(1 - var(--color-progress)));
  will-change: filter;
}

.hero {
  min-height: 100svh;
  height: 100svh;
  overflow: hidden;
  padding: 0;
  background: #080808;
  color: var(--ink);
}

.hero-frame {
  display: grid;
  grid-template-columns: clamp(42px, 8vw, 92px) minmax(0, 1fr) clamp(42px, 8vw, 92px);
  width: 100%;
  height: 100%;
  min-height: 0;
  background: #080808;
}

/* The film advances through the projector gate, then settles on the title frame. */
.hero-frame.is-playing .film-frames {
  animation: film-advance 1.9s cubic-bezier(.2,.72,.22,1) both;
  transform-origin: center;
}
.hero-frame.is-playing .film-cell {
  animation: film-flicker 1.9s steps(1, end) both;
}
.hero-frame.is-playing .hero-content {
  animation: title-reveal 1.15s ease-out .85s both;
}
.hero-frame.is-playing .hero-film span {
  animation: sprocket-flash .16s steps(2, end) 5 both;
}
.hero-frame.is-playing .hero-film span:nth-child(2n) { animation-delay: .08s; }
.hero-frame.is-playing .hero-film span:nth-child(3n) { animation-delay: .16s; }


.hero-film {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  padding: 18px 0;
  background: #080808;
}
.hero-film span {
  display: block;
  width: clamp(20px, 4vw, 38px);
  height: clamp(18px, 5.5vh, 31px);
  flex: 0 0 auto;
  border-radius: 6px;
  background: linear-gradient(145deg, #777 0%, #e8e8e8 48%, #555 100%);
  box-shadow: inset 0 1px 3px rgba(255,255,255,.65), 0 1px 5px rgba(0,0,0,.65);
}
.film-frames {
  display: grid;
  min-width: 0;
  min-height: 0;
  grid-template-rows: 1fr 2fr 1fr;
  gap: clamp(7px, 1.5vh, 15px);
  padding: 0;
  background: #080808;
}
.film-cell {
  position: relative;
  display: flex;
  min-height: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 45%, #fff 0%, #e8e8e8 48%, #aaa 100%),
    #d0d0d0;
  box-shadow: inset 0 0 34px rgba(0,0,0,.18);
}
.film-cell::after {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(0,0,0,.16);
  content: "";
  pointer-events: none;
}
.film-cell-top, .film-cell-bottom {
  background:
    radial-gradient(ellipse at 50% 40%, #fff 0%, #ddd 65%, #999 100%);
}
.film-cell-label {
  color: rgba(35,35,35,.58);
  font-family: Georgia, serif;
  font-size: clamp(8px, 1vw, 12px);
  font-style: italic;
  letter-spacing: .12em;
}
.hero-content {
  z-index: 1;
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 18px;
  text-align: center;
}
.hero-overline, .hero-caption, .hero-present {
  margin: 0;
  color: #555;
  font-family: Georgia, serif;
  font-size: 10px;
  letter-spacing: .22em;
}
.hero-present {
  margin-top: 28px;
  color: rgba(35,35,35,.72);
  font-size: 11px;
}
.hero h1 {
  margin: 22px 0 24px;
  color: #29211a;
  font-family: "Yu Mincho", "Hiragino Mincho ProN", serif;
  font-size: clamp(34px, 6.2vw, 76px);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: .08em;
}
.mobile-break { display: none; }
.hero-rule {
  display: flex;
  align-items: center;
  gap: 13px;
  width: min(260px, 70%);
  color: #555;
  font-family: Georgia, serif;
  font-size: 12px;
}
.hero-rule::before, .hero-rule::after {
  content: "";
  height: 1px;
  flex: 1;
  background: #777;
}
.hero-caption { margin-top: 23px; font-size: 9px; }

.content-section {
  width: min(100% - 48px, 1080px);
  margin: 0 auto;
  padding: 76px 0 18px;
}
.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
}
.section-kicker {
  margin: 0 0 8px;
  color: var(--red);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .2em;
}
.section-heading h2 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(34px, 5vw, 48px);
  font-weight: 400;
  line-height: 1;
}
.section-heading h2 span { color: var(--red); }
.section-link {
  padding-bottom: 5px;
  color: var(--red);
  font-family: Georgia, serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .12em;
  text-decoration: none;
}
.section-link span { margin-left: 8px; }
.news-list { border-top: 1px solid var(--line); }
.news-item {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) 22px;
  align-items: center;
  gap: 18px;
  padding: 20px 5px;
  border-bottom: 1px solid var(--line);
  color: inherit;
  text-decoration: none;
  transition: padding .2s ease, color .2s ease;
}
.news-item:hover { padding-right: 12px; padding-left: 12px; color: var(--red); }
.news-date {
  color: var(--muted);
  font-family: Georgia, serif;
  font-size: 12px;
  letter-spacing: .05em;
}
.news-main { display: flex; align-items: center; gap: 13px; min-width: 0; }
.news-main strong { overflow: hidden; font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.news-tag {
  flex: 0 0 auto;
  padding: 4px 7px;
  background: rgba(114, 149, 160, .18);
  color: #4c737e;
  font-family: Georgia, serif;
  font-size: 8px;
  letter-spacing: .08em;
}
.news-tag.important { background: rgba(129, 61, 72, .12); color: var(--red); }
.news-arrow { color: var(--gold); text-align: right; }
.today-section { padding-top: 85px; padding-bottom: 85px; }
.today-date { color: var(--muted); font-family: Georgia, serif; font-size: 13px; }
.today-list { border-top: 1px solid var(--line); }
.today-row {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) 100px 22px;
  align-items: center;
  gap: 16px;
  min-height: 67px;
  padding: 13px 5px;
  border-bottom: 1px solid var(--line);
  color: inherit;
  text-decoration: none;
  transition: padding .2s ease, background .2s ease;
}
.today-row:hover { padding-right: 12px; padding-left: 12px; background: rgba(255,255,255,.35); }
.today-type {
  justify-self: start;
  min-width: 55px;
  padding: 5px 8px;
  background: rgba(114, 149, 160, .2);
  color: #4c737e;
  font-size: 10px;
  text-align: center;
}
.task-type { background: rgba(197, 165, 109, .22); color: #876b3e; }
.today-title { min-width: 0; font-size: 14px; font-weight: 600; overflow-wrap: anywhere; }
.today-meta { color: var(--muted); font-size: 11px; text-align: right; }
.today-arrow { color: var(--gold); text-align: right; }
.today-footer {
  display: flex;
  justify-content: flex-end;
  gap: 24px;
  padding-top: 17px;
}
.today-footer a {
  color: var(--red);
  font-size: 11px;
  font-weight: 700;
  text-decoration: none;
}
.today-footer a span { margin-left: 7px; }
.empty-state { padding: 27px 5px; color: var(--muted); font-size: 12px; }
.loading-lines { border-top: 1px solid var(--line); }
.loading-line, .loading-row {
  height: 60px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(90deg, transparent, rgba(129,61,72,.07), transparent);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
.loading-row { height: 67px; }
@keyframes shimmer { to { background-position: -200% 0; } }
.home-footer {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 35px clamp(24px, 7vw, 90px);
  background: #fff;
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.footer-mark {
  color: var(--gold);
  font-family: Georgia, serif;
  font-size: 38px;
  letter-spacing: -.08em;
}
.footer-copy { display: flex; flex-direction: column; gap: 4px; }
.footer-copy strong { font-family: "Yu Mincho", serif; font-size: 13px; font-weight: 500; }
.footer-copy span, .home-footer p {
  color: rgba(23,23,25,.5);
  font-family: Georgia, serif;
  font-size: 8px;
  letter-spacing: .14em;
}
.home-footer p { margin: 0 0 0 auto; }

@keyframes film-advance {
  0% { transform: translateY(-24%); filter: brightness(.35) blur(1px); }
  42% { transform: translateY(9%); filter: brightness(1.3) blur(0); }
  58% { transform: translateY(-4%); filter: brightness(.75); }
  72% { transform: translateY(2%); filter: brightness(1.12); }
  86% { transform: translateY(-1%); filter: brightness(.95); }
  100% { transform: translateY(0); filter: brightness(1); }
}
@keyframes film-flicker {
  0%, 38%, 52%, 68%, 82% { opacity: .72; }
  12%, 44%, 60%, 76%, 92%, 100% { opacity: 1; }
}
@keyframes title-reveal {
  0% { opacity: 0; transform: scale(1.035); filter: blur(5px); }
  100% { opacity: 1; transform: scale(1); filter: blur(0); }
}
@keyframes sprocket-flash {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.8); }
}
@media (prefers-reduced-motion: reduce) {
  .hero-frame.is-playing .film-frames,
  .hero-frame.is-playing .film-cell,
  .hero-frame.is-playing .hero-content,
  .hero-frame.is-playing .hero-film span {
    animation: none !important;
  }
}

@media (max-width: 640px) {
  .hero { min-height: 100svh; height: 100svh; }
  .hero-frame { grid-template-columns: 42px minmax(0,1fr) 42px; }
  .hero-film { padding: 14px 0; }
  .hero-film span { width: 23px; height: 19px; border-radius: 5px; }
  .film-frames { gap: 7px; }
  .hero-content { padding: 20px 9px; }
  .hero-overline { font-size: 7px; letter-spacing: .1em; }
  .hero-present { margin-top: 19px; font-size: 8px; }
  .hero h1 { margin: 18px 0; font-size: clamp(25px, 7.5vw, 42px); letter-spacing: .03em; }
  .mobile-break { display: initial; }
  .hero-caption { margin-top: 17px; font-size: 8px; }
  .film-cell-label { font-size: 7px; letter-spacing: .06em; }
  .content-section { width: calc(100% - 36px); padding-top: 58px; }
  .news-item { grid-template-columns: 48px minmax(0,1fr) 15px; gap: 9px; padding: 17px 2px; }
  .news-main { align-items: flex-start; flex-direction: column; gap: 6px; }
  .news-main strong { max-width: 100%; font-size: 12px; }
  .news-tag { font-size: 7px; }
  .today-section { padding-top: 65px; padding-bottom: 60px; }
  .today-row { grid-template-columns: 53px minmax(0,1fr) 58px 14px; gap: 8px; min-height: 62px; }
  .today-type { min-width: 49px; padding: 5px 4px; font-size: 9px; }
  .today-title { font-size: 12px; }
  .today-meta { font-size: 10px; }
  .today-footer { justify-content: flex-start; flex-wrap: wrap; gap: 16px; }
  .home-footer { gap: 13px; padding: 28px 20px; }
  .footer-mark { font-size: 30px; }
  .home-footer p { display: none; }
}
</style>

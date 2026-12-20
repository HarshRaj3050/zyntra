import { CalendarDaysIcon } from "lucide-react"

const scheduleItems = [
  {
    time: "10:00 AM",
    duration: "45 min",
    title: "Product design weekly sync",
    detail: "Design team · Video call",
    status: "AI will join",
    accent: "bg-[#f7f7f5]",
    marker: "bg-[#e98a4b]",
    featured: true,
  },
  {
    time: "11:30 AM",
    duration: "30 min",
    title: "Customer discovery",
    detail: "External · Google Meet",
    status: "Recording",
    accent: "bg-[#f7f7f5]",
    marker: "bg-[#7898d5]",
    featured: false,
  },
  {
    time: "02:00 PM",
    duration: "60 min",
    title: "Sprint planning",
    detail: "Engineering · Huddle room",
    status: "AI notes on",
    accent: "bg-[#f7f7f5]",
    marker: "bg-[#e4bf54]",
    featured: false,
  },

]

export function DashboardSchedule() {
  return (
    <section
      aria-labelledby="schedule-heading"
      className="mt-5 rounded-3xl border border-[#eeede9] bg-white p-4 shadow-sm sm:p-6 lg:flex-1"
    >
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="schedule-heading"
          className="text-lg font-semibold tracking-tight text-[#29251f] sm:text-xl"
        >
          Today&apos;s schedule
        </h2>
        <div className="inline-flex h-9 items-center gap-2 rounded-full bg-[#f7f7f5] px-3 text-xs font-medium text-[#514e48]">
          <CalendarDaysIcon className="size-4" />
          Today
        </div>
      </header>

      <div className="space-y-2">
        {scheduleItems.map((item) => (
          <article
            key={item.time}
            className={`grid gap-3 rounded-2xl px-3 py-3 sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:items-center sm:px-4 ${item.accent}`}
          >
            <div className="sm:pr-2">
              <p className="text-sm font-semibold text-[#302d27]">
                {item.time}
              </p>
              <p className="mt-0.5 text-xs text-[#8b877f]">{item.duration}</p>
            </div>
            <div className="flex min-w-0 gap-3">
              <span
                aria-hidden="true"
                className={`w-1 shrink-0 rounded-full ${item.marker}`}
              />
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#302d27]">
                  {item.title}
                </h3>
                <p className="mt-0.5 truncate text-xs text-[#817d75]">
                  {item.detail}
                </p>
              </div>
            </div>
            <span
              className={`ml-4 inline-flex h-8 w-fit items-center rounded-full px-3 text-xs font-medium ${
                item.featured
                  ? "bg-white/80 text-[#393b2d]"
                  : "bg-white text-[#514e48]"
              }`}
            >
              {item.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

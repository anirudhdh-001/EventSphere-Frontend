import EventAnalyticsChart from "@/components/dashboard/EventAnalyticsChart";
import MyCreatedEventsList from "@/components/dashboard/MyCreatedEventsList";
import api from "@/lib/axios";
import { formatPrice } from "@/lib/utils";
import {
  CalendarDays,
  IndianRupee,
  PlusCircle,
  ShieldCheck,
  Ticket,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalAttendees: 0,
    estimatedRevenue: 0,
    pendingSubmissions: 0,
    hostRating: 0,
  });

  const role = "user";

  const isAdmin = role === "admin";

  const [tab, setTab] = useState("analytics");

  const [analytics, setAnalytics] = useState({
    growthLabel: "Steady period",
    attendanceTrend: [],
    categoryDistribution: [],
  });
  const [createdEvents, setCreatedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatedEventsLoading, setIsCreatedEventsLoading] = useState(true);

  async function getStats() {
    try {
      const { data } = await api.get("/api/dummy/events/my/stats");
      setStats(data);
    } catch (error) {}
  }

  async function getAnalytics() {
    setIsLoading(true);
    try {
      const { data } = await api.get("/api/dummy/events/my/analytics");
      setAnalytics(data);
    } catch (error) {}
    setIsLoading(false);
  }

  async function getCreatedEvents() {
    setIsCreatedEventsLoading(true);
    try {
      const { data } = await api.get("/api/dummy/events/my/created ");
      setCreatedEvents(data);
    } catch (error) {}
    setIsCreatedEventsLoading(false);
  }

  useEffect(() => {
    getStats();
    getAnalytics();
    getCreatedEvents();
  }, []);

  const tabButtons = [
    {
      id: "analytics",
      title: "Analytics & Insights",
      total: 0,
      isVisible: true,
    },
    {
      id: "events",
      title: "My Created Events",
      total: createdEvents.length,
      isVisible: true,
    },
    {
      id: "admin",
      title: "Admin Moderation Queue",
      total: 0,
      isVisible: isAdmin,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EBE8DF] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-[#111] tracking-tight">
              Management Portal
            </h1>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
              Organizer Workspace
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Welcome back,{" "}
            <strong className="text-stone-800">Rohit Verma</strong> • React
            India Guild
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/create-event"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium h-10 px-4 py-2 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
          >
            <PlusCircle className="w-4 h-4" /> Host New Event
          </Link>
          <Link
            to="/my-registrations"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium h-10 px-4 py-2 bg-[#F2F1EC] hover:bg-[#E7E5DC] text-[#222] border border-[#DDD9CE]"
          >
            <Ticket className="w-4 h-4" /> My Passes
          </Link>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">
              Events Organized
            </span>
            <span className="text-stone-500">
              <CalendarDays className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            {stats.totalEvents}
          </p>
          <p className="text-[11px] text-stone-500">
            All summits, masterclasses & meets
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">
              Total Attendees
            </span>
            <span className="text-emerald-600">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            {stats.totalAttendees}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold">
            Verified registrations
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">
              Gross Booking Value
            </span>
            <span className="text-[#E65100]">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            {formatPrice(stats.estimatedRevenue)}
          </p>
          <p className="text-[11px] text-stone-500">Across ticketed passes</p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">
              Host Rating
            </span>
            <span className="text-emerald-600">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            {stats.hostRating} / 5.0
          </p>
          <p className="text-[11px] text-stone-500">
            Verified attendee sentiment
          </p>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-[#EBE8DF] pb-2">
        {tabButtons.map(({ id, title, total, isVisible }) =>
          isVisible ? (
            <button
              key={id}
              onClick={() => setTab(id)}
              type="button"
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs ${
                id === tab
                  ? "bg-stone-900 text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              }`}
            >
              <span>{title}</span>
              {total > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-700 ${id === tab ? "bg-white/20 text-white" : "bg-stone-200 text-stone-700"}`}
                >
                  {total}
                </span>
              )}
            </button>
          ) : (
            <></>
          ),
        )}
      </div>

      {/* Overview Analytics & Created Events Content */}
      {tab === "analytics" && (
        <div className="space-y-8">
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
              <div className="lg:col-span-2 h-80 bg-stone-200/70 rounded-3xl" />
              <div className="h-80 bg-stone-200/70 rounded-3xl" />
            </div>
          ) : (
            <EventAnalyticsChart analytics={analytics} />
          )}
          <MyCreatedEventsList createdEvents={createdEvents} isCreatedEventsLoading={isCreatedEventsLoading}/>
        </div>
      )}

      {tab === "events" && (
        <MyCreatedEventsList createdEvents={createdEvents} isCreatedEventsLoading={isCreatedEventsLoading}/>
      )}
      {tab === "admin" && <h1>Admin control</h1>}
    </div>
  );
}

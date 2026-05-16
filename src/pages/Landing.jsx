import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, ClipboardList, Users, BarChart3, Bell, Search,
  ArrowRight, ChevronRight, Star, Zap, Shield, Clock, Play, Sparkles,
  FolderKanban, AlertTriangle, Check,
} from 'lucide-react';

/* ─── Animated counter hook ─── */
function useCountUp(target, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = performance.now();
        const tick = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
}

/* ─── Intersection observer fade ─── */
function useInView(threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [visible, ref];
}

/* ─── Floating task card mock ─── */
function MockTaskCard({ title, status, priority, assignee, delay = '' }) {
  const statusColors = { done: 'bg-green-100 text-green-700', 'in-progress': 'bg-blue-100 text-blue-700', todo: 'bg-gray-100 text-gray-600' };
  const priorityColors = { high: 'bg-red-100 text-red-600', medium: 'bg-yellow-100 text-yellow-600', low: 'bg-green-100 text-green-600' };
  return (
    <div className={`glass-card rounded-xl p-4 shadow-lg min-w-[220px] animate-float ${delay}`}>
      <div className="flex items-start gap-3">
        <div className="w-5 h-5 rounded-full border-2 border-green-400 flex items-center justify-center shrink-0 mt-0.5">
          {status === 'done' && <Check className="w-3 h-3 text-green-500" />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">{title}</p>
          <p className="text-xs text-gray-400 mt-1">{assignee}</p>
          <div className="flex gap-2 mt-2">
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusColors[status]}`}>{status}</span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${priorityColors[priority]}`}>{priority}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Stat item ─── */
function StatItem({ value, label, suffix = '' }) {
  const [count, ref] = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-extrabold gradient-text">{count}{suffix}</div>
      <div className="text-sm text-gray-500 mt-1 font-medium">{label}</div>
    </div>
  );
}

/* ─── Feature card ─── */
function FeatureCard({ icon: Icon, title, description, color, delay }) {
  const [visible, ref] = useInView();
  return (
    <div ref={ref} className={`glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${visible ? `animate-fade-in-up ${delay}` : 'opacity-0'}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}

/* ─── Step card ─── */
function StepCard({ step, title, description, delay }) {
  const [visible, ref] = useInView();
  return (
    <div ref={ref} className={`flex flex-col items-center text-center ${visible ? `animate-fade-in-up ${delay}` : 'opacity-0'}`}>
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white text-xl font-extrabold flex items-center justify-center shadow-lg shadow-green-200 mb-4 animate-pulse-glow">
        {step}
      </div>
      <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-xs leading-relaxed">{description}</p>
    </div>
  );
}

/* ─── Testimonial card ─── */
function TestimonialCard({ name, role, company, text, stars, avatar, delay }) {
  const [visible, ref] = useInView();
  return (
    <div ref={ref} className={`glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${visible ? `animate-fade-in-up ${delay}` : 'opacity-0'}`}>
      <div className="flex gap-1 mb-4">
        {Array(stars).fill(0).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">"{text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-sm font-bold">
          {avatar}
        </div>
        <div>
          <div className="text-sm font-bold text-gray-900">{name}</div>
          <div className="text-xs text-gray-400">{role} · {company}</div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
export default function Landing() {
  const [heroVisible, heroRef] = useInView(0.05);

  const features = [
    { icon: ClipboardList, title: 'Smart Task Management', description: 'Create, assign, and track tasks with priorities and due dates. Never miss a deadline again.', color: 'bg-green-50 text-green-600', delay: 'delay-100' },
    { icon: FolderKanban, title: 'Project Organisation', description: 'Group tasks into color-coded projects. Keep everything structured and easy to navigate.', color: 'bg-emerald-50 text-emerald-600', delay: 'delay-200' },
    { icon: BarChart3, title: 'Dashboard & Analytics', description: 'At-a-glance stats on completed, in-progress, and overdue tasks across all your projects.', color: 'bg-teal-50 text-teal-600', delay: 'delay-300' },
    { icon: Users, title: 'Team Collaboration', description: 'Invite members, assign tasks, and manage roles with fine-grained admin controls.', color: 'bg-cyan-50 text-cyan-600', delay: 'delay-400' },
    { icon: AlertTriangle, title: 'Overdue Detection', description: 'Automatic overdue detection with visual warnings so your team always stays on track.', color: 'bg-orange-50 text-orange-600', delay: 'delay-500' },
    { icon: Search, title: 'Instant Search', description: 'Lightning-fast search across all tasks and projects to find anything in seconds.', color: 'bg-blue-50 text-blue-600', delay: 'delay-600' },
  ];

  const steps = [
    { step: '01', title: 'Create your workspace', description: 'Sign up for free and set up your first project in under a minute.', delay: 'delay-100' },
    { step: '02', title: 'Invite your team', description: 'Add members and assign roles. Collaborate seamlessly with admin controls.', delay: 'delay-300' },
    { step: '03', title: 'Track & deliver', description: 'Create tasks, set deadlines, and watch your projects move to done.', delay: 'delay-500' },
  ];

  const testimonials = [
    { name: 'Sarah Chen', role: 'Product Manager', company: 'NovaTech', text: 'TaskFlow transformed how our team delivers. The overdue tracking alone saved us from missing three major launches this quarter.', stars: 5, avatar: 'SC', delay: 'delay-100' },
    { name: 'Marcus Obi', role: 'Engineering Lead', company: 'CodeLabs', text: 'Clean, fast, and exactly what we needed. The project cards with colour coding make it so easy to see what team is working on what.', stars: 5, avatar: 'MO', delay: 'delay-300' },
    { name: 'Priya Sharma', role: 'Operations Head', company: 'FlowDesk', text: 'We went from spreadsheets to TaskFlow and never looked back. The dashboard stats give me instant visibility every morning.', stars: 5, avatar: 'PS', delay: 'delay-500' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ─── NAV ─── */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-card border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200 animate-pulse-glow">
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">Task<span className="gradient-text">Flow</span></span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors px-4 py-2 rounded-lg hover:bg-green-50">
              Sign In
            </Link>
            <Link to="/signup" className="text-sm font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-500 px-5 py-2 rounded-xl hover:shadow-lg hover:shadow-green-200 transition-all duration-200 hover:-translate-y-0.5">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero-gradient min-h-screen flex items-center pt-16 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full opacity-30 animate-blob blur-2xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200 rounded-full opacity-25 animate-blob blur-3xl" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-teal-100 rounded-full opacity-20 animate-blob blur-2xl" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-2 gap-16 items-center py-20">
          {/* Left copy */}
          <div ref={heroRef} className="relative z-10">
            <div className={`inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-green-200 ${heroVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              <Sparkles className="w-3.5 h-3.5" />
              Smart Project & Task Management
            </div>

            <h1 className={`text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6 ${heroVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
              Ship projects <br />
              <span className="gradient-text">faster, together.</span>
            </h1>

            <p className={`text-lg text-gray-600 leading-relaxed mb-8 max-w-lg ${heroVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
              TaskFlow is the all-in-one workspace where teams create tasks, track deadlines, and collaborate in real-time — all in one beautifully simple dashboard.
            </p>

            <div className={`flex flex-wrap gap-4 mb-10 ${heroVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold px-7 py-3.5 rounded-xl hover:shadow-xl hover:shadow-green-200 transition-all duration-300 hover:-translate-y-1 animate-pulse-glow"
              >
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-white text-gray-700 font-semibold px-7 py-3.5 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                <Play className="w-4 h-4 text-green-600 fill-green-600" />
                Sign in
              </Link>
            </div>

            <div className={`flex items-center gap-6 ${heroVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
              {[
                { icon: CheckCircle2, text: 'Free to start' },
                { icon: Shield, text: 'Secure & reliable' },
                { icon: Zap, text: 'Lightning fast' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Icon className="w-4 h-4 text-green-500" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating task cards */}
          <div className={`relative hidden lg:flex flex-col items-center justify-center gap-4 ${heroVisible ? 'animate-slide-right delay-200' : 'opacity-0'}`}>
            {/* Dashboard mock */}
            <div className="glass-card rounded-2xl p-5 shadow-2xl w-full max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-gray-800 text-sm">Dashboard</span>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: 'Total Tasks', val: 24, color: 'bg-green-50 text-green-600' },
                  { label: 'Completed', val: 18, color: 'bg-emerald-50 text-emerald-600' },
                  { label: 'In Progress', val: 4, color: 'bg-blue-50 text-blue-600' },
                  { label: 'Overdue', val: 2, color: 'bg-red-50 text-red-600' },
                ].map(({ label, val, color }) => (
                  <div key={label} className={`rounded-xl p-3 ${color}`}>
                    <div className="text-2xl font-extrabold">{val}</div>
                    <div className="text-[11px] font-medium opacity-80">{label}</div>
                  </div>
                ))}
              </div>
              {/* Mini progress bar */}
              <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" style={{ width: '75%' }} />
              </div>
              <p className="text-xs text-gray-400 mt-1">75% of tasks completed this week</p>
            </div>

            {/* Floating cards */}
            <div className="absolute -left-8 top-4">
              <MockTaskCard title="Design new homepage" status="in-progress" priority="high" assignee="Sarah C." delay="delay-100" />
            </div>
            <div className="absolute -right-6 bottom-8">
              <MockTaskCard title="API integration done" status="done" priority="medium" assignee="Marcus O." delay="delay-300" />
            </div>
            <div className="absolute -left-6 bottom-4 animate-float-delayed">
              <div className="glass-card rounded-xl px-4 py-3 shadow-lg flex items-center gap-2">
                <Bell className="w-4 h-4 text-green-500" />
                <span className="text-xs font-medium text-gray-700">3 tasks due today</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BANNER ─── */}
      <section className="bg-gradient-to-r from-green-700 via-emerald-600 to-green-700 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatItem value={1200} suffix="+" label="Teams using TaskFlow" />
          <StatItem value={48000} suffix="+" label="Tasks completed" />
          <StatItem value={99} suffix="%" label="Uptime reliability" />
          <StatItem value={4} suffix="x" label="Faster project delivery" />
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-24 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-green-600 uppercase tracking-widest bg-green-50 px-4 py-2 rounded-full border border-green-100 mb-4">Features</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything your team needs</h2>
            <p className="text-gray-500 max-w-xl mx-auto">From task creation to project delivery, TaskFlow covers every step of your workflow — so your team can focus on building, not managing.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 hero-gradient relative overflow-hidden" id="how-it-works">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-20 w-64 h-64 bg-green-200 rounded-full opacity-20 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-green-600 uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-green-100 mb-4">How it works</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Up and running in minutes</h2>
            <p className="text-gray-500 max-w-xl mx-auto">No complicated setup. No steep learning curve. Just productive teams shipping great work.</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-7 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-green-300 via-emerald-400 to-green-300 z-0" />
            {steps.map((s) => <StepCard key={s.step} {...s} />)}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 bg-white" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-green-600 uppercase tracking-widest bg-green-50 px-4 py-2 rounded-full border border-green-100 mb-4">Testimonials</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Loved by productive teams</h2>
            <p className="text-gray-500">Here's what our users say about how TaskFlow transformed their workflows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => <TestimonialCard key={t.name} {...t} />)}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-gradient-to-br from-green-700 via-emerald-600 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 mb-6 animate-pulse-glow">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
            Ready to ship faster?
          </h2>
          <p className="text-green-100 text-lg mb-10">
            Join thousands of teams who use TaskFlow to stay organised, hit deadlines, and deliver great work — every single time.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base"
            >
              Get Started — It's Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 text-base"
            >
              Sign In
            </Link>
          </div>
          <p className="text-green-200/70 text-sm mt-6">No credit card required · Always free to start</p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">TaskFlow</span>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} TaskFlow. Built for productive teams.</p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/login" className="hover:text-green-400 transition-colors">Sign In</Link>
            <Link to="/signup" className="hover:text-green-400 transition-colors">Sign Up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

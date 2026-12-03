import { memo, useEffect, useRef, useState } from 'react';
import {
    ArrowUpRight,
    Bot,
    CalendarCheck,
    Check,
    Globe,
    Mic,
    Phone,
    Play,
    User,
} from 'lucide-react';

export type ShowcaseVariant = 'chat' | 'avatar' | 'video' | 'voice';

interface ShowcaseContent {
    title: string;
    description: string;
    features: { title: string; description: string }[];
    stats: { label: string; value: string }[];
}

const CONTENT: Record<ShowcaseVariant, ShowcaseContent> = {
    chat: {
        title: 'Chat Agents',
        description: 'AI-powered chatbots for your website, WhatsApp, and social channels that answer questions, qualify leads, and resolve support requests around the clock.',
        features: [
            { title: 'Instant Customer Support', description: 'Respond to every query in seconds, any time of day.' },
            { title: 'Lead Qualification', description: 'Identify intent, score prospects, and route hot leads to sales.' },
            { title: 'Multi-Platform Deployment', description: 'Launch on web, WhatsApp, Instagram, and more from one brain.' },
            { title: 'Smart Human Handoff', description: 'Escalate complex conversations with full context attached.' },
        ],
        stats: [
            { label: 'Availability', value: '24/7' },
            { label: 'Response', value: '< 1s' },
            { label: 'Channels', value: '5+' },
        ],
    },
    avatar: {
        title: 'AI Avatars',
        description: 'Photorealistic digital presenters that deliver your message with natural expressions — ideal for product demos, training, onboarding, and personalized video at scale.',
        features: [
            { title: 'Lifelike Expressions', description: 'Natural facial movement, lip-sync, and gestures that hold attention.' },
            { title: '30+ Languages', description: 'One presenter, localized voice and delivery for every market.' },
            { title: 'Brand Customization', description: 'Match wardrobe, backdrop, and tone to your brand guidelines.' },
            { title: 'Scalable Production', description: 'Create hundreds of personalized videos without studio costs.' },
        ],
        stats: [
            { label: 'Languages', value: '30+' },
            { label: 'Formats', value: '3' },
            { label: 'Delivery', value: '24h' },
        ],
    },
    video: {
        title: 'AI Generated Videos',
        description: 'Professional marketing videos, explainers, and ad variations produced in hours. Iterate on scripts, scenes, and formats without reshoots or long render queues.',
        features: [
            { title: 'Rapid Production', description: 'Go from brief to finished video in as little as 48 hours.' },
            { title: 'Consistent Quality', description: 'Reusable brand templates keep every asset on-style.' },
            { title: 'Easy Revisions', description: 'Change a line, scene, or CTA without starting over.' },
            { title: 'Every Aspect Ratio', description: 'Export for social, web, and paid placements in one click.' },
        ],
        stats: [
            { label: 'Aspect Ratios', value: '3' },
            { label: 'Turnaround', value: '48h' },
            { label: 'Revisions', value: 'Fast' },
        ],
    },
    voice: {
        title: 'Voice Calling Agents',
        description: 'Natural-sounding AI agents that handle inbound and outbound calls — answering questions, qualifying leads, and booking appointments directly into your calendar.',
        features: [
            { title: 'Natural Conversations', description: 'Low-latency, human-like dialogue that callers trust.' },
            { title: 'Appointment Booking', description: 'Schedule meetings directly into your calendar in real time.' },
            { title: 'CRM Integration', description: 'Sync call outcomes with Salesforce, HubSpot, and more.' },
            { title: 'Call Analytics', description: 'Track containment, sentiment, and conversion on every call.' },
        ],
        stats: [
            { label: 'Availability', value: '24/7' },
            { label: 'Voice Quality', value: 'HD' },
            { label: 'Booking', value: 'Live' },
        ],
    },
};

const FRAME_LABELS: Record<ShowcaseVariant, string> = {
    chat: 'Live conversation',
    avatar: 'Avatar studio',
    video: 'AI Video Studio',
    voice: 'Voice agent call',
};

function useInView<T extends HTMLElement>(threshold = 0.2) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold }
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold]);

    return { ref, inView };
}

function useReducedMotion() {
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(query.matches);
        const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches);
        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, []);

    return reduced;
}

function useCycle(length: number, delayMs: number, active: boolean) {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (!active || length <= 1) return;
        const id = window.setInterval(() => setStep(prev => (prev + 1) % length), delayMs);
        return () => window.clearInterval(id);
    }, [length, delayMs, active]);

    return active ? step : 0;
}

function VisualFrame({ label, children, active }: { label: string; children: React.ReactNode; active: boolean }) {
    return (
        <div className="relative aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-white/[0.08] shadow-2xl shadow-slate-900/20">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-slate-950 to-slate-950" aria-hidden="true" />
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                }}
                aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]' : 'bg-slate-600'}`} />
                    <span className="text-[11px] font-medium text-slate-400 tracking-wide">{label}</span>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-red-500/30 border border-red-500/40" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/30 border border-yellow-500/40" />
                    <span className="w-2 h-2 rounded-full bg-green-500/30 border border-green-500/40" />
                </div>
            </div>
            <div className="relative z-10 h-[calc(100%_-_45px)]">{children}</div>
        </div>
    );
}

const CHAT_MESSAGES = [
    { from: 'customer', text: 'Hi! Can your agents handle 20+ support chats at once?' },
    { from: 'agent', text: 'Yes — I can handle unlimited parallel chats and escalate only the tricky ones.' },
    { from: 'customer', text: 'Great. Can we book a demo for tomorrow?' },
    { from: 'agent', text: 'Done! You are booked for Tuesday at 10:30 AM. Invite sent.' },
] as const;

function ChatVisual({ active }: { active: boolean }) {
    const step = useCycle(CHAT_MESSAGES.length + 2, 1700, active);
    const visibleCount = Math.min(step + 1, CHAT_MESSAGES.length);
    const nextMessage = CHAT_MESSAGES[Math.min(step + 1, CHAT_MESSAGES.length - 1)];
    const showTyping = step < CHAT_MESSAGES.length - 1 && nextMessage.from === 'agent';

    return (
        <div className="h-full flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-white">DashboardX Agent</p>
                        <p className="text-[10px] text-emerald-400">Online · replies instantly</p>
                    </div>
                </div>
                <div className="flex gap-1.5">
                    {['Web', 'WhatsApp'].map(channel => (
                        <span key={channel} className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[9px] text-slate-400">
                            {channel}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-hidden">
                {CHAT_MESSAGES.slice(0, visibleCount).map((message, index) => (
                    <div
                        key={index}
                        className={`flex ${message.from === 'customer' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                    >
                        <div
                            className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[11px] sm:text-xs leading-relaxed ${
                                message.from === 'customer'
                                    ? 'bg-indigo-600 text-white rounded-br-md'
                                    : 'bg-white/[0.06] border border-white/[0.08] text-slate-200 rounded-bl-md'
                            }`}
                        >
                            {message.text}
                        </div>
                    </div>
                ))}

                {showTyping && (
                    <div className="flex justify-start">
                        <div className="flex items-center gap-1 px-3.5 py-3 rounded-2xl rounded-bl-md bg-white/[0.06] border border-white/[0.08]">
                            {[0, 1, 2].map(dot => (
                                <span
                                    key={dot}
                                    className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                                    style={{ animationDelay: `${dot * 0.15}s` }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[10px] text-slate-600">
                    Type a message...
                </div>
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
            </div>
        </div>
    );
}

const AVATAR_LANGUAGES = ['English', 'Spanish', 'French'] as const;

function AvatarVisual({ active }: { active: boolean }) {
    const languageIndex = useCycle(AVATAR_LANGUAGES.length, 2200, active);

    return (
        <div className="h-full flex flex-col sm:flex-row">
            <div className="relative flex-1 flex items-center justify-center p-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-violet-600/20 via-transparent to-transparent" aria-hidden="true" />
                <div className="relative">
                    <div className="absolute -inset-4 rounded-full bg-violet-500/20 blur-2xl" aria-hidden="true" />
                    <svg viewBox="0 0 160 160" className="relative w-32 h-32 sm:w-40 sm:h-40" role="img" aria-label="Animated AI avatar presenter">
                        <defs>
                            <linearGradient id="avatar-bg" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#818cf8" />
                                <stop offset="100%" stopColor="#c084fc" />
                            </linearGradient>
                        </defs>
                        <circle cx="80" cy="80" r="76" fill="url(#avatar-bg)" opacity="0.25" />
                        <circle cx="80" cy="80" r="62" fill="url(#avatar-bg)" />
                        <path d="M38 70c4-26 22-40 42-40s38 14 42 40c-8-8-16-12-22-15-14 10-38 12-62 15Z" fill="#1e1b4b" />
                        <g className="avatar-eye" style={{ transformOrigin: '60px 78px' }}>
                            <ellipse cx="60" cy="78" rx="5" ry="6" fill="#0f172a" />
                        </g>
                        <g className="avatar-eye" style={{ transformOrigin: '100px 78px' }}>
                            <ellipse cx="100" cy="78" rx="5" ry="6" fill="#0f172a" />
                        </g>
                        <rect x="66" y="102" width="28" height="8" rx="4" fill="#0f172a" className="avatar-mouth" style={{ transformOrigin: '80px 106px' }} />
                        <path d="M42 142c6-18 20-26 38-26s32 8 38 26" fill="#312e81" />
                    </svg>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-0.5 h-5" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map(bar => (
                            <span
                                key={bar}
                                className="w-1 rounded-full bg-cyan-400 avatar-wave"
                                style={{ height: '100%', animationDelay: `${bar * 0.12}s` }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="w-full sm:w-44 p-4 border-t sm:border-t-0 sm:border-l border-white/[0.06] flex flex-col justify-center gap-3">
                <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                    <span className="text-[10px] font-medium text-slate-300">AI Presenter</span>
                </div>
                <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    <span className="text-[10px] text-slate-400">Voice language</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {AVATAR_LANGUAGES.map((language, index) => (
                        <span
                            key={language}
                            className={`px-2 py-1 rounded-md text-[9px] border transition-colors duration-300 ${
                                index === languageIndex
                                    ? 'bg-violet-500/20 border-violet-500/40 text-violet-200'
                                    : 'bg-white/[0.03] border-white/[0.06] text-slate-500'
                            }`}
                        >
                            {language}
                        </span>
                    ))}
                </div>
                <div className="flex items-center gap-2 pt-1">
                    <span className="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-300">4K ready</span>
                    <span className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[9px] text-slate-400">Lip-sync</span>
                </div>
            </div>
        </div>
    );
}

const VIDEO_FORMATS = ['16:9', '9:16', '1:1'] as const;

function VideoVisual({ active }: { active: boolean }) {
    const [progress, setProgress] = useState(0);
    const formatIndex = useCycle(VIDEO_FORMATS.length, 2400, active);

    useEffect(() => {
        if (!active) return;
        const id = window.setInterval(() => {
            setProgress(prev => (prev >= 100 ? 0 : prev + 2));
        }, 110);
        return () => window.clearInterval(id);
    }, [active]);

    const scene = progress < 34 ? 1 : progress < 67 ? 2 : 3;

    return (
        <div className="h-full flex flex-col p-4 sm:p-5">
            <div className="flex justify-end gap-1.5 mb-3">
                {VIDEO_FORMATS.map((format, index) => (
                    <span
                        key={format}
                        className={`px-2 py-1 rounded-md text-[9px] border transition-colors duration-300 ${
                            index === formatIndex
                                ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-200'
                                : 'bg-white/[0.03] border-white/[0.06] text-slate-500'
                        }`}
                    >
                        {format}
                    </span>
                ))}
            </div>

            <div className="relative flex-1 rounded-xl overflow-hidden border border-white/[0.08] bg-slate-900">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 via-violet-600/20 to-cyan-500/30 animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-current ml-0.5" aria-hidden="true" />
                    </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-1 rounded-md bg-slate-950/70 backdrop-blur text-[9px] text-slate-200">
                        Scene {scene} of 3
                    </span>
                    <span className="px-2 py-1 rounded-md bg-slate-950/70 backdrop-blur text-[9px] text-slate-200">
                        {VIDEO_FORMATS[formatIndex]} · 1080p
                    </span>
                </div>
            </div>

            <div className="mt-3">
                <div className="flex items-center justify-between text-[9px] text-slate-500 mb-1.5">
                    <span>{progress < 100 ? `Rendering scene ${scene}...` : 'Render complete'}</span>
                    <span>{progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-all duration-150"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="grid grid-cols-3 gap-1.5 mt-2">
                    {[1, 2, 3].map(item => (
                        <div
                            key={item}
                            className={`h-1.5 rounded-full transition-colors duration-300 ${
                                item <= scene ? 'bg-indigo-500/70' : 'bg-white/[0.06]'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

const VOICE_LINES = [
    { speaker: 'Caller', text: 'I need to reschedule my appointment.' },
    { speaker: 'Agent', text: 'Of course. I have Thursday at 2 PM available.' },
    { speaker: 'Caller', text: 'That works perfectly.' },
    { speaker: 'Agent', text: 'You are all set. Confirmation sent by SMS.' },
] as const;

function VoiceVisual({ active }: { active: boolean }) {
    const [seconds, setSeconds] = useState(0);
    const step = useCycle(VOICE_LINES.length + 2, 1900, active);
    const visibleCount = Math.min(step + 1, VOICE_LINES.length);
    const booked = step >= VOICE_LINES.length;

    useEffect(() => {
        if (!active) return;
        const id = window.setInterval(() => setSeconds(prev => (prev >= 59 ? 0 : prev + 1)), 1000);
        return () => window.clearInterval(id);
    }, [active]);

    const timer = `00:${String(seconds).padStart(2, '0')}`;

    return (
        <div className="h-full flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                            <Phone className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-white">Inbound call</p>
                        <p className="text-[10px] text-slate-400">AI agent · {timer}</p>
                    </div>
                </div>
                <span className="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-300">
                    Live
                </span>
            </div>

            <div className="flex items-center justify-center gap-1 h-12 mb-4" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, index) => (
                    <span
                        key={index}
                        className="w-1 rounded-full bg-gradient-to-t from-cyan-500 to-teal-300 voice-wave"
                        style={{
                            height: `${20 + ((index * 37) % 80)}%`,
                            animationDelay: `${(index % 8) * 0.09}s`,
                        }}
                    />
                ))}
            </div>

            <div className="flex-1 space-y-2 overflow-hidden">
                {VOICE_LINES.slice(0, visibleCount).map((line, index) => (
                    <div key={index} className="flex items-start gap-2 animate-fade-in-up">
                        <span className={`text-[9px] font-semibold mt-0.5 ${line.speaker === 'Agent' ? 'text-cyan-400' : 'text-slate-500'}`}>
                            {line.speaker}
                        </span>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{line.text}</p>
                    </div>
                ))}
            </div>

            <div className={`mt-3 flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all duration-500 ${
                booked
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-white/[0.03] border-white/[0.06] text-slate-500'
            }`}>
                {booked ? <CalendarCheck className="w-4 h-4" aria-hidden="true" /> : <Mic className="w-4 h-4" aria-hidden="true" />}
                <span className="text-[10px] font-medium">
                    {booked ? 'Appointment booked · synced to calendar' : 'Listening and transcribing...'}
                </span>
            </div>
        </div>
    );
}

const VISUALS: Record<ShowcaseVariant, (props: { active: boolean }) => JSX.Element> = {
    chat: ChatVisual,
    avatar: AvatarVisual,
    video: VideoVisual,
    voice: VoiceVisual,
};

interface AgentShowcaseProps {
    variant: ShowcaseVariant;
    alignment?: 'left' | 'right';
    index?: number;
}

function AgentShowcase({ variant, alignment = 'left', index = 0 }: AgentShowcaseProps) {
    const content = CONTENT[variant];
    const Visual = VISUALS[variant];
    const { ref, inView } = useInView<HTMLDivElement>(0.15);
    const reducedMotion = useReducedMotion();
    const active = inView && !reducedMotion;

    const flexDirection = alignment === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row';
    const sectionTone = index % 2 === 0
        ? 'bg-white dark:bg-slate-950'
        : 'bg-slate-50 dark:bg-slate-900/40';

    return (
        <section
            id={`${variant === 'video' ? 'video-ads' : variant === 'voice' ? 'voice-agents' : variant === 'avatar' ? 'ai-avatars' : 'chat-agents'}`}
            aria-label={content.title}
            className={`py-20 sm:py-24 lg:py-28 relative overflow-hidden border-b border-slate-200/70 dark:border-white/[0.03] transition-colors duration-300 ${sectionTone}`}
        >
            <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className={`flex flex-col ${flexDirection} items-center gap-12 lg:gap-16`}>
                    <div className="w-full lg:w-1/2">
                        <div className="relative group">
                            <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-cyan-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <div ref={ref} className="relative">
                                <VisualFrame label={FRAME_LABELS[variant]} active={active}>
                                    <Visual active={active} />
                                </VisualFrame>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-4">
                                <span className="w-6 h-px bg-indigo-500" aria-hidden="true" />
                                AI Agent Service {String(index + 1).padStart(2, '0')}
                            </span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                                {content.title}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-base lg:text-lg leading-relaxed">
                                {content.description}
                            </p>
                        </div>

                        <div className="grid gap-3">
                            {content.features.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.05] hover:border-indigo-300 dark:hover:border-white/[0.1] hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300"
                                >
                                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-slate-900 dark:text-white font-semibold mb-1 text-sm">{feature.title}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {content.stats.map(stat => (
                                <div key={stat.label} className="text-center p-3 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.05]">
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1.5 font-medium">{stat.label}</p>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <a
                            href="#demo-form"
                            className="group inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors duration-300"
                        >
                            Discuss {content.title} for your business
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default memo(AgentShowcase);

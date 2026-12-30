"use client";
import React, { useState, useRef, useEffect, type ComponentType, type CSSProperties } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  Mail,
  ArrowRight,
  User,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  CheckSquare,
  X,
} from "lucide-react";
import { CONTACT_DATA, PERSONAL_INFO } from "@/lib/data";
import { validateContactPayload } from "@/lib/contact-validation";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

function GithubIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const VIEWPORT = { once: true, margin: "-100px" };

interface HoverLinkProps {
  heading: string;
  subheading: string;
  href: string;
  Icon: ComponentType<IconProps>;
  color: string;
}

const HoverLink = ({ heading, subheading, href, Icon, color }: HoverLinkProps) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["30%", "70%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      className="group relative flex items-center justify-between border-b border-white/10 py-6 transition-colors duration-500 hover:border-[#00F5FF]/50"
    >
      <div>
        <motion.span
          variants={{ initial: { x: 0 }, whileHover: { x: -8 } }}
          transition={{ type: "spring", staggerChildren: 0.075, delayChildren: 0.1 }}
          className="relative z-10 block font-display text-xl sm:text-2xl font-bold text-white transition-colors duration-500 group-hover:text-[#00F5FF]"
        >
          {heading.split("").map((l, i) => (
            <motion.span
              variants={{ initial: { x: 0 }, whileHover: { x: 8 } }}
              transition={{ type: "spring" }}
              className="inline-block"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </motion.span>
        <span className="relative z-10 mt-1 block font-mono text-[11px] uppercase tracking-widest text-white/60 transition-colors duration-500 group-hover:text-white/85">
          {subheading}
        </span>
      </div>

      <motion.div
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: `${color}40`,
          boxShadow: `0 0 30px ${color}20`,
        }}
        variants={{
          initial: { scale: 0, rotate: "-12.5deg" },
          whileHover: { scale: 1, rotate: "12.5deg" },
        }}
        transition={{ type: "spring" }}
        className="absolute z-0 h-16 w-16 sm:h-20 sm:w-20 flex items-center justify-center rounded-2xl bg-[#020408]/90 backdrop-blur-xl border pointer-events-none"
        aria-hidden="true"
      >
        <Icon className="w-8 h-8" style={{ color }} />
      </motion.div>

      <motion.div
        variants={{
          initial: { x: "25%", opacity: 0 },
          whileHover: { x: "0%", opacity: 1 },
        }}
        transition={{ type: "spring" }}
        className="relative z-10 p-2 text-white/60 group-hover:text-[#00F5FF] transition-colors"
        aria-hidden="true"
      >
        <ArrowRight className="w-5 h-5" />
      </motion.div>
    </motion.a>
  );
};

const NOTIFICATION_TTL = 5000;

interface NotificationItem {
  id: number;
  text: string;
  type: "success" | "error";
}

const Notification = ({
  text,
  id,
  type,
  removeNotif,
}: NotificationItem & { removeNotif: (id: number) => void }) => {
  useEffect(() => {
    const timeoutRef = setTimeout(() => {
      removeNotif(id);
    }, NOTIFICATION_TTL);

    return () => clearTimeout(timeoutRef);
  }, [id, removeNotif]);

  const isError = type === "error";

  return (
    <motion.div
      layout
      role={isError ? "alert" : "status"}
      initial={{ y: 20, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`p-4 flex items-start rounded-xl gap-3 text-sm font-medium shadow-[0_0_30px_rgba(0,0,0,0.5)] text-white bg-[#020408]/95 backdrop-blur-xl border pointer-events-auto ${
        isError
          ? "border-[#FF3B30]/50 shadow-[0_0_20px_rgba(255,59,48,0.15)]"
          : "border-[#00F5FF]/30 shadow-[0_0_30px_rgba(0,245,255,0.15)]"
      }`}
    >
      {isError ? (
        <ShieldAlert className="mt-0.5 w-5 h-5 text-[#FF3B30] shrink-0" aria-hidden="true" />
      ) : (
        <CheckSquare className="mt-0.5 w-5 h-5 text-[#00F5FF] shrink-0" aria-hidden="true" />
      )}
      <span className="leading-snug">{text}</span>
      <button
        type="button"
        onClick={() => removeNotif(id)}
        aria-label="Dismiss notification"
        className="ml-auto mt-0.5 text-white/60 hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<"name" | "email" | "message", string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const removeNotif = (id: number) => {
    setNotifications((pv) => pv.filter((n) => n.id !== id));
  };

  const pushNotif = (text: string, type: "success" | "error") => {
    setNotifications((pv) => [{ id: Date.now() + Math.random(), text, type }, ...pv]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;

    const clientCheck = validateContactPayload(form);
    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.errors ?? {});
      pushNotif("Please correct the highlighted form fields.", "error");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(10000),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: Partial<Record<"name" | "email" | "message", string>>;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        pushNotif("Message transmitted successfully.", "success");
        setTimeout(() => {
          setStatus("idle");
          setForm({ name: "", email: "", message: "", website: "" });
        }, 2000);
      } else {
        if (data.errors) setFieldErrors(data.errors);
        setStatus("idle");
        pushNotif(data.error || `Unable to send message (HTTP ${response.status}).`, "error");
      }
    } catch {
      setStatus("idle");
      pushNotif("Network error or request timed out. Please try again.", "error");
    }
  };

  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(0,245,255,0.1) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="section-eyebrow bg-white/5 border-white/10 text-[#00F5FF]">
            Contact / Hire
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            /contact.init
          </span>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: CTA + info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF7F] opacity-60" />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00FF7F]"
                  style={{ boxShadow: "0 0 10px #00FF7F" }}
                />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#00FF7F] font-bold">
                {CONTACT_DATA.availability}
              </span>
            </div>

            <h2 className="font-sans text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-md whitespace-pre-line">
              {CONTACT_DATA.heading}
            </h2>

            <p className="font-mono text-[14px] leading-relaxed text-white/75 mb-10 max-w-md">
              {CONTACT_DATA.subheading}
            </p>

            <div className="flex flex-col mt-4 border-t border-white/10 pt-4">
              <HoverLink heading="Email" subheading={PERSONAL_INFO.email} href={`mailto:${PERSONAL_INFO.email}`} Icon={Mail} color="#00C8FF" />
              <HoverLink heading="GitHub" subheading={`@${PERSONAL_INFO.github.split("/").pop()}`} href={PERSONAL_INFO.github} Icon={GithubIcon} color="#E8F4F8" />
              <HoverLink heading="LinkedIn" subheading={`in/${PERSONAL_INFO.linkedin.split("/").pop()}`} href={PERSONAL_INFO.linkedin} Icon={LinkedinIcon} color="#0A66C2" />
            </div>
          </motion.div>

          {/* Right: Message Form */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-col lg:pl-10 h-full"
          >
            <div className="card border border-white/10 bg-[#020408]/80 backdrop-blur-md p-8 sm:p-10 h-full flex flex-col rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F5FF]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out-expo pointer-events-none" />

              <motion.h3 variants={FADE_UP} className="font-sans text-3xl font-black text-white mb-8 drop-shadow-sm">
                Send a Message
              </motion.h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-6 flex-1 flex flex-col">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid sm:grid-cols-2 gap-6">
                  <motion.div variants={FADE_UP}>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-mono text-white/65 mb-2 font-bold uppercase tracking-widest"
                    >
                      Name
                    </label>
                    <div className="relative group/input">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 group-focus-within/input:text-[#00F5FF] group-focus-within/input:drop-shadow-[0_0_5px_#00F5FF] transition-all"
                        aria-hidden="true"
                      />
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        aria-required="true"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                        }}
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#00F5FF]/50 focus:bg-[#00F5FF]/5 focus:shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all"
                        placeholder="Your Name"
                      />
                    </div>
                    {fieldErrors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-[#FF6B6B]" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </motion.div>

                  <motion.div variants={FADE_UP}>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-mono text-white/65 mb-2 font-bold uppercase tracking-widest"
                    >
                      Email
                    </label>
                    <div className="relative group/input">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 group-focus-within/input:text-[#00F5FF] group-focus-within/input:drop-shadow-[0_0_5px_#00F5FF] transition-all"
                        aria-hidden="true"
                      />
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        aria-required="true"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                        }}
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#00F5FF]/50 focus:bg-[#00F5FF]/5 focus:shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    {fieldErrors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-[#FF6B6B]" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </motion.div>
                </div>

                <motion.div variants={FADE_UP} className="flex-1 flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-mono text-white/65 mb-2 font-bold uppercase tracking-widest"
                  >
                    Message
                  </label>
                  <div className="relative group/input flex-1 flex flex-col">
                    <MessageSquare
                      className="absolute left-4 top-5 w-4 h-4 text-white/50 group-focus-within/input:text-[#00F5FF] group-focus-within/input:drop-shadow-[0_0_5px_#00F5FF] transition-all"
                      aria-hidden="true"
                    />
                    <textarea
                      id="contact-message"
                      required
                      minLength={10}
                      maxLength={5000}
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                      name="message"
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: undefined });
                      }}
                      className="w-full flex-1 min-h-[150px] pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#00F5FF]/50 focus:bg-[#00F5FF]/5 focus:shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all resize-none"
                      placeholder="How can I help you?"
                    />
                  </div>
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-[#FF6B6B]" role="alert">
                      {fieldErrors.message}
                    </p>
                  )}
                </motion.div>

                <motion.button
                  variants={FADE_UP}
                  type="submit"
                  disabled={status !== "idle"}
                  whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                  whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
                  className="btn-primary group relative overflow-hidden w-full justify-center py-4 mt-4 text-[11px] tracking-widest uppercase font-mono shadow-[0_0_15px_rgba(0,245,255,0.1)] hover:shadow-[0_0_25px_rgba(0,245,255,0.3)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out-expo pointer-events-none" />

                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 relative z-10">
                        Transmit Message{" "}
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                      </motion.div>
                    )}
                    {status === "submitting" && (
                      <motion.div key="submitting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 relative z-10">
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Encrypting...
                      </motion.div>
                    )}
                    {status === "success" && (
                      <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 relative z-10">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Transmission Complete
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </div>

            {/* Resume download */}
            <motion.a
              variants={FADE_UP}
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 card-hover p-6 rounded-2xl border border-white/10 bg-white/[0.02] text-center group relative overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-[#00F5FF]/30 hover:bg-[#00F5FF]/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5FF]/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out-expo pointer-events-none" />
              <div className="font-sans text-xl font-black text-white group-hover:text-[#00F5FF] transition-colors mb-2 drop-shadow-sm flex items-center gap-2">
                VIEW RESUME{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </div>
              <div className="font-mono text-[11px] text-white/60 tracking-widest uppercase font-bold group-hover:text-white/80 transition-colors">
                PDF Resume · Google Drive
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Slide-In Notifications */}
      <div
        aria-live="polite"
        className="flex flex-col gap-3 w-72 sm:w-80 fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[100] pointer-events-none"
      >
        <AnimatePresence>
          {notifications.map((n) => (
            <Notification removeNotif={removeNotif} {...n} key={n.id} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

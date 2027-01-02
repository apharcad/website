import { useEffect, useRef, useState } from "react";
import Photo from "@/Components/Site/Photo";
import SmartLink from "@/Components/Site/SmartLink";
import { slides } from "@/data/home";
import { productBySlug } from "@/data/products";

const SECONDS = 5;

/** The home page header: what Apharcad does, then each product. */
export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);
    // Slides play by themselves until the visitor takes over or asks for less motion.
    const [playing, setPlaying] = useState(false);
    const [resting, setResting] = useState(false);
    // Photos arrive one slide ahead, so a phone doesn't download slides nobody reaches.
    const [loaded, setLoaded] = useState([0]);
    // The first slide's text is there from the start. Later ones arrive with their slide.
    const [moved, setMoved] = useState(false);
    const touch = useRef(null);
    // Milliseconds this slide has left, so a rest pauses it along with its progress bar.
    const left = useRef(SECONDS * 1000);
    const running = playing && !resting;

    useEffect(() => {
        setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, []);

    // Must stay above the timer, which reads the reset value.
    useEffect(() => {
        left.current = SECONDS * 1000;
    }, [current, playing]);

    useEffect(() => {
        if (!running) return undefined;

        const started = performance.now();
        const timer = setTimeout(() => setCurrent((index) => (index + 1) % slides.length), left.current);

        return () => {
            clearTimeout(timer);
            left.current = Math.max(0, left.current - (performance.now() - started));
        };
    }, [running, current]);

    const load = (index) => setLoaded((list) => (list.includes(index) ? list : [...list, index]));

    useEffect(() => {
        load(current);
        if (current !== 0) setMoved(true);
        if (!playing) return undefined;

        const timer = setTimeout(() => load((current + 1) % slides.length), (SECONDS - 3) * 1000);

        return () => clearTimeout(timer);
    }, [current, playing]);

    const show = (index) => {
        setPlaying(false);
        setCurrent((index + slides.length) % slides.length);
    };

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Apharcad and its products"
            // A tap also counts as hovering, and would hold the slide until the next tap elsewhere.
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setResting(true); }}
            onPointerLeave={(event) => { if (event.pointerType === "mouse") setResting(false); }}
            // The heading also gets focus after a page change, which isn't a visitor using the carousel.
            onFocus={(event) => { if (event.target.matches("a, button")) setResting(true); }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setResting(false); }}
            // A second finger means a pinch to zoom, not a swipe.
            onTouchStart={(event) => { touch.current = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null; }}
            onTouchEnd={(event) => {
                if (!touch.current) return;
                const across = event.changedTouches[0].clientX - touch.current[0];
                const down = event.changedTouches[0].clientY - touch.current[1];
                if (Math.abs(across) > 50 && Math.abs(across) > Math.abs(down) * 1.5) show(current + (across < 0 ? 1 : -1));
                touch.current = null;
            }}
        >
            <div className="hero-slides grid overflow-hidden" data-moved={moved} aria-live={playing ? "off" : "polite"}>
                {slides.map((slide, index) => {
                    const active = index === current;
                    const Heading = index === 0 ? "h1" : "h2";
                    const status = productBySlug[slide.key]?.status;

                    return (
                        <div
                            key={slide.key}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${index + 1} of ${slides.length}`}
                            inert={!active}
                            data-active={active}
                            className={`hero-slide tone-fill tone-${slide.tone}`}
                        >
                            <div className="hero-photo" style={{ "--photo-x": slide.focus }}>
                                {(loaded.includes(index) || active) && (
                                    <Photo name={slide.image} alt={slide.alt} eager={index === 0} sizes="(min-width: 64rem) 62vw, 100vw" className="size-full object-cover" />
                                )}
                            </div>
                            <div className="hero-text wrap">
                                <div className="lg:max-w-[33rem] xl:max-w-[36rem]">
                                    {status && <p className="mb-4 inline-block rounded-md bg-white px-2.5 py-1 text-sm font-semibold text-ink">{status}</p>}
                                    <Heading className="title-xl hero-title lg:max-w-[8em]">{slide.title}</Heading>
                                    <p className="lede mt-5 max-w-lg text-(--on-tone-soft) lg:max-w-[24rem] xl:max-w-[27rem]">{slide.text}</p>
                                    <SmartLink href={slide.href} className="btn btn-white mt-7">{slide.button}</SmartLink>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="border-b border-line bg-white">
                <div className="wrap">
                    <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.key}
                                type="button"
                                aria-label={`Show slide ${index + 1}: ${slide.label}`}
                                aria-current={index === current ? "true" : undefined}
                                onClick={() => show(index)}
                                onPointerEnter={() => load(index)}
                                onFocus={() => load(index)}
                                className="group py-4 text-left sm:py-5"
                            >
                                <span className="block h-1 overflow-hidden rounded-full bg-[#8d7fa0]">
                                    {index === current && <span key={`${current}-${playing}`} className={`block h-full bg-purple-brand ${playing ? "hero-progress" : ""}`} style={{ animationDuration: `${SECONDS}s`, animationPlayState: resting ? "paused" : "running" }} />}
                                </span>
                                <span className="mt-2.5 block text-sm font-semibold text-ink-soft group-hover:text-ink group-aria-[current=true]:text-ink sm:text-base">{slide.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/** A campaign photo in three sizes. The files hold real product screens or clearly named example shops. */
export default function Photo({ name, alt, className = "", sizes = "100vw", eager = false, style }) {
    const src = `/images/photos/${name}.webp`;

    return (
        <img
            src={src}
            srcSet={`/images/photos/${name}-900.webp 900w, /images/photos/${name}-1200.webp 1200w, ${src} 1800w`}
            sizes={sizes}
            width={1800}
            height={1200}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            decoding="async"
            className={className}
            style={style}
        />
    );
}

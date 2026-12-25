import { Link } from "@inertiajs/react";

/** Internal addresses navigate in place. Other sites open in the same tab. */
export default function SmartLink({ href, children, ...props }) {
    return href.startsWith("/") ? (
        <Link href={href} {...props}>{children}</Link>
    ) : (
        <a href={href} {...props}>{children}</a>
    );
}

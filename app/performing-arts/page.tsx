import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
    title: "Performing Arts | Irene Mercadal",
    description: "Irene Mercadal's performing arts work.",
};

export default function PerformingArts() {
    return (
        <div className="container mx-auto max-w-6xl px-6 lg:px-0 py-16 pt-30 min-h-[90vh]">
            <h1 className="text-xl text-right mb-12 tracking-wide uppercase flex items-center justify-end gap-2"><strong>Videographer and Editor Reel</strong>  |  Performing Arts</h1>
            <div className="max-w-4xl mx-auto">
                <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                    <iframe
                        src="https://player.vimeo.com/video/1193846930?badge=0&autoplay=0&player_id=0&app_id=58479"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                        title="Videographer and Editor Reel - Performing Arts"
                    />

                </div>
            </div>
            <Script src="https://player.vimeo.com/api/player.js" strategy="lazyOnload" />
        </div>
    );
}

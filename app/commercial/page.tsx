import Image from 'next/image';
import { commercialProjects } from '@/app/data/commercialProjects';

function getThumbnail(embedUrl: string | undefined, mainImage: string | undefined ): string {
    const id = embedUrl?.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/)?.[1];
    return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : mainImage || "/placeholder.svg";
}

export default function Commercial(){
    return(
        <div className="container mx-auto px-8 sm:px-4 pt-24 pb-0 sm:py-24">
            <h1 className="text-xl font-bold mb-12 tracking-wide text-right">EDITORIAL & CORPORATE</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-2 sm:gap-y-0">
                {commercialProjects.map((project) => {
                    const thumbnailUrl = getThumbnail(project.embedUrl, project.mainImage);

                    return (
                        <a
                            key={project.id}
                            href={project.urlToItem}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative aspect-square overflow-hidden group block"
                        >
                            <Image
                                src={thumbnailUrl}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute z-10 inset-0 bg-gray-400 mix-blend-screen opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-50 p-6 gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-xl font-bold text-gray-900 uppercase tracking-wider text-center drop-shadow-sm">
                                    {project.title}
                                </span>
                                <p className="text-sm text-gray-900 text-center drop-shadow-sm">
                                    {project.mediaOutlet}
                                </p>
                                <span className="mt-4 px-3 py-1 text-xs font-semibold text-gray-900  uppercase tracking-widest">
                                    {project.roles}
                                </span>
                            </div>
                        </a>
                    );
                })}
            </div>
        </div>
    )
};

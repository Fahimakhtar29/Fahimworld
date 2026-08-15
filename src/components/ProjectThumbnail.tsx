import React, { useState, useEffect, useRef } from 'react';
import { Globe, ExternalLink, Monitor } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

interface ProjectThumbnailProps {
  src: string;
  alt: string;
  projectName: string;
  category?: string;
  url?: string;
  glowColor?: string;
  className?: string;
  aspectRatioClass?: string;
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
  src,
  alt,
  projectName,
  category,
  url,
  glowColor = '#06b6d4',
  className = '',
  aspectRatioClass = 'aspect-video'
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [fallbackAttempted, setFallbackAttempted] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
    setFallbackAttempted(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const handleError = () => {
    if (!fallbackAttempted && currentSrc.startsWith('/projects/') && !currentSrc.includes('/uploads/')) {
      const fallbackUrl = currentSrc.replace('/projects/', '/projects/uploads/');
      setFallbackAttempted(true);
      setCurrentSrc(fallbackUrl);
    } else {
      setHasError(true);
    }
  };

  return (
    <div className={`relative w-full ${aspectRatioClass} bg-slate-950 overflow-hidden select-none ${className}`}>
      {!hasError ? (
        <>
          {/* Loading background */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-slate-900/90 flex items-center justify-center">
              <div className="flex items-center gap-2 font-tech text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>LOADING PREVIEW...</span>
              </div>
            </div>
          )}

          <img
            ref={imgRef}
            src={currentSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={handleError}
            className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        /* Professional Fallback Preview (No broken image icons!) */
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-[#030712] border border-slate-800 p-4 flex flex-col justify-between items-center text-center">
          {/* Subtle background grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Top category & badge */}
          <div className="relative z-10 w-full flex items-center justify-between">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-[10px] font-tech text-cyan-300">
              <Monitor className="w-3 h-3 text-cyan-400" />
              <span>WEBSITE PREVIEW</span>
            </div>
            {category && (
              <span className="text-[10px] font-tech text-slate-400 uppercase truncate max-w-[140px]">
                {category}
              </span>
            )}
          </div>

          {/* Center Project Name & Icon */}
          <div className="relative z-10 my-auto py-2">
            <div 
              className="w-10 h-10 mx-auto mb-2 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center shadow-lg"
              style={{ borderColor: glowColor }}
            >
              <Globe className="w-5 h-5 text-cyan-400" />
            </div>
            <h4 className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
              {projectName}
            </h4>
            <p className="text-[11px] font-tech text-slate-400 mt-0.5">
              Live Digital Experience
            </p>
          </div>

          {/* Bottom Open Website Button */}
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                playSciFiSound('click');
              }}
              className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 font-tech font-bold text-xs tracking-wider transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] cursor-pointer"
            >
              <span>Open Website</span>
              <ExternalLink className="w-3 h-3 text-cyan-400" />
            </a>
          ) : (
            <div className="relative z-10 text-[10px] font-tech text-slate-500 uppercase">
              Interactive World
            </div>
          )}
        </div>
      )}
    </div>
  );
};

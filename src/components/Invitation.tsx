import React from 'react';
import Image from 'next/image';

export default function Invitation() {
    return (
        <div className="absolute inset-0 w-full min-h-[100dvh] bg-[#f9f6f0] flex flex-col items-center overflow-y-auto z-40 animate-fade-in relative px-4 py-12">
            {/* Default traditional background borders */}
            <div className="fixed inset-3 sm:inset-4 md:inset-6 border-[1.5px] border-[#c0a062] rounded-xl sm:rounded-2xl opacity-70 z-0 pointer-events-none">
                <div className="absolute inset-1 sm:inset-[6px] border border-[#d4af37]/40 rounded-lg sm:rounded-xl"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-start text-center w-full max-w-xl flex-1 mt-4">

                {/* Faint Background Dancer / Top Graphic */}
                <div
                    className="relative w-full max-w-[16rem] md:max-w-xs aspect-square mb-6 shrink-0 animate-[fade-in_1.5s_ease-out_forwards] mix-blend-multiply pointer-events-none"
                    style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)', maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)' }}
                >
                    <Image src="/dancer.png" alt="Traditional Welcome" fill className="object-cover object-top" priority />
                </div>

                {/* Parents Text */}
                <div className="flex flex-col gap-3 font-cinzel text-xs md:text-sm tracking-[0.2em] leading-relaxed mb-12 font-bold uppercase drop-shadow-sm opacity-0 animate-[fade-in_1s_ease-out_0.5s_forwards]">
                    <p className="text-[#8a764d] mb-1">WITH THE BLESSINGS OF THE ALMIGHTY,</p>
                    <p className="mt-1 text-[#73242e] tracking-[0.25em] text-sm md:text-base">MR. A H L SUSANTHA &amp; MRS. H N N PRIYANTHIE</p>
                    <p className="text-[#8a764d] text-[10px] md:text-xs my-1 font-semibold">AND</p>
                    <p className="text-[#73242e] tracking-[0.25em] text-sm md:text-base">MR. K HEMACHANDRA &amp; MRS. N A P RANJANI</p>
                    <p className="mt-5 text-[#8a764d] tracking-[0.2em]">JOYFULLY ANNOUNCE THE FORTHCOMING</p>
                    <p className="text-[#8a764d] tracking-[0.2em]">WEDDING OF THEIR BELOVED CHILDREN</p>
                </div>

                {/* Names */}
                <div className="flex flex-col items-center gap-[2px] opacity-0 animate-[fade-in_1.5s_ease-out_1s_forwards] mb-10">
                    <h1 className="font-cooless text-6xl sm:text-7xl md:text-[7rem] text-[#73242e] font-normal drop-shadow-sm leading-none shrink-0" style={{ letterSpacing: '0.05em' }}>
                        Hiruni
                    </h1>
                    <span className="font-cormorant text-2xl sm:text-3xl md:text-4xl text-[#c5a059] shrink-0 my-1 font-medium italic">and</span>
                    <h1 className="font-cooless text-6xl sm:text-7xl md:text-[7rem] text-[#73242e] font-normal drop-shadow-sm leading-none shrink-0" style={{ letterSpacing: '0.05em' }}>
                        Rusiru
                    </h1>
                </div>

                {/* Invite Text */}
                <div className="flex flex-col items-center gap-[8px] font-cinzel text-[10px] md:text-xs tracking-[0.15em] mb-12 w-full max-w-[340px] px-2 text-[#8a764d] font-semibold uppercase opacity-0 animate-[fade-in_1.5s_ease-out_1.5s_forwards]">
                    <p>WE WARMLY INVITE</p>
                    <div className="w-full border-b border-dashed border-[#c0a062] opacity-80 pb-1 my-2 flex items-end justify-start">
                        <span className="mr-2 text-[#73242e] font-bold text-[10px] md:text-xs">MR/MRS/MISS/MS</span>
                    </div>
                    <p className="leading-relaxed">TO JOIN US IN CELEBRATING THIS JOYFUL UNION<br />AND TO BLESS THE COUPLE WITH YOUR PRESENCE.</p>
                </div>

                {/* Date Block */}
                <div className="flex flex-row items-center justify-center gap-6 font-cinzel mb-12 uppercase drop-shadow-sm opacity-0 animate-[fade-in_1.5s_ease-out_1.8s_forwards]">
                    <div className="flex flex-col items-end text-[10px] md:text-xs tracking-widest border-r border-[#c0a062]/60 pr-5 md:pr-6 text-[#8a764d] font-bold">
                        <span className="mb-1 text-[#73242e]">WEDNESDAY</span>
                        <span>2026</span>
                    </div>
                    <div className="flex flex-col items-center px-2">
                        <span className="text-[10px] md:text-xs tracking-[0.4em] font-bold text-[#8a764d] mb-1">AUGUST</span>
                        <span className="text-5xl md:text-6xl font-normal text-[#73242e] leading-none mb-0 drop-shadow-sm">19</span>
                    </div>
                    <div className="flex flex-col items-start text-[10px] md:text-xs tracking-widest border-l border-[#c0a062]/60 pl-5 md:pl-6 text-[#8a764d] font-bold">
                        <span className="mb-1 text-[#73242e]">10.00AM</span>
                        <span>ONWARD</span>
                    </div>
                </div>

                {/* Venue */}
                <div className="flex flex-col items-center gap-[6px] font-cinzel text-xs md:text-sm tracking-[0.25em] mb-10 font-bold drop-shadow-sm uppercase opacity-0 animate-[fade-in_1.5s_ease-out_2s_forwards]">
                    <p className="text-[#73242e]">THE TEA TREE RESORT, BANDARAWELA</p>
                    <p className="text-[9px] md:text-[10px] text-[#8a764d] tracking-[0.3em] font-semibold mt-1">PORUWA CEREMONY 10.42AM</p>
                </div>

                {/* RSVP */}
                <div className="w-full text-center text-[#8a764d] font-cinzel text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase pb-8 opacity-0 animate-[fade-in_1.5s_ease-out_2.5s_forwards]">
                    RSVP 070 358 0880
                </div>

            </div>
        </div>
    );
}

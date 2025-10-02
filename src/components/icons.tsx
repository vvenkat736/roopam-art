import { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
      className="peacock-logo-animated"
    >
      <style>{`
        .peacock-logo-animated {
          animation: logo-sway 6s ease-in-out infinite;
          transform-origin: 50% 90%;
        }
        @keyframes logo-sway {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(2deg) scale(1.02); }
        }
        .peacock-logo-animated .feather {
          animation: feather-fade 2s ease-out forwards;
          opacity: 0;
        }
        @keyframes feather-fade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .peacock-logo-animated .feather-1 { animation-delay: 0s; }
        .peacock-logo-animated .feather-2 { animation-delay: 0.1s; }
        .peacock-logo-animated .feather-3 { animation-delay: 0.2s; }
        .peacock-logo-animated .feather-4 { animation-delay: 0.3s; }
        .peacock-logo-animated .feather-5 { animation-delay: 0.4s; }
        .peacock-logo-animated .feather-6 { animation-delay: 0.5s; }
        .peacock-logo-animated .feather-7 { animation-delay: 0.6s; }
      `}</style>
      <g fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Head and Body */}
        <path className="feather feather-4" d="M50 80 C 50 70, 60 65, 60 55 C 60 45, 50 25, 50 15 C 50 25, 40 45, 40 55 C 40 65, 50 70, 50 80 Z" fill="hsl(var(--primary))" />
        
        {/* Feathers */}
        <path className="feather feather-1" d="M50 82 C 20 75, 10 40, 30 15" />
        <path className="feather feather-2" d="M50 82 C 30 75, 25 45, 40 20" />
        <path className="feather feather-3" d="M50 82 C 40 78, 40 50, 45 25" />

        <path className="feather feather-5" d="M50 82 C 60 78, 60 50, 55 25" />
        <path className="feather feather-6" d="M50 82 C 70 75, 75 45, 60 20" />
        <path className="feather feather-7" d="M50 82 C 80 75, 90 40, 70 15" />
      </g>
    </svg>
  ),
};

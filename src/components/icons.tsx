import { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
      className="peacock-feather-logo"
    >
        <style>{`
            .peacock-feather-logo {
                transform-origin: bottom right;
                animation: gentle-sway 5s ease-in-out infinite;
            }

            @keyframes gentle-sway {
                0%, 100% {
                    transform: rotate(0deg);
                }
                50% {
                    transform: rotate(3deg);
                }
            }
        `}</style>
      <defs>
        <radialGradient id="feather-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#4A90E2" />
          <stop offset="40%" stopColor="#00A7C7" />
          <stop offset="70%" stopColor="#50E3C2" />
          <stop offset="90%" stopColor="#F8E71C" />
          <stop offset="100%" stopColor="#F5A623" />
        </radialGradient>
         <linearGradient id="eye-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#002D62" />
            <stop offset="100%" stopColor="#00537E" />
        </linearGradient>
      </defs>
      
      <path
        d="M 95,99 C 40,90 20,60 25,20"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      
      <path d="M 25,20 C 35,35 20,45 28,50" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 40,40 25,55 33,60" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 45,45 30,65 38,70" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 50,50 35,75 45,80" stroke="hsl(var(--primary))/80" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 55,55 40,85 53,88" stroke="hsl(var(--primary))/70" strokeWidth="0.5" fill="none"/>

      <path d="M 25,20 C 15,35 30,45 22,50" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 10,40 35,55 17,60" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 5,45 40,65 12,70" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>
      <path d="M 25,20 C 0,50 45,75 5,80" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none"/>

      <path 
        d="M 25,20 C 10,5 40,5 25,20 Q 25,3 15,10 C 20,-5 30,-5 40,10 Q 25,3 25,20"
        fill="url(#feather-gradient)"
      />
      
      <circle cx="27" cy="15" r="5" fill="url(#eye-gradient)" />
      
      <path d="M 27,14 A 2 2 0 0 1 29 16 A 1.5 1.5 0 0 1 27 17.5 A 1.5 1.5 0 0 1 25 16 A 2 2 0 0 1 27 14" fill="#D0021B"/>
    </svg>
  ),
};

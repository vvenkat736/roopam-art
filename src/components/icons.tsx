import { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
      fill="currentColor"
      className="peacock-logo"
    >
        <style>{`
            .peacock-logo .peacock-feather {
                transition: transform 0.5s ease-in-out;
                transform-origin: bottom center;
            }
            .peacock-logo:hover .peacock-feather {
                transform: scale(1.1) rotate(-5deg);
            }
            .peacock-logo:hover .peacock-feather:nth-child(2) {
                transform: scale(1.1) rotate(5deg);
            }
             .peacock-logo:hover .peacock-feather:nth-child(3) {
                transform: scale(1.1) rotate(-10deg);
            }
             .peacock-logo:hover .peacock-feather:nth-child(4) {
                transform: scale(1.1) rotate(10deg);
            }
        `}</style>
      <path className="peacock-feather" d="M128,16a80,80,0,0,0-80,80,8,8,0,0,0,16,0,64,64,0,1,1,64,64,8,8,0,0,0,0,16,80,80,0,0,0,80-80A80,80,0,0,0,128,16Z" opacity="0.3"/>
      <path className="peacock-feather" d="M192,96a64,64,0,1,0-64,64,64.07,64.07,0,0,0,64-64Zm-16,0a48,48,0,1,1-48-48A48.05,48.05,0,0,1,176,96Z" opacity="0.5"/>
      <path className="peacock-feather" d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" opacity="0.7"/>
       <path className="peacock-feather" d="M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144Z" />
      <path d="M128,112a16,16,0,1,0,16,16A16,16,0,0,0,128,112Z" />
      <path d="M112,240a8,8,0,0,1-8-8V179.32a48,48,0,0,1,48,0V232a8,8,0,0,1-16,0V182.63a32,32,0,0,0-16,0V232a8,8,0,0,1-8,8Z" />
    </svg>
  ),
};

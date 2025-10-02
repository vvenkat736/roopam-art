import { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
      fill="currentColor"
    >
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" />
      <path d="M168,88a40,40,0,0,0-76.49,14.07,24,24,0,1,0-3.51,47.85H168a40,40,0,0,0,0-80Zm0,64H88a24,24,0,0,0,0-48,40,40,0,0,0,80,0Z" />
    </svg>
  ),
};

import * as React from 'react';

export const FlutterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M7 14.5l5 5 5-5" />
    <path d="M7 9.5l5 5 5-5" />
    <path d="M12 21.5l5-5-5-5-5 5 5 5z" />
    <path d="M12 11.5l5-5-5-5-5 5 5 5z" />
  </svg>
);

export const DartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2l10 10-10 10L2 12 12 2z" />
    <path d="M12 2v20" />
    <path d="M2 12h20" />
  </svg>
);

export const SqliteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 2v20" />
    <path d="M4 12h16" />
    <path d="M12 6h8" />
    <path d="M12 18h8" />
  </svg>
);

export const PostgresqlIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    <path d="M12 11h-1v-1a2 2 0 1 1 4 0v4a2 2 0 0 1-2 2h-1v-5zM12 13h1.5" />
    <path d="M10 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
  </svg>
);

export const ReactIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="2" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="M4.93 4.93l1.41 1.41" />
    <path d="M17.66 17.66l1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="M4.93 19.07l1.41-1.41" />
    <path d="M17.66 6.34l1.41-1.41" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
  </svg>
);

export const TypescriptIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#3178C6" d="M0 0h48v48H0z" />
    <path
      fill="#fff"
      d="M27.5 24.3h-7.6v-3.1h7.6c1.6 0 2.9-1.3 2.9-2.9v-2.1c0-1.6-1.3-2.9-2.9-2.9h-9.5c-.8 0-1.5.7-1.5 1.5v12.9c0 .8.7 1.5 1.5 1.5h11v-3.1c-1.6-.1-3.4-1.8-3.4-1.8z"
    />
  </svg>
);

export const ShadcnuiIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" />
  </svg>
);

export const ReactHookFormIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
  </svg>
);

export const ZodIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 18H5V4h14v16z" />
  </svg>
);

export const TailwindCssIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M12 1.5c-5.8 0-10.5 4.7-10.5 10.5s4.7 10.5 10.5 10.5 10.5-4.7 10.5-10.5S17.8 1.5 12 1.5zm0 19c-4.7 0-8.5-3.8-8.5-8.5S7.3 3.5 12 3.5s8.5 3.8 8.5 8.5-3.8 8.5-8.5 8.5z"
      fill="#44A8B3"
    />
    <path
      d="M7.1 11.3c.4-.4 1-.4 1.4 0 .4.4.4 1 0 1.4l-2.8 2.8c-.4.4-1 .4-1.4 0-.4-.4-.4-1 0-1.4l2.8-2.8zm8.4-2.8c.4-.4 1-.4 1.4 0 .4.4.4 1 0 1.4l-2.8 2.8c-.4.4-1 .4-1.4 0-.4-.4-.4-1 0-1.4l2.8-2.8z"
      fill="#44A8B3"
    />
  </svg>
);

export const FirebaseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 144"
    {...props}
  >
    <path
      fill="#FFCA28"
      d="M118.6 88.6L99.3 144 61.3 105.9 42 86.6 61.3 67.3 76 52.6 118.6 88.6z"
    />
    <path
      fill="#FFA000"
      d="M42 86.6l19.3-19.3L42 48 0 86.6l42 42.1 19.3-19.4L42 86.6z"
    />
    <path
      fill="#F57C00"
      d="M118.6 88.6l-42-36-24-24.1-8.6 8.6 65.9 65.9L138 83.6l-19.4 5z"
    />
    <path
      fill="#FFCA28"
      d="M61.3 105.9l-19.3 19.4 56.6-56.6-15.3-15.3-22 22z"
    />
  </svg>
);

export const JavascriptIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#F7DF1E" d="M0 0h48v48H0z" />
    <path d="M34.1 36.3c1.5-1 2.6-2.5 3.1-4.4.5-1.9.3-3.9-.6-5.8-.9-1.9-2.4-3.5-4.4-4.6-2-1.1-4.3-1.6-6.6-1.5-2.3.1-4.6.8-6.6 2s-3.7 2.9-4.8 5-1.6 4.5-1.4 7 .8 4.9 2.2 7.1 3.2 3.9 5.5 5.1c2.3 1.2 4.9 1.7 7.5 1.5 2.6-.2 5.1-1.1 7.2-2.6.4-.3.3-.9-.2-1l-2.4-2.5c-.3-.3-.7-.4-1.1-.1-1.1.7-2.4 1.1-3.7 1.1-1.3 0-2.6-.4-3.6-1.2-1-.8-1.7-2-1.9-3.3-.2-1.3.1-2.7.8-3.9.7-1.2 1.8-2.1 3.1-2.6 1.3-.5 2.7-.5 4 .1 1.3.6 2.4 1.6 3.1 2.9.7 1.3 1 2.8.8 4.3-.2 1.5-.9 2.9-2.1 4-.4.4-.2 1 .3 1.2l2.3 1.2c.4.2.9.1 1.1-.3z" />
  </svg>
);

export const JavaIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#5382a1" d="M11 4h26v40H11z" />
    <path fill="#fff" d="M24 37c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm0-14c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z" />
    <path fill="#f44336" d="M24 4c-5 0-9 4-9 9v10h18V13c0-5-4-9-9-9zm0 16h-6v-4h6v4z" />
  </svg>
);

export const HtmlIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#E65100" d="m6 42 3.5-31.1L24 4l14.5 6.9L42 42l-18-5z" />
    <path fill="#FF6D00" d="M24 7.2v33.4l13.5-3.8L39.3 9z" />
    <path fill="#fff" d="m34.3 14.5-1-11.2-9.3-2.3v30.8l7.5 2.1.8-9.1-8.3-2.2v-7.2h8.3zm-14.6 11.2 5.5 1.5v-7.2h-5.5v5.7z" />
  </svg>
);

export const CssIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#0277BD" d="m6 42 3.5-31.1L24 4l14.5 6.9L42 42l-18-5z" />
    <path fill="#039BE5" d="M24 7.2v33.4l13.5-3.8L39.3 9z" />
    <path fill="#fff" d="M34.3 14.5h-10l.3 3.5h9.4l-.8 9.1-8.2 2.1v-3.8l5.2-1.4.3-3.6h-9.4l-.7-7.9h14.4z" />
  </svg>
);

export const PhpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#8892BF" d="M24 4c-8.3 0-15 6.7-15 15s6.7 15 15 15c5.1 0 9.6-2.5 12.4-6.4.4-.6.3-1.4-.3-1.8l-3.3-2.1c-.5-.3-1.1-.2-1.5.2-1.8 2-4.2 3.1-6.9 3.1-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8c0 1.2-.3 2.4-.8 3.4-.2.4.1.9.6 1l3.5 1.3c.5.2 1-.2 1.1-.7 1.2-3.3 1.6-7.3 0-10.8C35.2 8.3 29.9 4 24 4zm-4 13h4v-4h-4v4z" />
    <ellipse fill="#6C7CB2" cx="24" cy="24" rx="10" ry="10" />
    <text x="18" y="28" fill="#fff" fontSize="10">php</text>
  </svg>
);

export const OracleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#f44336" d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4zm-6 26h-4V18h4v12zm8 0h-4V18h4v12zm8 0h-4V18h4v12z" />
  </svg>
);

export const GitIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#F05030" d="M42 24c0 9.9-8.1 18-18 18S6 33.9 6 24 14.1 6 24 6s18 8.1 18 18z" />
    <path fill="#fff" d="m32.4 22.1-7.5-7.5c-.5-.5-1.4-.5-1.9 0l-1.9 1.9c-.5.5-.5 1.4 0 1.9l3.8 3.8-3.8 3.8c-.5.5-.5 1.4 0 1.9l1.9 1.9c.5.5 1.4.5 1.9 0l7.5-7.5c.6-.5.6-1.4.1-1.9zM22 29h-4c-.6 0-1-.4-1-1v-8c0-.6.4-1 1-1h4c.6 0 1 .4 1 1v8c0 .6-.4 1-1 1z" />
  </svg>
);

export const KotlinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#7F52FF" d="M48 48H0V0h48L24 24z" />
  </svg>
);

export const CodeigniterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#DD4814" d="m24.1 3.3-15 8.6c-.6.3-.9 1-.9 1.7v17.3c0 .7.3 1.4.9 1.7l15 8.6c.6.3 1.2.3 1.8 0l15-8.6c.6-.3.9-1 .9-1.7V13.6c0-.7-.3-1.4-.9-1.7l-15-8.6c-.6-.4-1.2-.4-1.8 0z" />
    <path fill="#fff" d="m29.1 18.3-1.8-1.7c-.4-.4-.9-.4-1.3 0l-5.6 5.6-5.6-5.6c-.4-.4-.9-.4-1.3 0l-1.8 1.7c-.4.4-.4.9 0 1.3l5.6 5.6-5.6 5.6c-.4.4-.4.9 0 1.3l1.8 1.7c.4.4.9.4 1.3 0l5.6-5.6 5.6 5.6c.4.4.9.4 1.3 0l1.8-1.7c.4-.4.4-.9 0-1.3l-5.6-5.6 5.6-5.6c.3-.4.3-.9-.1-1.3z" />
  </svg>
);

export const MysqlIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#00758F" d="M37 11c-3.9 0-7 3.1-7 7v1h-6v-1c0-3.9-3.1-7-7-7s-7 3.1-7 7v14c0 3.9 3.1 7 7 7s7-3.1 7-7v-1h6v1c0 3.9 3.1 7 7 7s7-3.1 7-7V18c0-3.9-3.1-7-7-7z" />
    <path fill="#fff" d="M24 32c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z" />
  </svg>
);

export const NextjsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 394 80"
    {...props}
  >
    <path
      fill="#000"
      d="M56.8 0v78.4h11.2V0zM122.3 22.3c-2.3-2.1-5.2-3.1-8.7-3.1-3.5 0-6.4.9-8.8 2.8-2.4 1.9-3.6 4.3-3.6 7.3v26.5h11.2V32.4c0-1.8.6-3.2 1.8-4.2s2.8-1.5 4.8-1.5c2 0 3.6.5 4.8 1.5s1.8 2.4 1.8 4.2v26.5h11.2V25.9c.1-2.9-1.1-5.3-3.4-7-2.4-1.8-5.3-2.6-8.7-2.6zM157.1 0v78.4h37.4v-10h-26.2V48.1h20.6V38h-20.6V10h26.2V0zM224.2 48.1h-16.1l-10.3 30.3h12.5l2.4-7.4h16.2l2.4 7.4h12.5zM221.7 39L214 16.5 206.3 39zM259.9 0v78.4h11.2V0zM324.7 22.3c-2.3-2.1-5.2-3.1-8.7-3.1-3.5 0-6.4.9-8.8 2.8-2.4 1.9-3.6 4.3-3.6 7.3v26.5h11.2V32.4c0-1.8.6-3.2 1.8-4.2s2.8-1.5 4.8-1.5c2 0 3.6.5 4.8 1.5s1.8 2.4 1.8 4.2v26.5h11.2V25.9c.1-2.9-1.1-5.3-3.4-7-2.4-1.8-5.3-2.6-8.7-2.6zM359 0v78.4h33.8v-10H370.2V0z"
    />
    <path
      fill="#000"
      d="M37.3 39.2c0 10.1-8.2 18.3-18.3 18.3S.7 49.3.7 39.2c0-10.1 8.2-18.3 18.3-18.3s18.3 8.2 18.3 18.3zm-11.2 0c0-3.9-3.2-7.1-7.1-7.1s-7.1 3.2-7.1 7.1c0 3.9 3.2 7.1 7.1 7.1s7.1-3.2 7.1-7.1z"
    />
  </svg>
);

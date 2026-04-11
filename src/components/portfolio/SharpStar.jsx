export default function SharpStar({ className, style, stop1Ref, stop2Ref }) {
  return (
    <svg
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
    >
      <defs>
        <linearGradient
          id="heroStarGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop ref={stop1Ref} offset="0%" stopColor="#8e9487" />
          <stop ref={stop2Ref} offset="100%" stopColor="#f0c808" />
        </linearGradient>
      </defs>
      <polygon
        points="50,10 35.8578491,35.8578491 10,50 35.8578491,64.1420898 50,90 64.1421509,64.1420898 90,50 64.1421509,35.8578491"
        fill="url(#heroStarGradient)"
      />
    </svg>
  );
}

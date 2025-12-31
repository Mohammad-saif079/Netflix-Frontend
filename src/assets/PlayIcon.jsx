const PlayIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <path
      d="M21.409 9.35282C21.8893 9.60823 22.291 9.98951 22.5712 10.4558C22.8514 10.9221 22.9994 11.4558 22.9994 11.9998C22.9994 12.5438 22.8514 13.0775 22.5712 13.5438C22.291 14.0101 21.8893 14.3914 21.409 14.6468L8.597 21.6138C6.534 22.7368 4 21.2768 4 18.9678V5.03282C4 2.72282 6.534 1.26382 8.597 2.38482L21.409 9.35282Z"
      fill={color}
    />
  </svg>
);

export default PlayIcon;

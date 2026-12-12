import { clipPath } from "../../Utils/Consts";

function Badge({ children, className, color, clip }) {
  return (
    <article
      style={{ backgroundColor: color, ...clipPath.card(clip) }}
      className={`relative p-px w-fit`}
    >
      <div
        style={{ ...clipPath.card(clip - 1) }} // 8 minus the 1px padding keeps the border stroke uniform
        className={`relative w-full h-full bg-slate-950 ${className}`}
      >
        {children}
      </div>
    </article>
  );
}

export default Badge;

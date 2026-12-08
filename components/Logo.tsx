// eslint-disable-next-line @next/next/no-img-element
export default function Logo({
  className = "",
  size = 34,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <a
      href="/"
      aria-label="NITRA home"
      className={`flex flex-col items-center ${className}`}
    >
      <img
        src="/images/logo.webp"
        alt=""
        style={{ height: size }}
        className="w-auto"
      />
      <span className="mt-1 pl-[0.35em] font-serif text-[30px] leading-none tracking-[0.15em] text-brown">
        NITRA
      </span>
    </a>
  );
}

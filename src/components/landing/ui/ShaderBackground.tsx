interface LinearBackgroundProps {
  className?: string
}

export default function LinearBackground({
  className = "",
}: LinearBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 -z-10 ${className}`}
      style={{
        background:
          "linear-gradient(90deg, rgba(84, 118, 255, 1) 0%, rgba(0, 2, 74, 1) 71%)",
      }}
    />
  )
}
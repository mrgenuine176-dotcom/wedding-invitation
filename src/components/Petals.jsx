const petals = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 17) % 100}%`,
  delay: `${(index % 9) * 0.8}s`,
  duration: `${8 + (index % 5)}s`,
  size: `${12 + (index % 4) * 4}px`,
}));

function Petals() {
  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size,
          }}
        />
      ))}
    </div>
  );
}

export default Petals;
const COLUMNAS = {
  3: "grid grid-cols-1 gap-4 auto-rows-[minmax(180px,auto)] sm:grid-cols-2 lg:grid-cols-3",
  4: "grid grid-cols-1 gap-4 auto-rows-[minmax(150px,auto)] sm:grid-cols-2 lg:grid-cols-4",
};

const BentoGrid = ({ columnas = 4, className = "", children }) => (
  <div className={`${COLUMNAS[columnas] ?? COLUMNAS[4]} ${className}`}>
    {children}
  </div>
);

export default BentoGrid;

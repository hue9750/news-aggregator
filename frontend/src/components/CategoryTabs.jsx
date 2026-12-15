
const categories = [
  "All",
  "Technology",
  "Finance",
  "Global",
  "Sports"
];

export default function CategoryTabs({ selected, onSelect }) {
  return (
    <div className="category-tabs">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onSelect(category.toLowerCase())}
          className={
            selected === category.toLowerCase()
              ? "category-active"
              : ""
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}

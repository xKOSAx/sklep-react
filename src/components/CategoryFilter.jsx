function CategoryFilter({
    categories,
    category,
    setCategory,
  }) {
    return (
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">
          Wszystkie kategorie
        </option>
  
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    );
  }
  
  export default CategoryFilter;
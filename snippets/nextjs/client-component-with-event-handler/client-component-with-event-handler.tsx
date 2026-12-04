"use client";

export default function SearchInput({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    onSearch(formData.get("query"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="query" placeholder="Search..." />
      <button type="submit">Search</button>
    </form>
  );
}

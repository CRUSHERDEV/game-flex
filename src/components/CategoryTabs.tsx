
import React, { useState } from 'react';

const categories = ['All', 'Action', 'Puzzle', 'Strategy', 'Sports', 'Racing'];

interface CategoryTabsProps {
  onSelect?: (category: string) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({ onSelect }) => {
  const [active, setActive] = useState('All');

  return (
    <div id='categories' style={{ display: 'flex', justifyContent: 'center', gap: '16px', padding: '20px 0', flexWrap: 'wrap' }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => { setActive(cat); onSelect?.(cat); }}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: active === cat ? '2px solid #FF4C29' : '1px solid #666',
            backgroundColor: active === cat ? '#FF4C29' : 'transparent',
            color: active === cat ? '#fff' : '#F5F5F5',
            cursor: 'pointer'
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;


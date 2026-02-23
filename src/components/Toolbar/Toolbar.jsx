import React from 'react';
import './Toolbar.css';

function Toolbar({ filters, selectedCategory, onClick }) {
    return (
        <div className="toolbar">
            {filters.map((filter) => {
                const isActive = filter === selectedCategory;
                return (
                    <a
                        key={filter}
                        href="#"
                        className={`toolbar-btn ${isActive ? 'active' : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            onClick(filter);
                        }}
                    >
                        {filter}
                    </a>
                );
            })}
        </div>
    );
}

export default Toolbar;

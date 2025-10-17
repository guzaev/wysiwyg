import React, { useState } from "react";
import "./BlockSelector.css";

const BlockSelector = ({ blocks, onBlockSelect, onClose }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredBlocks = blocks.filter(
        (block) =>
            block.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            block.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleBlockClick = (block) => {
        onBlockSelect(block.content);
    };

    return (
        <div className="block-selector-overlay">
            <div className="block-selector">
                <div className="block-selector-header">
                    <h3>Выберите блок для вставки</h3>
                    <button className="close-btn" onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className="block-selector-search">
                    <input
                        type="text"
                        placeholder="Поиск блоков..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="block-selector-content">
                    {filteredBlocks.length === 0 ? (
                        <div className="empty-state">
                            <p>
                                {searchTerm
                                    ? "Блоки не найдены"
                                    : "Нет сохраненных блоков"}
                            </p>
                            <p>
                                {searchTerm
                                    ? "Попробуйте изменить поисковый запрос"
                                    : "Создайте контент и сохраните его как блок"}
                            </p>
                        </div>
                    ) : (
                        <div className="blocks-grid">
                            {filteredBlocks.map((block) => (
                                <div
                                    key={block.id}
                                    className="block-item"
                                    onClick={() => handleBlockClick(block)}
                                >
                                    <div className="block-preview">
                                        <div
                                            className="block-content"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    block.content.substring(
                                                        0,
                                                        150
                                                    ) +
                                                    (block.content.length > 150
                                                        ? "..."
                                                        : ""),
                                            }}
                                        />
                                    </div>
                                    <div className="block-meta">
                                        <span className="block-title">
                                            {block.title}
                                        </span>
                                        <span className="block-date">
                                            {block.createdAt}
                                        </span>
                                    </div>
                                    <div className="block-insert-hint">
                                        Нажмите для вставки
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlockSelector;

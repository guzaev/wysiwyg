import React from "react";
import "./SavedBlocksWindow.css";

const SavedBlocksWindow = ({ blocks, onLoadBlock, onDeleteBlock, onClose }) => {
    return (
        <div className="blocks-window-overlay">
            <div className="blocks-window">
                <div className="blocks-window-header">
                    <h2>Сохраненные блоки</h2>
                    <button className="close-btn" onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className="blocks-window-content">
                    {blocks.length === 0 ? (
                        <div className="empty-state">
                            <p>Нет сохраненных блоков</p>
                            <p>Создайте контент и нажмите "Сохранить блок"</p>
                        </div>
                    ) : (
                        <div className="blocks-list">
                            {blocks.map((block) => (
                                <div key={block.id} className="block-item">
                                    <div className="block-preview">
                                        <div
                                            className="block-content"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    block.content.substring(
                                                        0,
                                                        200
                                                    ) +
                                                    (block.content.length > 200
                                                        ? "..."
                                                        : ""),
                                            }}
                                        />
                                        <div className="block-meta">
                                            <span className="block-title">
                                                {block.title}
                                            </span>
                                            <span className="block-date">
                                                {block.createdAt}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="block-actions">
                                        <button
                                            className="load-btn"
                                            onClick={() =>
                                                onLoadBlock(block.content)
                                            }
                                            title="Загрузить в редактор"
                                        >
                                            📝 Загрузить
                                        </button>
                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                onDeleteBlock(block.id)
                                            }
                                            title="Удалить блок"
                                        >
                                            🗑️ Удалить
                                        </button>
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

export default SavedBlocksWindow;

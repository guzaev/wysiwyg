import React from "react";
import "./DocumentBuilder.css";

const DocumentBuilder = ({
    blocks,
    selectedBlocks,
    documentTitle,
    onBlockSelect,
    onBlockReorder,
    onTitleChange,
    onBuildDocument,
    onClear,
    onCancel,
}) => {
    const selectedBlocksData = blocks.filter((block) =>
        selectedBlocks.includes(block.id)
    );

    const moveBlock = (blockId, direction) => {
        const currentIndex = selectedBlocks.indexOf(blockId);
        if (currentIndex === -1) return;

        const newSelectedBlocks = [...selectedBlocks];
        const newIndex =
            direction === "up" ? currentIndex - 1 : currentIndex + 1;

        if (newIndex >= 0 && newIndex < selectedBlocks.length) {
            [newSelectedBlocks[currentIndex], newSelectedBlocks[newIndex]] = [
                newSelectedBlocks[newIndex],
                newSelectedBlocks[currentIndex],
            ];
            onBlockReorder(newSelectedBlocks);
        }
    };

    const removeBlock = (blockId) => {
        onBlockSelect(blockId);
    };

    return (
        <div className="document-builder">
            <div className="builder-header">
                <h2>Сборка документа</h2>
                <p>Выберите блоки и расположите их в нужном порядке</p>
            </div>

            <div className="builder-content">
                <div className="builder-sidebar">
                    <div className="title-section">
                        <label htmlFor="document-title">
                            Название документа:
                        </label>
                        <input
                            id="document-title"
                            type="text"
                            value={documentTitle}
                            onChange={(e) => onTitleChange(e.target.value)}
                            placeholder="Введите название документа..."
                            className="title-input"
                        />
                    </div>

                    <div className="available-blocks">
                        <h3>Доступные блоки ({blocks.length})</h3>
                        <div className="blocks-grid">
                            {blocks.map((block) => (
                                <div
                                    key={block.id}
                                    className={`block-card ${
                                        selectedBlocks.includes(block.id)
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() => onBlockSelect(block.id)}
                                >
                                    <div className="block-preview">
                                        <div
                                            className="block-content"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    block.content.substring(
                                                        0,
                                                        100
                                                    ) +
                                                    (block.content.length > 100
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
                                    <div className="block-checkbox">
                                        {selectedBlocks.includes(block.id)
                                            ? "✓"
                                            : ""}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="builder-main">
                    <div className="document-preview">
                        <h3>
                            Предварительный просмотр
                            {selectedBlocksData.length > 0 &&
                                ` (${selectedBlocksData.length} блоков)`}
                        </h3>

                        {selectedBlocksData.length === 0 ? (
                            <div className="empty-preview">
                                <p>Выберите блоки для создания документа</p>
                            </div>
                        ) : (
                            <div className="preview-content">
                                {documentTitle && (
                                    <h1 className="document-title-preview">
                                        {documentTitle}
                                    </h1>
                                )}
                                {selectedBlocksData.map((block, index) => (
                                    <div
                                        key={block.id}
                                        className="preview-block"
                                    >
                                        <div className="block-controls">
                                            <span className="block-number">
                                                {index + 1}
                                            </span>
                                            <button
                                                className="move-btn"
                                                onClick={() =>
                                                    moveBlock(block.id, "up")
                                                }
                                                disabled={index === 0}
                                                title="Переместить вверх"
                                            >
                                                ↑
                                            </button>
                                            <button
                                                className="move-btn"
                                                onClick={() =>
                                                    moveBlock(block.id, "down")
                                                }
                                                disabled={
                                                    index ===
                                                    selectedBlocksData.length -
                                                        1
                                                }
                                                title="Переместить вниз"
                                            >
                                                ↓
                                            </button>
                                            <button
                                                className="remove-btn"
                                                onClick={() =>
                                                    removeBlock(block.id)
                                                }
                                                title="Удалить из документа"
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <div
                                            className="block-content-preview"
                                            dangerouslySetInnerHTML={{
                                                __html: block.content,
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="builder-actions">
                <button
                    className="action-btn secondary"
                    onClick={onClear}
                    disabled={selectedBlocks.length === 0}
                >
                    Очистить выбор
                </button>
                <button className="action-btn secondary" onClick={onCancel}>
                    Отмена
                </button>
                <button
                    className="action-btn primary"
                    onClick={onBuildDocument}
                    disabled={selectedBlocks.length === 0}
                >
                    Собрать документ ({selectedBlocks.length})
                </button>
            </div>
        </div>
    );
};

export default DocumentBuilder;

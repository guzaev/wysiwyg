import React, { useState, useEffect } from "react";
import Editor from "./Editor";
import "./WysiwygEditorV2.css";

const WysiwygEditorV2 = () => {
    const [contentLibrary, setContentLibrary] = useState([]);
    const [contentBlocks, setContentBlocks] = useState([]);
    const [draggedBlockId, setDraggedBlockId] = useState(null);
    const [dragOverBlockId, setDragOverBlockId] = useState(null);
    const [useNotionToolbar, setUseNotionToolbar] = useState(true);

    // Загрузка данных из localStorage при инициализации
    useEffect(() => {
        const savedBlocks = localStorage.getItem("wysiwyg-content-blocks");
        if (savedBlocks) {
            try {
                setContentBlocks(JSON.parse(savedBlocks));
            } catch (error) {
                console.error("Ошибка загрузки сохраненных блоков:", error);
            }
        }
    }, []);

    // Сохранение блоков в localStorage при изменении
    useEffect(() => {
        if (contentBlocks.length > 0) {
            localStorage.setItem(
                "wysiwyg-content-blocks",
                JSON.stringify(contentBlocks)
            );
        }
    }, [contentBlocks]);

    // Добавление нового блока
    const addNewBlock = () => {
        const newBlock = {
            id: Date.now(),
            title: `Блок ${contentBlocks.length + 1}`,
            content: "<p>Начните печатать здесь...</p>",
            createdAt: new Date().toLocaleString("ru-RU"),
        };
        setContentBlocks((prev) => [...prev, newBlock]);
    };

    // Удаление блока
    const deleteBlock = (blockId) => {
        if (confirm("Вы уверены, что хотите удалить этот блок?")) {
            setContentBlocks((prev) =>
                prev.filter((block) => block.id !== blockId)
            );
        }
    };

    // Дублирование блока
    const duplicateBlock = (blockId) => {
        const blockToDuplicate = contentBlocks.find(
            (block) => block.id === blockId
        );
        if (blockToDuplicate) {
            const duplicatedBlock = {
                id: Date.now(),
                title: `${blockToDuplicate.title} (копия)`,
                content: blockToDuplicate.content,
                createdAt: new Date().toLocaleString("ru-RU"),
            };

            const blockIndex = contentBlocks.findIndex(
                (block) => block.id === blockId
            );
            const newBlocks = [...contentBlocks];
            newBlocks.splice(blockIndex + 1, 0, duplicatedBlock);

            setContentBlocks(newBlocks);
        }
    };

    // Обновление контента блока
    const updateBlockContent = (blockId, newContent) => {
        setContentBlocks((prev) =>
            prev.map((block) =>
                block.id === blockId ? { ...block, content: newContent } : block
            )
        );
    };

    // Обновление заголовка блока
    const updateBlockTitle = (blockId, newTitle) => {
        setContentBlocks((prev) =>
            prev.map((block) =>
                block.id === blockId ? { ...block, title: newTitle } : block
            )
        );
    };

    // Drag and Drop функционал
    const handleDragStart = (e, blockId) => {
        setDraggedBlockId(blockId);
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/html", "");
    };

    const handleDragOver = (e, targetBlockId) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        setDragOverBlockId(targetBlockId);
    };

    const handleDragLeave = () => {
        setDragOverBlockId(null);
    };

    const handleDrop = (e, targetBlockId) => {
        e.preventDefault();
        setDragOverBlockId(null);

        if (draggedBlockId === targetBlockId) return;

        const draggedIndex = contentBlocks.findIndex(
            (block) => block.id === draggedBlockId
        );
        const targetIndex = contentBlocks.findIndex(
            (block) => block.id === targetBlockId
        );

        const newBlocks = [...contentBlocks];
        const draggedBlock = newBlocks[draggedIndex];

        // Удаляем перетаскиваемый блок
        newBlocks.splice(draggedIndex, 1);

        // Вставляем его в новую позицию
        const newTargetIndex =
            draggedIndex < targetIndex ? targetIndex - 1 : targetIndex;
        newBlocks.splice(newTargetIndex, 0, draggedBlock);

        setContentBlocks(newBlocks);
        setDraggedBlockId(null);
    };

    const handleDragEnd = () => {
        setDraggedBlockId(null);
        setDragOverBlockId(null);
    };

    // Очистка всех блоков
    const clearAllBlocks = () => {
        if (
            confirm(
                "Вы уверены, что хотите удалить все блоки? Это действие нельзя отменить."
            )
        ) {
            setContentBlocks([]);
            localStorage.removeItem("wysiwyg-content-blocks");
        }
    };

    return (
        <div className="wysiwyg-editor-v2">
            <header className="editor-header">
                <h1>WYSIWYG Редактор V2</h1>
                <p>Редактор с поддержкой множественных блоков контента</p>
                <div className="header-controls">
                    <button className="add-block-btn" onClick={addNewBlock}>
                        + Добавить блок
                    </button>
                    <button
                        className={`toolbar-toggle-btn ${
                            useNotionToolbar ? "active" : ""
                        }`}
                        onClick={() => setUseNotionToolbar(!useNotionToolbar)}
                        title={
                            useNotionToolbar
                                ? "Переключить на обычный тулбар"
                                : "Переключить на Notion тулбар"
                        }
                    >
                        {useNotionToolbar ? "📝" : "🎨"}{" "}
                        {useNotionToolbar ? "Notion" : "Обычный"}
                    </button>
                </div>
            </header>

            <main className="editor-main">
                {contentBlocks.length === 0 ? (
                    <div className="empty-state">
                        <h2>Нет блоков контента</h2>
                        <p>
                            Нажмите "Добавить блок" чтобы создать первый блок
                            редактора
                        </p>
                    </div>
                ) : (
                    <div className="blocks-container">
                        {contentBlocks.map((block, index) => (
                            <div
                                key={block.id}
                                className={`content-block ${
                                    draggedBlockId === block.id
                                        ? "dragging"
                                        : ""
                                } ${
                                    dragOverBlockId === block.id
                                        ? "drag-over"
                                        : ""
                                }`}
                                draggable
                                onDragStart={(e) =>
                                    handleDragStart(e, block.id)
                                }
                                onDragOver={(e) => handleDragOver(e, block.id)}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, block.id)}
                                onDragEnd={handleDragEnd}
                            >
                                <div className="block-header">
                                    <input
                                        type="text"
                                        value={block.title}
                                        onChange={(e) =>
                                            updateBlockTitle(
                                                block.id,
                                                e.target.value
                                            )
                                        }
                                        className="block-title-input"
                                        placeholder="Название блока"
                                    />
                                    <div className="block-actions">
                                        <span className="block-number">
                                            #{index + 1}
                                        </span>
                                        <button
                                            className="duplicate-block-btn"
                                            onClick={() =>
                                                duplicateBlock(block.id)
                                            }
                                            title="Дублировать блок"
                                        >
                                            📋
                                        </button>
                                        <button
                                            className="delete-block-btn"
                                            onClick={() =>
                                                deleteBlock(block.id)
                                            }
                                            title="Удалить блок"
                                        >
                                            ×
                                        </button>
                                    </div>
                                </div>

                                <div className="block-content">
                                    <Editor
                                        content={block.content}
                                        onContentChange={(newContent) =>
                                            updateBlockContent(
                                                block.id,
                                                newContent
                                            )
                                        }
                                        savedBlocks={contentLibrary}
                                        onBlockSelect={() => {}}
                                        onBlockSave={() => {}}
                                        onBlockDelete={() => {}}
                                        useNotionToolbar={useNotionToolbar}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <footer className="editor-footer">
                <div className="blocks-info">
                    Всего блоков: {contentBlocks.length}
                </div>
                {contentBlocks.length > 0 && (
                    <button className="clear-all-btn" onClick={clearAllBlocks}>
                        🗑️ Очистить все блоки
                    </button>
                )}
            </footer>
        </div>
    );
};

export default WysiwygEditorV2;

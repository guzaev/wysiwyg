import React, { useState } from "react";
import Editor from "./components/Editor";
import SavedBlocksWindow from "./components/SavedBlocksWindow";
import DocumentBuilder from "./components/DocumentBuilder";
import "./App.css";

function App() {
    const [content, setContent] = useState("");
    const [savedBlocks, setSavedBlocks] = useState([]);
    const [showBlocksWindow, setShowBlocksWindow] = useState(false);
    const [documentBuilderMode, setDocumentBuilderMode] = useState(false);
    const [selectedBlocks, setSelectedBlocks] = useState([]);
    const [documentTitle, setDocumentTitle] = useState("");

    const handleSave = () => {
        if (content.trim()) {
            const newBlock = {
                id: Date.now(),
                content: content,
                title:
                    content.replace(/<[^>]*>/g, "").substring(0, 50) +
                    (content.length > 50 ? "..." : ""),
                createdAt: new Date().toLocaleString("ru-RU"),
            };
            setSavedBlocks((prev) => [newBlock, ...prev]);
            alert("Блок сохранен в список!");
        } else {
            alert("Нельзя сохранить пустой блок!");
        }
    };

    const handleClear = () => {
        if (confirm("Вы уверены, что хотите очистить редактор?")) {
            setContent("<p>Начните печатать здесь...</p>");
        }
    };

    const handleExport = () => {
        const blob = new Blob([content], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "document.html";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleLoadBlock = (blockContent) => {
        setContent(blockContent);
        setShowBlocksWindow(false);
    };

    const handleDeleteBlock = (blockId) => {
        if (confirm("Вы уверены, что хотите удалить этот блок?")) {
            setSavedBlocks((prev) =>
                prev.filter((block) => block.id !== blockId)
            );
        }
    };

    const toggleBlocksWindow = () => {
        setShowBlocksWindow(!showBlocksWindow);
    };

    const toggleDocumentBuilder = () => {
        setDocumentBuilderMode(!documentBuilderMode);
        if (!documentBuilderMode) {
            setSelectedBlocks([]);
            setDocumentTitle("");
        }
    };

    const handleBlockSelect = (blockId) => {
        setSelectedBlocks((prev) => {
            if (prev.includes(blockId)) {
                return prev.filter((id) => id !== blockId);
            } else {
                return [...prev, blockId];
            }
        });
    };

    const handleBlockReorder = (newOrder) => {
        setSelectedBlocks(newOrder);
    };

    const buildDocument = () => {
        if (selectedBlocks.length === 0) {
            alert("Выберите хотя бы один блок для документа!");
            return;
        }

        const selectedBlocksData = savedBlocks.filter((block) =>
            selectedBlocks.includes(block.id)
        );

        const documentContent = selectedBlocksData
            .map(
                (block) => `<div class="document-block">${block.content}</div>`
            )
            .join("\n\n");

        setContent(documentContent);
        setDocumentBuilderMode(false);
        setSelectedBlocks([]);
        setDocumentTitle("");
        alert(`Документ собран из ${selectedBlocksData.length} блоков!`);
    };

    const clearDocumentBuilder = () => {
        setSelectedBlocks([]);
        setDocumentTitle("");
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>WYSIWYG Редактор</h1>
                <p>
                    Современный текстовый редактор с богатыми возможностями
                    форматирования
                </p>
            </header>

            <main className="app-main">
                {documentBuilderMode ? (
                    <DocumentBuilder
                        blocks={savedBlocks}
                        selectedBlocks={selectedBlocks}
                        documentTitle={documentTitle}
                        onBlockSelect={handleBlockSelect}
                        onBlockReorder={handleBlockReorder}
                        onTitleChange={setDocumentTitle}
                        onBuildDocument={buildDocument}
                        onClear={clearDocumentBuilder}
                        onCancel={toggleDocumentBuilder}
                    />
                ) : (
                    <Editor
                        content={content}
                        onContentChange={setContent}
                        savedBlocks={savedBlocks}
                        onBlockSelect={handleLoadBlock}
                        onBlockSave={handleSave}
                        onBlockDelete={handleDeleteBlock}
                    />
                )}
            </main>

            <footer className="app-footer">
                <div className="editor-actions">
                    {!documentBuilderMode && (
                        <>
                            <button
                                className="action-btn primary"
                                onClick={handleSave}
                            >
                                Сохранить блок
                            </button>
                            <button
                                className="action-btn secondary"
                                onClick={toggleBlocksWindow}
                            >
                                Сохраненные блоки{" "}
                                <span>({savedBlocks.length})</span>
                            </button>
                            <button
                                className="action-btn secondary"
                                onClick={toggleDocumentBuilder}
                                disabled={savedBlocks.length === 0}
                            >
                                📄 Собрать документ
                            </button>
                            <button
                                className="action-btn secondary"
                                onClick={handleClear}
                            >
                                Очистить
                            </button>
                            <button
                                className="action-btn secondary"
                                onClick={handleExport}
                            >
                                Экспорт HTML
                            </button>
                        </>
                    )}
                </div>
            </footer>

            {showBlocksWindow && (
                <SavedBlocksWindow
                    blocks={savedBlocks}
                    onLoadBlock={handleLoadBlock}
                    onDeleteBlock={handleDeleteBlock}
                    onClose={() => setShowBlocksWindow(false)}
                />
            )}
        </div>
    );
}

export default App;

import React from "react";

const Toolbar = ({ editor, onBlockInsert, onBlockSave }) => {
    if (!editor) {
        return null;
    }

    const addLink = () => {
        const url = window.prompt("Введите URL ссылки:");
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    const addImage = () => {
        const url = window.prompt("Введите URL изображения:");
        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    };

    const handleTextColor = (color) => {
        editor.chain().focus().setColor(color).run();
    };

    const handleHighlight = (color) => {
        editor.chain().focus().setHighlight({ color: color }).run();
    };

    return (
        <div className="toolbar">
            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        editor.isActive("bold") ? "active" : ""
                    }`}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    title="Жирный"
                >
                    <strong>B</strong>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("italic") ? "active" : ""
                    }`}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    title="Курсив"
                >
                    <em>I</em>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("underline") ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleUnderline().run()
                    }
                    title="Подчеркнутый"
                >
                    <u>U</u>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("strike") ? "active" : ""
                    }`}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    title="Зачеркнутый"
                >
                    <s>S</s>
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        editor.isActive("heading", { level: 1 }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 1 }).run()
                    }
                    title="Заголовок 1"
                >
                    H1
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("heading", { level: 2 }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                    }
                    title="Заголовок 2"
                >
                    H2
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("heading", { level: 3 }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 3 }).run()
                    }
                    title="Заголовок 3"
                >
                    H3
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        editor.isActive("bulletList") ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                    title="Маркированный список"
                >
                    • Список
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("orderedList") ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                    title="Нумерованный список"
                >
                    1. Список
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "left" }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("left").run()
                    }
                    title="Выровнять по левому краю"
                >
                    ⬅
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "center" }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("center").run()
                    }
                    title="Выровнять по центру"
                >
                    ↔
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "right" }) ? "active" : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("right").run()
                    }
                    title="Выровнять по правому краю"
                >
                    ➡
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "justify" })
                            ? "active"
                            : ""
                    }`}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("justify").run()
                    }
                    title="Выровнять по ширине"
                >
                    ⬌
                </button>
            </div>

            <div className="toolbar-group">
                <input
                    type="color"
                    className="color-picker"
                    onChange={(e) => handleTextColor(e.target.value)}
                    title="Цвет текста"
                    defaultValue="#000000"
                />
                <input
                    type="color"
                    className="color-picker"
                    onChange={(e) => handleHighlight(e.target.value)}
                    title="Цвет выделения"
                    defaultValue="#ffff00"
                />
            </div>

            <div className="toolbar-group">
                <button
                    className="toolbar-btn"
                    onClick={addLink}
                    title="Добавить ссылку"
                >
                    🔗
                </button>
                <button
                    className="toolbar-btn"
                    onClick={addImage}
                    title="Добавить изображение"
                >
                    🖼️
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        !editor.can().undo() ? "disabled" : ""
                    }`}
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                    title="Отменить"
                >
                    ↶
                </button>
                <button
                    className={`toolbar-btn ${
                        !editor.can().redo() ? "disabled" : ""
                    }`}
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                    title="Повторить"
                >
                    ↷
                </button>
            </div>

            <div className="toolbar-group">
                <button
                    className="toolbar-btn"
                    onClick={onBlockInsert}
                    title="Вставить блок"
                >
                    📄 Блок
                </button>
                <button
                    className="toolbar-btn"
                    onClick={onBlockSave}
                    title="Сохранить как блок"
                >
                    💾 Сохранить
                </button>
            </div>
        </div>
    );
};

export default Toolbar;

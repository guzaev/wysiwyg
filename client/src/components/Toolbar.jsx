import React from "react";
import { createEditorActions } from "./editorActions";

const Toolbar = ({ editor, onBlockInsert, onBlockSave }) => {
    if (!editor) {
        return null;
    }

    const actions = createEditorActions(editor);

    return (
        <div className="toolbar">
            <div className="toolbar-group">
                <button
                    className={`toolbar-btn ${
                        editor.isActive("bold") ? "active" : ""
                    }`}
                    onClick={actions.toggleBold}
                    title="Жирный"
                >
                    <strong>B</strong>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("italic") ? "active" : ""
                    }`}
                    onClick={actions.toggleItalic}
                    title="Курсив"
                >
                    <em>I</em>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("underline") ? "active" : ""
                    }`}
                    onClick={actions.toggleUnderline}
                    title="Подчеркнутый"
                >
                    <u>U</u>
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("strike") ? "active" : ""
                    }`}
                    onClick={actions.toggleStrike}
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
                    onClick={actions.toggleHeading1}
                    title="Заголовок 1"
                >
                    H1
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("heading", { level: 2 }) ? "active" : ""
                    }`}
                    onClick={actions.toggleHeading2}
                    title="Заголовок 2"
                >
                    H2
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("heading", { level: 3 }) ? "active" : ""
                    }`}
                    onClick={actions.toggleHeading3}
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
                    onClick={actions.toggleBulletList}
                    title="Маркированный список"
                >
                    • Список
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive("orderedList") ? "active" : ""
                    }`}
                    onClick={actions.toggleOrderedList}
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
                    onClick={actions.setTextAlignLeft}
                    title="Выровнять по левому краю"
                >
                    ⬅
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "center" }) ? "active" : ""
                    }`}
                    onClick={actions.setTextAlignCenter}
                    title="Выровнять по центру"
                >
                    ↔
                </button>
                <button
                    className={`toolbar-btn ${
                        editor.isActive({ textAlign: "right" }) ? "active" : ""
                    }`}
                    onClick={actions.setTextAlignRight}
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
                    onChange={(e) => actions.setTextColor(e.target.value)}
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
                    onClick={actions.addLink}
                    title="Добавить ссылку"
                >
                    🔗
                </button>
                <button
                    className="toolbar-btn"
                    onClick={actions.insertImage}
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
                    onClick={actions.undo}
                    disabled={!editor.can().undo()}
                    title="Отменить"
                >
                    ↶
                </button>
                <button
                    className={`toolbar-btn ${
                        !editor.can().redo() ? "disabled" : ""
                    }`}
                    onClick={actions.redo}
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

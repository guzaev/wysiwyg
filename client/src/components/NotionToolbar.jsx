import React, { useState, useEffect, useRef } from "react";
import { FloatingMenu, BubbleMenu } from "@tiptap/react/menus";
import { createEditorActions } from "./editorActions";

const NotionToolbar = ({ editor }) => {
    const [showBubbleBlockMenu, setShowBubbleBlockMenu] = useState(false);
    const blockMenuRef = useRef(null);
    const bubbleBlockMenuRef = useRef(null);

    if (!editor) {
        return null;
    }

    const actions = createEditorActions(editor);

    // Закрытие меню при клике вне его
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                blockMenuRef.current &&
                !blockMenuRef.current.contains(event.target)
            ) {
                setShowBubbleBlockMenu(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <FloatingMenu editor={editor} tippyOptions={{ duration: 100 }}>
                <BlockMenu
                    actions={actions}
                    onClose={() => setShowBubbleBlockMenu(false)}
                />
            </FloatingMenu>

            <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }}>
                <div className="bubble-menu">
                    {/* Выпадающее меню блоков */}
                    <div className="menu-dropdown" ref={bubbleBlockMenuRef}>
                        <button
                            className={`menu-trigger ${
                                actions.isActive.heading1() ||
                                actions.isActive.heading2() ||
                                actions.isActive.heading3() ||
                                actions.isActive.bulletList() ||
                                actions.isActive.orderedList()
                                    ? "is-active"
                                    : ""
                            }`}
                            onClick={() =>
                                setShowBubbleBlockMenu(!showBubbleBlockMenu)
                            }
                        >
                            📝 Блоки
                            <span className="dropdown-arrow">▼</span>
                        </button>
                        {showBubbleBlockMenu && (
                            <BlockMenu
                                actions={actions}
                                onClose={() => setShowBubbleBlockMenu(false)}
                            />
                        )}
                    </div>

                    <div className="divider"></div>

                    <button
                        onClick={actions.toggleBold}
                        className={actions.isActive.bold() ? "is-active" : ""}
                    >
                        <strong>B</strong>
                    </button>
                    <button
                        onClick={actions.toggleItalic}
                        className={actions.isActive.italic() ? "is-active" : ""}
                    >
                        <em>I</em>
                    </button>
                    <button
                        onClick={actions.toggleUnderline}
                        className={
                            actions.isActive.underline() ? "is-active" : ""
                        }
                    >
                        <u>U</u>
                    </button>
                    <button
                        onClick={actions.toggleStrike}
                        className={actions.isActive.strike() ? "is-active" : ""}
                    >
                        <s>S</s>
                    </button>
                    <div className="divider"></div>
                    <button
                        onClick={actions.setTextAlignLeft}
                        className={
                            actions.isActive.textAlignLeft() ? "is-active" : ""
                        }
                    >
                        ⬅
                    </button>
                    <button
                        onClick={actions.setTextAlignCenter}
                        className={
                            actions.isActive.textAlignCenter()
                                ? "is-active"
                                : ""
                        }
                    >
                        ↔
                    </button>
                    <button
                        onClick={actions.setTextAlignRight}
                        className={
                            actions.isActive.textAlignRight() ? "is-active" : ""
                        }
                    >
                        ➡
                    </button>
                    <div className="divider"></div>
                    <input
                        type="color"
                        onChange={(e) => actions.setTextColor(e.target.value)}
                        title="Цвет текста"
                        defaultValue="#000000"
                    />
                    <button onClick={actions.addLink}>🔗</button>
                </div>
            </BubbleMenu>
        </>
    );
};

const BlockMenu = ({ actions, onClose }) => {
    return (
        <div className="dropdown-menu">
            {/* Заголовки */}
            <div className="dropdown-section">
                <div className="dropdown-section-title">Заголовки</div>
                <button
                    onClick={() => {
                        actions.toggleHeading1();
                        onClose();
                    }}
                    className={actions.isActive.heading1() ? "is-active" : ""}
                >
                    Заголовок 1
                </button>
                <button
                    onClick={() => {
                        actions.toggleHeading2();
                        onClose();
                    }}
                    className={actions.isActive.heading2() ? "is-active" : ""}
                >
                    Заголовок 2
                </button>
                <button
                    onClick={() => {
                        actions.toggleHeading3();
                        onClose();
                    }}
                    className={actions.isActive.heading3() ? "is-active" : ""}
                >
                    Заголовок 3
                </button>
            </div>

            {/* Разделитель */}
            <div className="dropdown-divider"></div>

            {/* Списки */}
            <div className="dropdown-section">
                <div className="dropdown-section-title">Списки</div>
                <button
                    onClick={() => {
                        actions.toggleOrderedList();
                        onClose();
                    }}
                    className={
                        actions.isActive.orderedList() ? "is-active" : ""
                    }
                >
                    Нумерованный список
                </button>
                <button
                    onClick={() => {
                        actions.toggleBulletList();
                        onClose();
                    }}
                    className={actions.isActive.bulletList() ? "is-active" : ""}
                >
                    Маркированный список
                </button>
            </div>

            {/* Разделитель */}
            <div className="dropdown-divider"></div>

            {/* Медиа */}
            <div className="dropdown-section">
                <div className="dropdown-section-title">Медиа</div>
                <button
                    onClick={() => {
                        actions.insertImage();
                        onClose();
                    }}
                >
                    Изображение
                </button>
            </div>
        </div>
    );
};

export default NotionToolbar;

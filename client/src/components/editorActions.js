// Общие экшены для редактора
export const createEditorActions = (editor) => {
    if (!editor) {
        return {};
    }

    return {
        // Заголовки
        toggleHeading1: () => {
            editor.chain().focus().toggleHeading({ level: 1 }).run();
        },
        
        toggleHeading2: () => {
            editor.chain().focus().toggleHeading({ level: 2 }).run();
        },
        
        toggleHeading3: () => {
            editor.chain().focus().toggleHeading({ level: 3 }).run();
        },

        // Списки
        toggleBulletList: () => {
            editor.chain().focus().toggleBulletList().run();
        },
        
        toggleOrderedList: () => {
            editor.chain().focus().toggleOrderedList().run();
        },

        // Форматирование текста
        toggleBold: () => {
            editor.chain().focus().toggleBold().run();
        },
        
        toggleItalic: () => {
            editor.chain().focus().toggleItalic().run();
        },
        
        toggleUnderline: () => {
            editor.chain().focus().toggleUnderline().run();
        },
        
        toggleStrike: () => {
            editor.chain().focus().toggleStrike().run();
        },

        // Выравнивание
        setTextAlignLeft: () => {
            editor.chain().focus().setTextAlign("left").run();
        },
        
        setTextAlignCenter: () => {
            editor.chain().focus().setTextAlign("center").run();
        },
        
        setTextAlignRight: () => {
            editor.chain().focus().setTextAlign("right").run();
        },

        // Цвет и ссылки
        setTextColor: (color) => {
            editor.chain().focus().setColor(color).run();
        },
        
        addLink: () => {
            const url = window.prompt("Введите URL ссылки:");
            if (url) {
                editor.chain().focus().setLink({ href: url }).run();
            }
        },

        // Дополнительные функции
        undo: () => {
            editor.chain().focus().undo().run();
        },
        
        redo: () => {
            editor.chain().focus().redo().run();
        },
        
        insertImage: () => {
            const url = window.prompt("Введите URL изображения:");
            if (url) {
                editor.chain().focus().setImage({ src: url }).run();
            }
        },

        // Проверка активных состояний
        isActive: {
            heading1: () => editor.isActive("heading", { level: 1 }),
            heading2: () => editor.isActive("heading", { level: 2 }),
            heading3: () => editor.isActive("heading", { level: 3 }),
            bulletList: () => editor.isActive("bulletList"),
            orderedList: () => editor.isActive("orderedList"),
            bold: () => editor.isActive("bold"),
            italic: () => editor.isActive("italic"),
            underline: () => editor.isActive("underline"),
            strike: () => editor.isActive("strike"),
            textAlignLeft: () => editor.isActive({ textAlign: "left" }),
            textAlignCenter: () => editor.isActive({ textAlign: "center" }),
            textAlignRight: () => editor.isActive({ textAlign: "right" }),
        }
    };
};

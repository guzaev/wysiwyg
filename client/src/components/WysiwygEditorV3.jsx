import React, { useState, useEffect } from "react";
import "./WysiwygEditorV3.css";
import Editor from "./Editor";

const WysiwygEditorV3 = () => {
    const [contentBlocks, setContentBlocks] = useState([
        {
            id: Date.now(),
            title: "Block 1",
            type: "paragraph",
            content: {
                json: {
                    type: "doc",
                    content: [
                        {
                            type: "paragraph",
                            attrs: {
                                id: `node-${Date.now()}-${Math.random()
                                    .toString(36)
                                    .substr(2, 9)}`,
                            },
                            content: [
                                {
                                    type: "text",
                                    attrs: {
                                        id: `node-${Date.now()}-${Math.random()
                                            .toString(36)
                                            .substr(2, 9)}`,
                                    },
                                    text: "Content 1",
                                },
                            ],
                        },
                    ],
                },
                html: "<p>Content 1</p>",
                text: "Content 1",
                wordCount: 2,
                charCount: 9,
            },
            metadata: {
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                version: 1,
                tags: [],
                author: "user",
            },
            settings: {
                isVisible: true,
                isLocked: false,
                order: 0,
            },
        },
    ]);

    // Сохранение в localStorage
    useEffect(() => {
        localStorage.setItem(
            "wysiwyg-v3-blocks",
            JSON.stringify(contentBlocks)
        );
    }, [contentBlocks]);

    // Загрузка из localStorage при инициализации
    useEffect(() => {
        const savedBlocks = localStorage.getItem("wysiwyg-v3-blocks");
        if (savedBlocks) {
            try {
                const parsedBlocks = JSON.parse(savedBlocks);
                setContentBlocks(parsedBlocks);
            } catch (error) {
                console.error("Ошибка загрузки блоков:", error);
            }
        }
    }, []);

    const updateBlockContent = (id, jsonContent) => {
        setContentBlocks((prevBlocks) =>
            prevBlocks.map((block) => {
                if (block.id === id) {
                    // Создаем временный редактор для конвертации JSON в HTML и текст
                    const tempDiv = document.createElement("div");

                    // Конвертируем JSON в HTML
                    const htmlContent = convertJsonToHtml(jsonContent);
                    tempDiv.innerHTML = htmlContent;

                    // Извлекаем текстовое содержимое
                    const textContent =
                        tempDiv.textContent || tempDiv.innerText || "";
                    const wordCount = textContent
                        .trim()
                        .split(/\s+/)
                        .filter((word) => word.length > 0).length;
                    const charCount = textContent.length;

                    return {
                        ...block,
                        content: {
                            json: jsonContent,
                            html: htmlContent,
                            text: textContent,
                            wordCount,
                            charCount,
                        },
                        metadata: {
                            ...block.metadata,
                            updatedAt: new Date().toISOString(),
                            version: block.metadata.version + 1,
                        },
                    };
                }
                return block;
            })
        );
    };

    // Функция для конвертации JSON в HTML
    const convertJsonToHtml = (jsonContent) => {
        if (!jsonContent || !jsonContent.content) {
            return "<p></p>";
        }

        // Генерируем уникальный ID для блока
        const generateUniqueId = () => {
            return `block-${Date.now()}-${Math.random()
                .toString(36)
                .substr(2, 9)}`;
        };

        const convertNode = (node, parentId = null) => {
            // Используем ID из атрибутов JSON или генерируем новый
            const nodeId = node.attrs?.id || generateUniqueId();

            if (node.type === "text") {
                return node.text || "";
            }

            if (node.type === "paragraph") {
                const content = node.content
                    ? node.content
                          .map((childNode) => convertNode(childNode, nodeId))
                          .join("")
                    : "";
                return `<p data-id="${nodeId}" data-type="paragraph">${content}</p>`;
            }

            if (node.type === "heading") {
                const level = node.attrs?.level || 1;
                const content = node.content
                    ? node.content
                          .map((childNode) => convertNode(childNode, nodeId))
                          .join("")
                    : "";
                return `<h${level} data-id="${nodeId}" data-type="heading" data-level="${level}">${content}</h${level}>`;
            }

            if (node.type === "bulletList") {
                const content = node.content
                    ? node.content
                          .map((childNode) => convertNode(childNode, nodeId))
                          .join("")
                    : "";
                return `<ul data-id="${nodeId}" data-type="bulletList">${content}</ul>`;
            }

            if (node.type === "orderedList") {
                const content = node.content
                    ? node.content
                          .map((childNode) => convertNode(childNode, nodeId))
                          .join("")
                    : "";
                return `<ol data-id="${nodeId}" data-type="orderedList">${content}</ol>`;
            }

            if (node.type === "image") {
                const src = node.attrs?.src || "";
                const alt = node.attrs?.alt || "";
                return `<img src="${src}" alt="${alt}" data-id="${nodeId}" data-type="image" />`;
            }

            // Для неизвестных типов просто возвращаем содержимое
            if (node.content) {
                return node.content
                    .map((childNode) => convertNode(childNode, nodeId))
                    .join("");
            }

            return "";
        };

        return jsonContent.content.map((node) => convertNode(node)).join("");
    };

    const updateBlockTitle = (id, newTitle) => {
        setContentBlocks((prevBlocks) =>
            prevBlocks.map((block) =>
                block.id === id
                    ? {
                          ...block,
                          title: newTitle,
                          metadata: {
                              ...block.metadata,
                              updatedAt: new Date().toISOString(),
                              version: block.metadata.version + 1,
                          },
                      }
                    : block
            )
        );
    };

    const addNewBlock = (index) => {
        // Генерируем уникальные ID для JSON структуры
        const generateNodeId = () => {
            return `node-${Date.now()}-${Math.random()
                .toString(36)
                .substr(2, 9)}`;
        };

        const paragraphId = generateNodeId();
        const textId = generateNodeId();

        const newBlock = {
            id: Date.now(),
            title: `Block ${contentBlocks.length + 1}`,
            type: "paragraph",
            content: {
                json: {
                    type: "doc",
                    content: [
                        {
                            type: "paragraph",
                            attrs: { id: paragraphId },
                            content: [
                                {
                                    type: "text",
                                    attrs: { id: textId },
                                    text: "Content...",
                                },
                            ],
                        },
                    ],
                },
                html: "<p>Content...</p>",
                text: "Content...",
                wordCount: 1,
                charCount: 8,
            },
            metadata: {
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                version: 1,
                tags: [],
                author: "user",
            },
            settings: {
                isVisible: true,
                isLocked: false,
                order: index + 1,
            },
        };

        setContentBlocks((prevBlocks) => {
            const newBlocks = [...prevBlocks];
            newBlocks.splice(index + 1, 0, newBlock);

            // Обновляем порядок блоков
            return newBlocks.map((block, i) => ({
                ...block,
                settings: {
                    ...block.settings,
                    order: i,
                },
            }));
        });
    };

    const deleteBlock = (id) => {
        setContentBlocks((prevBlocks) =>
            prevBlocks.filter((block) => block.id !== id)
        );
    };

    const exportHtml = () => {
        // Создаем HTML с отслеживанием времени просмотра
        const htmlWithTracking = `
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document with Time Tracking</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        
        /* Стили для элементов с data-id */
        [data-id] {
            position: relative;
            transition: background-color 0.3s ease;
        }
        
        [data-id].in-view {
            background-color: rgba(0, 123, 255, 0.05);
        }
        
        [data-id].viewed {
            background-color: rgba(40, 167, 69, 0.05);
        }
        
        /* Индикатор времени просмотра */
        .time-indicator {
            position: absolute;
            top: -25px;
            right: 0;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-family: monospace;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            z-index: 1000;
        }
        
        [data-id]:hover .time-indicator {
            opacity: 1;
        }
        
        /* Статистика */
        .stats-panel {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            font-size: 12px;
            min-width: 200px;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); }
            50% { box-shadow: 0 2px 15px rgba(0, 123, 255, 0.3); }
            100% { box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); }
        }
        
        .stats-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        
        .stats-item:last-child {
            margin-bottom: 0;
            font-weight: bold;
            border-top: 1px solid #eee;
            padding-top: 5px;
        }
    </style>
</head>
<body>
    ${contentBlocks
        .filter((block) => block.settings.isVisible)
        .map((block) => block.content.html)
        .join("")}
    
    <!-- Панель статистики -->
    <div class="stats-panel">
        <div class="stats-item">
            <span>Всего элементов:</span>
            <span id="total-elements">0</span>
        </div>
        <div class="stats-item">
            <span>Просмотрено:</span>
            <span id="viewed-elements">0</span>
        </div>
        <div class="stats-item">
            <span>В просмотре:</span>
            <span id="in-view-elements">0</span>
        </div>
        <div class="stats-item">
            <span>Общее время:</span>
            <span id="total-time">0с</span>
        </div>
        <div class="stats-item">
            <span>Последнее обновление:</span>
            <span id="last-update">--:--:--</span>
        </div>
    </div>

    <script>
        // Система отслеживания времени просмотра
        class TimeInViewTracker {
            constructor() {
                this.elements = new Map();
                this.observers = new Map();
                this.stats = {
                    totalElements: 0,
                    viewedElements: 0,
                    inViewElements: 0,
                    totalTime: 0
                };
                
                this.init();
            }
            
            init() {
                // Находим все элементы с data-id
                const elements = document.querySelectorAll('[data-id]');
                this.stats.totalElements = elements.length;
                
                elements.forEach(element => {
                    const id = element.getAttribute('data-id');
                    const type = element.getAttribute('data-type');
                    
                    // Инициализируем данные элемента
                    this.elements.set(id, {
                        element: element,
                        type: type,
                        startTime: null,
                        totalTime: 0,
                        isInView: false,
                        isViewed: false
                    });
                    
                    // Добавляем индикатор времени
                    this.addTimeIndicator(element, id);
                    
                    // Создаем Intersection Observer для элемента
                    this.createObserver(id);
                });
                
                this.updateStats();
            }
            
            addTimeIndicator(element, id) {
                const indicator = document.createElement('div');
                indicator.className = 'time-indicator';
                indicator.textContent = '0с';
                indicator.setAttribute('data-element-id', id);
                element.appendChild(indicator);
            }
            
            createObserver(id) {
                const elementData = this.elements.get(id);
                if (!elementData) return;
                
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.startTracking(id);
                        } else {
                            this.stopTracking(id);
                        }
                    });
                }, {
                    threshold: 0.5 // Элемент считается в просмотре при 50% видимости
                });
                
                observer.observe(elementData.element);
                this.observers.set(id, observer);
            }
            
            startTracking(id) {
                const elementData = this.elements.get(id);
                if (!elementData || elementData.isInView) return;
                
                elementData.isInView = true;
                elementData.startTime = Date.now();
                elementData.element.classList.add('in-view');
                
                this.updateStats();
            }
            
            stopTracking(id) {
                const elementData = this.elements.get(id);
                if (!elementData || !elementData.isInView) return;
                
                const viewTime = Date.now() - elementData.startTime;
                elementData.totalTime += viewTime;
                elementData.isInView = false;
                elementData.isViewed = true;
                
                elementData.element.classList.remove('in-view');
                elementData.element.classList.add('viewed');
                
                // Обновляем индикатор времени
                this.updateTimeIndicator(id);
                
                this.updateStats();
            }
            
            updateTimeIndicator(id) {
                const elementData = this.elements.get(id);
                if (!elementData) return;
                
                const indicator = elementData.element.querySelector('.time-indicator');
                if (indicator) {
                    const seconds = Math.round(elementData.totalTime / 1000);
                    indicator.textContent = seconds + 'с';
                }
            }
            
            updateStats() {
                let viewedCount = 0;
                let inViewCount = 0;
                let totalTime = 0;
                
                this.elements.forEach(elementData => {
                    if (elementData.isViewed) viewedCount++;
                    if (elementData.isInView) {
                        inViewCount++;
                        // Добавляем текущее время просмотра для элементов в области видимости
                        if (elementData.startTime) {
                            totalTime += elementData.totalTime + (Date.now() - elementData.startTime);
                        } else {
                            totalTime += elementData.totalTime;
                        }
                    } else {
                        totalTime += elementData.totalTime;
                    }
                });
                
                this.stats.viewedElements = viewedCount;
                this.stats.inViewElements = inViewCount;
                this.stats.totalTime = totalTime;
                
                // Обновляем UI
                document.getElementById('total-elements').textContent = this.stats.totalElements;
                document.getElementById('viewed-elements').textContent = viewedCount;
                document.getElementById('in-view-elements').textContent = inViewCount;
                document.getElementById('total-time').textContent = Math.round(totalTime / 1000) + 'с';
                
                // Обновляем время последнего обновления
                const now = new Date();
                const timeString = now.toLocaleTimeString('ru-RU');
                document.getElementById('last-update').textContent = timeString;
            }
            
            // Метод для обновления индикаторов времени в реальном времени
            updateTimeIndicators() {
                this.elements.forEach((elementData, id) => {
                    if (elementData.isInView && elementData.startTime) {
                        const currentTime = elementData.totalTime + (Date.now() - elementData.startTime);
                        const indicator = elementData.element.querySelector('.time-indicator');
                        if (indicator) {
                            const seconds = Math.round(currentTime / 1000);
                            indicator.textContent = seconds + 'с';
                        }
                    }
                });
            }
            
            // Метод для получения статистики
            getStats() {
                const elementStats = {};
                this.elements.forEach((elementData, id) => {
                    elementStats[id] = {
                        type: elementData.type,
                        totalTime: elementData.totalTime,
                        isViewed: elementData.isViewed,
                        timeInSeconds: Math.round(elementData.totalTime / 1000)
                    };
                });
                
                return {
                    summary: this.stats,
                    elements: elementStats
                };
            }
            
            // Метод для экспорта данных
            exportData() {
                const stats = this.getStats();
                const dataStr = JSON.stringify(stats, null, 2);
                const blob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'time-tracking-data.json';
                a.click();
                URL.revokeObjectURL(url);
            }
        }
        
        // Инициализируем трекер при загрузке страницы
        let tracker;
        let updateInterval;
        
        document.addEventListener('DOMContentLoaded', () => {
            tracker = new TimeInViewTracker();
            
            // Запускаем обновление каждую секунду
            updateInterval = setInterval(() => {
                tracker.updateStats();
                tracker.updateTimeIndicators();
            }, 1000);
            
            // Добавляем кнопку экспорта данных
            const exportBtn = document.createElement('button');
            exportBtn.textContent = 'Экспорт данных';
            exportBtn.style.cssText = \`
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: #007bff;
                color: white;
                border: none;
                padding: 10px 15px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 12px;
            \`;
            exportBtn.onclick = () => tracker.exportData();
            document.body.appendChild(exportBtn);
            
            // Добавляем кнопку остановки/запуска обновлений
            const toggleBtn = document.createElement('button');
            toggleBtn.textContent = 'Остановить обновления';
            toggleBtn.style.cssText = \`
                position: fixed;
                bottom: 20px;
                right: 150px;
                background: #dc3545;
                color: white;
                border: none;
                padding: 10px 15px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 12px;
            \`;
            
            let isUpdating = true;
            toggleBtn.onclick = () => {
                if (isUpdating) {
                    clearInterval(updateInterval);
                    toggleBtn.textContent = 'Запустить обновления';
                    toggleBtn.style.background = '#28a745';
                    isUpdating = false;
                } else {
                    updateInterval = setInterval(() => {
                        tracker.updateStats();
                        tracker.updateTimeIndicators();
                    }, 1000);
                    toggleBtn.textContent = 'Остановить обновления';
                    toggleBtn.style.background = '#dc3545';
                    isUpdating = true;
                }
            };
            document.body.appendChild(toggleBtn);
        });
        
        // Экспортируем трекер в глобальную область для отладки
        window.timeTracker = tracker;
    </script>
</body>
</html>`;

        const blob = new Blob([htmlWithTracking], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "document-with-tracking.html";
        a.click();
        URL.revokeObjectURL(url);
    };

    const exportJson = () => {
        const jsonData = {
            version: "1.0",
            exportedAt: new Date().toISOString(),
            blocks: contentBlocks,
            statistics: {
                totalBlocks: contentBlocks.length,
                totalWords: contentBlocks.reduce(
                    (sum, block) => sum + block.content.wordCount,
                    0
                ),
                totalChars: contentBlocks.reduce(
                    (sum, block) => sum + block.content.charCount,
                    0
                ),
            },
        };

        const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
            type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "document.json";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="wysiwyg-editor-v3">
            <h1>Wysiwyg Editor V3</h1>
            <div className="wysiwyg-editor-actions-v3">
                <button onClick={() => console.log(contentBlocks)}>Лог</button>
                <button onClick={() => exportHtml()}>
                    Экспорт HTML с отслеживанием
                </button>
                <button onClick={() => exportJson()}>Экспорт JSON</button>
            </div>
            <div className="blocks-container-v3">
                {contentBlocks.map((block, index) => (
                    <div key={block.id} className="content-block-v3">
                        <div className="block-info-v3">
                            <input
                                type="text"
                                value={block.title}
                                onChange={(e) =>
                                    updateBlockTitle(block.id, e.target.value)
                                }
                                className="block-title-input-v3"
                            />
                            <div className="block-meta-v3">
                                <span className="block-id-v3">
                                    ID: {block.id}
                                </span>
                                <span className="block-stats-v3">
                                    {block.content.wordCount} слов,{" "}
                                    {block.content.charCount} символов
                                </span>
                                <span className="block-version-v3">
                                    v{block.metadata.version}
                                </span>
                            </div>
                        </div>
                        <div className="block-content-container-v3">
                            <div className="block-content-v3">
                                <Editor
                                    content={block.content.json}
                                    onContentChange={(jsonContent) =>
                                        updateBlockContent(
                                            block.id,
                                            jsonContent
                                        )
                                    }
                                />
                            </div>
                            <div className="add-block-btn-v3">
                                <button onClick={() => addNewBlock(index)}>
                                    +
                                </button>
                                <button
                                    onClick={() => deleteBlock(block.id)}
                                    className="delete-block-btn"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WysiwygEditorV3;

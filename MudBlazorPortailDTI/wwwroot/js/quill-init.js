(function () {
    window.QuillFunctions = {
        createQuill: function (
            quillElement, toolBar, readOnly,
            placeholder, theme, formats, debugLevel) {
            if (window.QuillBlotFormatter && QuillBlotFormatter.default) {
                Quill.register('modules/blotFormatter', QuillBlotFormatter.default);
            }

            var options = {
                debug: debugLevel || 'info',
                modules: {
                    toolbar: toolBar,
                    syntax: text => hljs.highlightAuto(text).value
                },
                placeholder: placeholder || '',
                readOnly: readOnly || false,
                theme: theme || 'snow'
            };

            const quillInstance = new Quill(quillElement, options);

            quillElement.quilleditor = quillInstance;

            return true;
        },

        getQuillContent: function (quillElement) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return null;
            }

            try {
                return JSON.stringify(editor.getContents());
            } catch (error) {
                console.error('Error getting Quill content:', error);
                return null;
            }
        },

        getQuillText: function (quillElement) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return '';
            }

            try {
                return editor.getText();
            } catch (error) {
                console.error('Error getting Quill text:', error);
                return '';
            }
        },

        getQuillHTML: function (quillElement) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return '';
            }

            try {
                let html = editor.root?.innerHTML ||
                    editor.container?.innerHTML ||
                    quillElement.querySelector('.ql-editor')?.innerHTML || '';

                return window.QuillFunctions.convertCodeDivsToPreCode(html);
            } catch (error) {
                console.error('Error getting Quill HTML:', error);
                return '';
            }
        },

        loadQuillContent: function (quillElement, quillContent) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return;
            }

            try {
                const content = JSON.parse(quillContent);
                return editor.setContents(content, 'api');
            } catch (error) {
                console.error('Error loading Quill content:', error);
            }
        },

        loadQuillHTMLContent: function (quillElement, quillHTMLContent) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return;
            }

            try {
                const formattedHTML = window.QuillFunctions.convertPreCodeToCodeDiv(quillHTMLContent);

                if (editor.root) {
                    editor.root.innerHTML = formattedHTML;
                } else if (editor.container) {
                    editor.container.innerHTML = formattedHTML;
                } else {
                    const editorEl = quillElement.querySelector('.ql-editor');
                    if (editorEl) {
                        editorEl.innerHTML = formattedHTML;
                    }
                }
            } catch (error) {
                console.error('Error loading Quill HTML content:', error);
            }
        },

        enableQuillEditor: function (quillElement, mode) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return;
            }

            editor.enable(mode);
        },

        insertQuillImage: function (quillElement, imageURL) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return;
            }

            const Delta = Quill.import('delta');
            let editorIndex = 0;
            const selection = editor.getSelection();
            if (selection) {
                editorIndex = selection.index;
            }

            return editor.updateContents(
                new Delta()
                    .retain(editorIndex)
                    .insert({ image: imageURL }, { alt: imageURL })
            );
        },

        insertQuillText: function (quillElement, text) {
            const editor = quillElement.quilleditor ||
                (quillElement.__quill) ||
                Quill.find(quillElement);

            if (!editor) {
                console.error('No Quill editor found');
                return;
            }

            let editorIndex = 0;
            let selectionLength = 0;
            const selection = editor.getSelection();
            if (selection) {
                editorIndex = selection.index;
                selectionLength = selection.length;
            }

            return editor.deleteText(editorIndex, selectionLength)
                .concat(editor.insertText(editorIndex, text));
        },

        convertCodeDivsToPreCode: function (html) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            const codeContainers = doc.querySelectorAll('div.ql-code-block-container');

            codeContainers.forEach(container => {
                const language = container.querySelector('.ql-code-block')?.getAttribute('data-language') || 'plaintext';

                const pre = document.createElement('pre');
                const code = document.createElement('code');
                code.className = 'language-' + language;

                pre.style.whiteSpace = 'pre';

                container.querySelectorAll('.ql-code-block').forEach(block => {
                    const line = block.textContent;

                    const textNode = document.createTextNode(line + '\n');
                    code.appendChild(textNode);
                });

                pre.appendChild(code);

                container.replaceWith(pre);
            });

            return doc.body.innerHTML;
        },

        convertPreCodeToCodeDiv: function (html) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            const preCodeBlocks = doc.querySelectorAll('pre code');

            preCodeBlocks.forEach(preCode => {
                const div = document.createElement('div');
                div.className = 'ql-code-block-container';

                const select = document.createElement('select');
                select.className = 'ql-ui';
                const language = preCode.className.replace('language-', '');
                select.innerHTML = `<option value="${language}" selected>${language}</option>`;
                div.appendChild(select);

                const lines = preCode.textContent.split('\n');
                lines.forEach(line => {
                    const block = document.createElement('div');
                    block.className = 'ql-code-block';
                    block.textContent = line.trim();  
                    div.appendChild(block);
                });

                preCode.replaceWith(div);
            });

            return doc.body.innerHTML;
        },
    };
})();

(function () {
    window.QuillFunctions = {
        createQuill: function (
            quillElement, toolBar, readOnly,
            placeholder, theme, formats, debugLevel) {

            Quill.register('modules/blotFormatter', QuillBlotFormatter.default);

            var BlockEmbed = Quill.import('blots/block/embed');
            class CustomCode extends BlockEmbed {
                static create(value) {
                    if (!value || !value.lang || !value.content) {
                        throw new Error("Invalid code block content or language.");
                    }

                    let { lang, content } = value;
                    let node = super.create(value);

                    node.setAttribute('class', `line-numbers code-custom`);

                    const code = document.createElement('code');
                    code.setAttribute('class', `language-${lang}`);
                    code.textContent = content;

                    node.appendChild(code);
                    node.setAttribute('data-start', '1');

                    return node;
                }

                static value(node) {
                    if (node.tagName === 'PRE' && !node.classList.contains('code-custom')) {
                        return null; 
                    }

                    const code = node.firstChild;
                    return {
                        lang: code.getAttribute('class').replace('language-', ''),
                        content: code.innerText
                    };
                }
            }
            CustomCode.blotName = 'code-custom';
            CustomCode.tagName = 'pre';

            Quill.register('blots/code-custom', CustomCode);

                var options = {
                    debug: debugLevel,
                    modules: {
                        toolbar: toolBar,
                        blotFormatter: {},
                    },
                    placeholder: placeholder,
                    readOnly: readOnly,
                    theme: theme
                };

                if (formats) {
                    options.formats = formats;
                }

             new Quill(quillElement, options);
        },
        getQuillContent: function (quillElement) {
            return JSON.stringify(quillElement.__quill.getContents());
        },
        getQuillText: function (quillElement) {
            return quillElement.__quill.getText();
        },
        getQuillHTML: function (quillElement) {
            return quillElement.__quill.root.innerHTML;
        },
        loadQuillContent: function (quillElement, quillContent) {
            content = JSON.parse(quillContent);
            return quillElement.__quill.setContents(content, 'api');
        },
        loadQuillHTMLContent: function (quillElement, quillHTMLContent) {
            return quillElement.__quill.root.innerHTML = quillHTMLContent;
        },
        enableQuillEditor: function (quillElement, mode) {
            quillElement.__quill.enable(mode);
        },
        insertQuillImage: function (quillElement, imageURL) {
            var Delta = Quill.import('delta');
            editorIndex = 0;

            if (quillElement.__quill.getSelection() !== null) {
                editorIndex = quillElement.__quill.getSelection().index;
            }

            return quillElement.__quill.updateContents(
                new Delta()
                    .retain(editorIndex)
                    .insert({ image: imageURL },
                        { alt: imageURL }));
        },
        insertQuillText: function (quillElement, text) {
            editorIndex = 0;
            selectionLength = 0;

            if (quillElement.__quill.getSelection() !== null) {
                selection = quillElement.__quill.getSelection();
                editorIndex = selection.index;
                selectionLength = selection.length;
            }

            return quillElement.__quill.deleteText(editorIndex, selectionLength)
                .concat(quillElement.__quill.insertText(editorIndex, text));
        },
        insertCodeBlock: function (selector, language) {
            var quillElement = document.querySelector(selector);
            if (quillElement) {
                const quill = quillElement.__quill;
                const range = quill.getSelection();
                let codeBlockContent = '';

                if (range && range.length > 0) {
                    codeBlockContent = quill.getText(range.index, range.length);
                }

                if (!codeBlockContent || codeBlockContent.trim() === "") {
                    return;
                }

                const codeBlock = {
                    lang: language,
                    content: codeBlockContent
                };

                if (range && range.length > 0) {
                    quill.deleteText(range.index, range.length);
                }

                if (range) {
                    quill.insertEmbed(range.index, 'code-custom', codeBlock);
                } else {
                    quill.insertEmbed(quill.getLength(), 'code-custom', codeBlock);
                }
            }
            Prism.highlightAll();
        }
    };
})();
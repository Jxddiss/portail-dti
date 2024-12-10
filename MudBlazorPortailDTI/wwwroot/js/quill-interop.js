window.insertHTMLIntoQuill = function (quillElement) {
    var quill = quillElement.__quill;  // Get the Quill instance from the element

    if (!quill) {
        console.error("Quill editor is not initialized.");
        return;
    }

    const range = quill.getSelection();
    if (range) {
        // Insert HTML at the selection
        quill.clipboard.dangerouslyPasteHTML(range.index, "<pre><code class='language-csharp'>Your C# code here...</code></pre>");
    } else {
        console.error("No selection range found.");
    }
};

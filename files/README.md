# PDF Files Folder

Place your course PDFs here using this exact lowercase path structure:

```text
files/<dept>/sem<n>/<subject>/<name>.pdf
```

## Examples

- `files/cse/sem5/pccst501/module1.pdf` (Module 1 notes)
- `files/cse/sem5/pccst501/module2.pdf` (Module 2 notes)
- `files/cse/sem5/pccst501/pyq-2025.pdf` (Previous Year Question Paper)
- `files/cse/sem5/pccst501/model-2025.pdf` (Model Question Paper)
- `files/cse/sem5/pccst501/series1.pdf` (Series Exam 1 Paper)

When a PDF file is listed in `js/data.js` and placed at its matching path here, Notes Hub automatically embeds its preview, Download, Open in New Tab, and Full Screen controls.

If a file path is empty or not added yet, the UI cleanly shows a "Coming soon" state instead of a broken preview.

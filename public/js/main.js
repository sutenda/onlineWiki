/**
 * Insert Markdown formatting around the current selection in the textarea.
 */
function insertMarkdown(before, after) {
  const textarea = document.getElementById('content');
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const selected = text.substring(start, end);

  const replacement = before + selected + after;
  textarea.value = text.substring(0, start) + replacement + text.substring(end);

  // Place cursor after the inserted text
  const cursorPos = start + before.length + selected.length;
  textarea.selectionStart = cursorPos;
  textarea.selectionEnd = cursorPos;
  textarea.focus();
}

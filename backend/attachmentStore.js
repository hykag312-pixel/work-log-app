const fs = require('fs');
const path = require('path');

const storagePath = path.join(__dirname, 'attachments.json');
let attachments = [];

function loadAttachments() {
  if (!fs.existsSync(storagePath)) {
    fs.writeFileSync(storagePath, '[]', 'utf8');
  }

  const raw = fs.readFileSync(storagePath, 'utf8');
  attachments = JSON.parse(raw || '[]');
}

function saveAttachments() {
  fs.writeFileSync(storagePath, JSON.stringify(attachments, null, 2), 'utf8');
}

loadAttachments();

module.exports = {
  getAttachments() {
    return attachments;
  },
  addAttachment(item) {
    attachments.push(item);
    saveAttachments();
    return item;
  },
  reloadAttachments() {
    loadAttachments();
  },
};

export const allowedTypes: { [key: string]: boolean } = {
  // Images
  'image/jpeg': true,
  'image/png': true,
  'image/gif': true,
  'image/bmp': true,
  'image/webp': true,
  'image/tiff': true,
  'image/svg+xml': true,

  // Documents
  'application/pdf': true,
  'application/msword': true, // .doc
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    true, // .docx
  'application/vnd.ms-excel': true, // .xls
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': true, // .xlsx
  'application/vnd.ms-powerpoint': true, // .ppt
  'application/vnd.openxmlformats-officedocument.presentationml.presentation':
    true, // .pptx
  'text/plain': true, // .txt
  'application/rtf': true, // .rtf

  // Archives
  'application/zip': true,
  'application/x-zip-compressed': true,
  'application/x-rar-compressed': true, // .rar
  'application/x-7z-compressed': true, // .7z
  'application/gzip': true, // .gz, .tgz
  'application/x-tar': true, // .tar

  // Audio
  'audio/mpeg': true, // .mp3
  'audio/wav': true, // .wav
  'audio/ogg': true, // .ogg
  'audio/x-ms-wma': true, // .wma

  // Video
  'video/mp4': true, // .mp4
  'video/x-msvideo': true, // .avi
  'video/x-ms-wmv': true, // .wmv
  'video/quicktime': true, // .mov
  'video/mpeg': true, // .mpeg

  // Other
  'application/json': true, // .json
  'application/xml': true, // .xml
  'application/x-yaml': true, // .yaml, .yml
  'text/csv': true, // .csv
  'application/vnd.oasis.opendocument.text': true, // .odt
  'application/vnd.oasis.opendocument.spreadsheet': true, // .ods
};

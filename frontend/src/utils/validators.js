/**
 * Supported dataset file extensions.
 */
const SUPPORTED_EXTENSIONS = [
  ".csv",
  ".xlsx",
  ".xls",
];

/**
 * Maximum upload size (50 MB).
 */
const MAX_FILE_SIZE = 50 * 1024 * 1024;

/**
 * Returns the file extension.
 */
export function getFileExtension(fileName = "") {
  const index = fileName.lastIndexOf(".");

  if (index === -1) return "";

  return fileName.substring(index).toLowerCase();
}

/**
 * Checks if the file extension is supported.
 */
export function isSupportedFileType(file) {
  if (!file) return false;

  const extension = getFileExtension(file.name);

  return SUPPORTED_EXTENSIONS.includes(extension);
}

/**
 * Checks if the file size is within limits.
 */
export function isValidFileSize(file) {
  if (!file) return false;

  return file.size <= MAX_FILE_SIZE;
}

/**
 * Checks if the file is empty.
 */
export function isEmptyFile(file) {
  if (!file) return true;

  return file.size === 0;
}

/**
 * Main validation function.
 */
export function validateDataset(file) {
  if (!file) {
    return {
      valid: false,
      message: "Please select a dataset to upload.",
    };
  }

  if (isEmptyFile(file)) {
    return {
      valid: false,
      message: "The selected file is empty.",
    };
  }

  if (!isSupportedFileType(file)) {
    return {
      valid: false,
      message:
        "Unsupported file type. Please upload a CSV or Excel file.",
    };
  }

  if (!isValidFileSize(file)) {
    return {
      valid: false,
      message:
        "File size exceeds the 50 MB upload limit.",
    };
  }

  return {
    valid: true,
    message: "",
  };
}

/**
 * Human-readable file size.
 */
export function formatFileSize(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
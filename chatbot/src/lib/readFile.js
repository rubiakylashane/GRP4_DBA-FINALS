// The server reads and indexes the files now, so the browser only checks the type.
export const ACCEPT = ".pdf,.docx,.txt,.md,.csv,.xlsx";
export const isSupported = (name) => /\.(pdf|docx|txt|md|csv|xlsx)$/i.test(name);
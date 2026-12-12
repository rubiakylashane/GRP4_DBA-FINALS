// The server reads and indexes the files now, so the browser only checks the type.
export const ACCEPT = ".pdf,.docx,.txt,.md,.csv,.xlsx,.sql";
export const isSupported = (name) => /\.(pdf|docx|txt|md|csv|xlsx|sql)$/i.test(name);

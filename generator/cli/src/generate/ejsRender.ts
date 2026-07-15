import ejs from "ejs";

export async function renderEjsFile(templatePath: string, data: Record<string, unknown>): Promise<string> {
  return ejs.renderFile(templatePath, data, { async: true });
}

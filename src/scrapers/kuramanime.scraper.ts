import kuramanimeConfig from "@configs/kuramanime.config.js";
import getHTML from "@helpers/getHTML.js";
import { parse, type HTMLElement } from "node-html-parser";

const kuramanimeScraper = {
  async scrapeDOM(pathname: string, ref?: string, sanitize: boolean = false): Promise<HTMLElement> {
    const activeBaseUrl = kuramanimeConfig.baseUrl;
    const html = await getHTML(activeBaseUrl, pathname, ref, sanitize);
    const document = parse(html, {
      parseNoneClosedTags: true,
    });

    return document;
  },

  async scrapeSecret(ref?: string): Promise<string> {
    const activeBaseUrl = kuramanimeConfig.baseUrl;
    const text = await getHTML(activeBaseUrl, "/assets/Ks6sqSgloPTlHMl.txt", ref);

    return text;
  },
};

export default kuramanimeScraper;

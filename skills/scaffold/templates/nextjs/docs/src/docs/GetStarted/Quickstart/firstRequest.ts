import type { SdkLanguage } from "@/docs/md/sdkLanguages";

/** The first request a reader makes, in each language: the quickstart's last step, and the overview's sample. */
export const firstRequest: Readonly<Record<SdkLanguage, string>> = {
  python: `import requests

response = requests.get("https://api.example.com/v1/hello")
print(response.json())`,
  typescript: `const response = await fetch("https://api.example.com/v1/hello");
console.log(await response.json());`,
};

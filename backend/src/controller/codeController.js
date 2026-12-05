import { ENV } from "../lib/env.js";

// Languages the editor offers, mapped to Piston runtimes. "*" picks whichever
// version is installed on the Piston server.
const LANGUAGES = {
  javascript: { language: "javascript", version: "*", file: "main.js" },
  python: { language: "python", version: "*", file: "main.py" },
  java: { language: "java", version: "*", file: "Main.java" },
};

const MAX_CODE_LENGTH = 50_000; // characters
const PISTON_TIMEOUT_MS = 15_000;

export async function executeCode(req, res) {
  const { language, code } = req.body ?? {};
  const config = LANGUAGES[language];

  if (!config) {
    return res.status(400).json({ success: false, error: `Unsupported language: ${language}` });
  }
  if (typeof code !== "string" || code.length === 0) {
    return res.status(400).json({ success: false, error: "No code to run" });
  }
  if (code.length > MAX_CODE_LENGTH) {
    return res.status(413).json({ success: false, error: "Code is too long to run" });
  }

  try {
    const response = await fetch(`${ENV.PISTON_URL}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(PISTON_TIMEOUT_MS),
      body: JSON.stringify({
        language: config.language,
        version: config.version,
        files: [{ name: config.file, content: code }],
        run_timeout: 3000,
        compile_timeout: 10000,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // e.g. the language isn't installed on the Piston server
      console.error("Piston error:", response.status, data);
      return res.status(502).json({
        success: false,
        error: data.message || `Code runner returned HTTP ${response.status}`,
      });
    }

    // Compile errors (Java) come back in `compile`, not `run`.
    if (data.compile && data.compile.code !== 0) {
      return res.status(200).json({
        success: false,
        error: data.compile.stderr || data.compile.output || "Compilation failed",
      });
    }

    const output = data.run?.stdout ?? data.run?.output ?? "";
    const stderr = data.run?.stderr ?? "";

    if (stderr || (data.run?.code ?? 0) !== 0) {
      return res.status(200).json({
        success: false,
        output,
        error: stderr || `Process exited with code ${data.run?.code}${data.run?.signal ? ` (${data.run.signal})` : ""}`,
      });
    }

    return res.status(200).json({ success: true, output: output || "No output" });
  } catch (error) {
    console.error("Error reaching Piston:", error.message);
    return res.status(503).json({
      success: false,
      error: "Code runner is not reachable. Is the Piston server running? (docker compose up -d)",
    });
  }
}

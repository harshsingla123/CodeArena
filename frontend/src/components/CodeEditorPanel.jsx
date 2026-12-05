import Editor from "@monaco-editor/react";
import { Loader2Icon, PlayIcon } from "lucide-react";
import { LANGUAGE_CONFIG } from "../data/problems";
import useTheme from "../hooks/useTheme";

function CodeEditorPanel({
  selectedLanguage,
  code,
  isRunning,
  onLanguageChange,
  onCodeChange,
  onRunCode,
  extraActions = null, // optional buttons shown before "Run code"
}) {
  const { isDark } = useTheme();
  const language = LANGUAGE_CONFIG[selectedLanguage];

  return (
    <div className="h-full bg-base-100 flex flex-col">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-base-300">
        <div className="flex items-center gap-2.5">
          <img src={language.icon} alt="" className="size-5" />
          <select
            className="select select-sm w-36"
            value={selectedLanguage}
            onChange={onLanguageChange}
            aria-label="Language"
          >
            {Object.entries(LANGUAGE_CONFIG).map(([key, lang]) => (
              <option key={key} value={key}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          {extraActions}
          <button className="btn btn-primary btn-sm gap-2" disabled={isRunning} onClick={onRunCode}>
            {isRunning ? (
              <>
                <Loader2Icon className="size-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <PlayIcon className="size-4" />
                Run code
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          language={language.monacoLang}
          value={code}
          onChange={onCodeChange}
          theme={isDark ? "vs-dark" : "light"}
          options={{
            fontSize: 15,
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            minimap: { enabled: false },
            padding: { top: 12 },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditorPanel;

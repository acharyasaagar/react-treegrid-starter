import React from "react";
import { data } from "./data";
import { layout } from "./layout";

const id = layout.Cfg.id;
// @ts-expect-error - Treegrid is not typed
window["treegridLayout"] = layout;

function App() {
  React.useEffect(() => {
    if (!window.Grids[id]) {
      window.TreeGrid(
        {
          Layout: { Script: "treegridLayout" },
          Data: { Data: { Body: [data] } },
          Debug: "Problem,Error",
        },
        id
      );
    }
    return () => window.Grids[id]?.Dispose();
  }, []);

  return (
    <div style={createContainerStyle()}>
      <div id={id} style={{ height: "calc(100vh - 124px)" }} />
    </div>
  );
}

export default App;

function createContainerStyle() {
  return {
    position: "absolute" as const,
    left: 0,
    right: 0,
    top: 32,
    padding: `0 8px`,
  };
}

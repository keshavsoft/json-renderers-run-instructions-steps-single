import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec/json/v4/spec.json" with { type: "json" };
import instructions from "https://keshavsoft.github.io/declarative-instructions-single/json/v5/instructions.json" with { type: "json" };

import "../../../../docs/dist/v3/min.js";

const targetHtmlId = "dom-render-container";

const start = () => {
    try {
        const localBase = structuredClone(spec?.selectBase);
        console.log("localBase : ", localBase);
        const result = window.ks.jsonRenderers.runInstructions.steps.single.runInstructions(instructions?.buildSelectWithOptions,
            {
                base: localBase, data: {
                    data, columns
                }
            }, true
        );

        console.log("result : ", result);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: result?.base,
            targetHtmlId, appendPosition: "replace", showLog: false
        });
    } catch (err) {
        console.error("V7 Table error:", err);
        const container = document.getElementById(targetHtmlId);
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

start();

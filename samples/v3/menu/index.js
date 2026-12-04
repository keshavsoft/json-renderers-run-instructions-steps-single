import items from "./items.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec-base/json/v2/spec.json" with { type: "json" };
import instructions from "https://keshavsoft.github.io/declarative-instructions-single/json/v6/instructions.json" with { type: "json" };

import "../../../../docs/dist/v3/min.js";

const targetHtmlId = "dom-render-container";

const start = () => {
    try {
        const localBase = structuredClone(spec?.headerBase);
        console.log("localBase : ", localBase);

        const runInstructions = window.ks.jsonRenderers.runInstructions.steps.single.runInstructions;

        const result = runInstructions(instructions?.buildHeaderNavItems,
            {
                base: localBase, data: {
                    items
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

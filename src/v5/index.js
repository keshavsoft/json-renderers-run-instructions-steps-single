import applyStaticInstruction from "./applyStaticInstruction.js";
import buildResult from "./buildResult.js";
import readSource from "./readSource.js";
import shouldSkip from "./shouldSkip.js";
import writeResult from "./writeResult.js";
import registerGlobal from "./registerGlobal/index.js";
/**
 * Runs one instruction as a short sequence: skip, read, build, and write.
 */
const runStep = (step, state, showLog = false) => {
    if (showLog) console.log("start : ", step, state);
    if (shouldSkip(step, state)) {
        return state;
    }

    if (step.func === null) {
        return applyStaticInstruction(step, state, showLog);
    }

    const source = readSource(step, state);
    if (showLog) console.log("source : ", source);
    const result = buildResult(step, source);
    if (showLog) console.log("result : ", result);
    writeResult(step, state, result);

    if (showLog) console.log("state : ", state);
    return state;
};

export default runStep;

registerGlobal(runStep);
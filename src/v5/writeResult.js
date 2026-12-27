import { query } from "jsonpathly";

const writeResult = (step, state, result) => {
    const target = query(state, step.destinationPath?.jsonPath, { returnArray: true });
    const destination = target[0] ?? (Array.isArray(state.base) ? state.base : null);

    if (!destination) return;

    if (step.func === "applyTemplate") {
        destination.push(result);
        return;
    }

    destination.push(...result);
};

export default writeResult;

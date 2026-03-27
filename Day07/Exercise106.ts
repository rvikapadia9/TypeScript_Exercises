// Create a Config type where appName and version are readonly. Try to reassign them after creation — what TypeScript error appears? How is this different from const?
type appName = "Ravi";
type version = "1.0.0";

const config: { appName: appName; version: version } = {
    appName: "Ravi",
    version: "1.0.0"
}

console.log(config);
export { config }
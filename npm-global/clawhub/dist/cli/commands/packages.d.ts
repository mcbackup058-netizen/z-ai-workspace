import { type PackageFamily } from "../../schema/index.js";
import type { GlobalOpts } from "../types.js";
type PackageInspectOptions = {
    version?: string;
    tag?: string;
    versions?: boolean;
    limit?: number;
    files?: boolean;
    file?: string;
    json?: boolean;
};
type PackageExploreOptions = {
    family?: PackageFamily;
    official?: boolean;
    executesCode?: boolean;
    limit?: number;
    json?: boolean;
};
type PackagePublishOptions = {
    family?: "code-plugin" | "bundle-plugin";
    name?: string;
    displayName?: string;
    version?: string;
    changelog?: string;
    tags?: string;
    bundleFormat?: string;
    hostTargets?: string;
    sourceRepo?: string;
    sourceCommit?: string;
    sourceRef?: string;
    sourcePath?: string;
};
export declare function cmdExplorePackages(opts: GlobalOpts, query: string, options?: PackageExploreOptions): Promise<void>;
export declare function cmdInspectPackage(opts: GlobalOpts, packageName: string, options?: PackageInspectOptions): Promise<void>;
export declare function cmdPublishPackage(opts: GlobalOpts, folderArg: string, options?: PackagePublishOptions): Promise<void>;
export {};

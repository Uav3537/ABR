// `npm run publish -- -m "message"`: publishes the place from Studio, then commits everything and pushes.
import { spawnSync } from "node:child_process";
import { parseArgs } from "node:util";

function Fail(Message: string): never {
    console.error(Message);
    process.exit(1);
}

function ReadMessage(): string {
    try {
        const { values } = parseArgs({ options: { message: { type: "string", short: "m" } } });
        if (values.message?.trim()) return values.message;
    } catch (error) {
        console.error(error instanceof Error ? error.message : error);
    }
    return Fail('usage: npm run publish -- -m "commit message"');
}

function Check(Name: string, Result: { status: number | null; error?: Error }, Hint: string) {
    if (Result.error) Fail(`${Name} could not start: ${Result.error.message}`);
    if (Result.status !== 0) Fail(`${Name} failed. ${Hint}`);
}

function Git(Args: string[], Hint: string) {
    Check(`git ${Args[0]}`, spawnSync("git", Args, { stdio: "inherit" }), Hint);
}

// Read before publishing, so a missing message stops it before the place goes live.
const Message = ReadMessage();

// tilua-sync is a .cmd on Windows, which only starts through a shell. Git gets no shell: the message is free text.
Check("tilua-sync publish", spawnSync("tilua-sync publish", { stdio: "inherit", shell: true }), "Nothing was committed.");

Git(["add", "-A"], "The place is published, but nothing was committed.");

const Staged = spawnSync("git", ["diff", "--cached", "--quiet"]).status;
if (Staged === 0) console.log("Nothing to commit");
else Git(["commit", "-m", Message], "The place is published, but nothing was committed.");

Git(["push"], "The place is published and the commit is made: only `git push` is left.");

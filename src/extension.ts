import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
	const reveal = vscode.commands.registerCommand("reveal-in-file-manager.reveal", async (uri?: vscode.Uri) => {
		// Prefer the URI passed from context menu; fall back to the active editor file.
		const target = uri ?? vscode.window.activeTextEditor?.document.uri;

		if (target && target.scheme === "file") {
			await vscode.commands.executeCommand("revealFileInOS", target);
		} else {
			vscode.window.showInformationMessage("No local file to reveal.");
		}
	});
	context.subscriptions.push(reveal);
}

export function deactivate() {}

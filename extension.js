const vscode = require('vscode');

function activate(context) {
    let disposable = vscode.commands.registerCommand('hello-world-vscode.sayHello', function () {
        vscode.window.showInformationMessage('Привет, мир!');
    });

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};

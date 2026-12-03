import { INITIAL, Registry, createJavaScriptRegexEngine, shellscript } from './vendor/bash-textmate.js';

const engine = createJavaScriptRegexEngine();
const [shellGrammar] = shellscript;
const registry = new Registry({
  onigLib: {
    createOnigScanner: patterns => engine.createScanner(patterns),
    createOnigString: text => engine.createString(text),
  },
  loadGrammar: scope => scope === shellGrammar.scopeName ? shellGrammar : null,
});
const grammar = registry.loadGrammar(shellGrammar.scopeName);

const scopeClasses = [
  ['comment', 'bash-comment'],
  ['constant.other.option', 'bash-option'],
  ['entity.name.command', 'bash-command'],
  ['entity.name.function', 'bash-command'],
  ['support.function.builtin', 'bash-command'],
  ['keyword', 'bash-keyword'],
  ['variable', 'bash-variable'],
  ['string.quoted', 'bash-string'],
  ['string.interpolated', 'bash-string'],
  ['string.unquoted.heredoc', 'bash-string'],
];

function tokenClass(scopes, text) {
  for (const scope of scopes.toReversed()) {
    for (const [prefix, className] of scopeClasses) {
      if (scope === prefix || scope.startsWith(prefix + '.')) return className;
    }
  }
  if (scopes.includes('string.unquoted.argument.shell') && /^[a-z][a-z\d+.-]*:\/\//i.test(text)) {
    return 'bash-string';
  }
}

function highlight(code) {
  const source = code.textContent.split('\n');
  const block = document.createDocumentFragment();
  let state = INITIAL;

  for (const [index, line] of source.entries()) {
    const result = grammar.tokenizeLine(line, state);
    state = result.ruleStack;

    const lineElement = document.createElement('span');
    lineElement.className = 'line';
    const content = document.createElement('span');
    content.className = 'cl';

    for (const token of result.tokens) {
      const text = line.slice(token.startIndex, token.endIndex);
      if (!text) continue;
      const className = tokenClass(token.scopes, text);
      if (className) {
        const span = document.createElement('span');
        span.className = className;
        span.textContent = text;
        content.append(span);
      } else {
        content.append(text);
      }
    }

    if (index < source.length - 1) content.append('\n');
    lineElement.append(content);
    block.append(lineElement);
  }

  code.replaceChildren(block);
}

document.querySelectorAll('[data-bash-highlight] .chroma code').forEach(highlight);

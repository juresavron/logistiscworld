import ts from 'typescript';
import fs from 'node:fs';
for (const name of fs.readdirSync('src/routes').filter(name=>name.endsWith('.tsx'))) {
  const path = `src/routes/${name}`;
  let source = fs.readFileSync(path, 'utf8');
  const tree = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.getText(tree) === 'pageHead' && node.arguments.length === 3) {
      const pos = node.arguments.end;
      edits.push([pos, ' settingsFromMatches(matches),']);
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  for (const [position, value] of edits.sort((a,b)=>b[0]-a[0])) {
    // NodeArray.end points after the trailing comma, when one is present.
    const before = source.slice(0, position);
    source = before + (/,[\s]*$/.test(before) ? value : ',' + value) + source.slice(position);
  }
  if (edits.length) fs.writeFileSync(path,source);
}

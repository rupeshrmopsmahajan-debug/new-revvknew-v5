/* Small, safe formula evaluator. Replaces `new Function`, so a formula stored in the
   database can only do arithmetic and can never run JavaScript.
   Supports: numbers, variables, + - * / % **, ( ), < <= > >= == !=, a ? b : c, Math.fn() */

const FUNCTIONS = ['pow', 'sqrt', 'abs', 'min', 'max', 'round', 'floor', 'ceil', 'log', 'log10', 'exp'];

const TOKEN = /\s*(?:(\d+(?:\.\d+)?)|([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)?)|(\*\*|<=|>=|==|!=|[-+*/%()<>?:,]))/y;

function tokenize(source) {
  const tokens = [];
  const text = source.trimEnd();
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) {
    const start = TOKEN.lastIndex;
    const match = TOKEN.exec(text);
    if (!match) throw new Error(`Unexpected character at position ${start + 1}`);
    const [, number, name, op] = match;
    if (number !== undefined) tokens.push({ type: 'num', value: Number(number) });
    else if (name !== undefined) tokens.push({ type: 'name', value: name });
    else tokens.push({ type: 'op', value: op });
  }
  return tokens;
}

const BINARY = [
  { '==': (a, b) => +(a === b), '!=': (a, b) => +(a !== b) },
  {
    '<': (a, b) => +(a < b),
    '<=': (a, b) => +(a <= b),
    '>': (a, b) => +(a > b),
    '>=': (a, b) => +(a >= b),
  },
  { '+': (a, b) => a + b, '-': (a, b) => a - b },
  { '*': (a, b) => a * b, '/': (a, b) => a / b, '%': (a, b) => a % b },
];

export function compileFormula(source) {
  if (typeof source !== 'string' || !source.trim()) throw new Error('Formula is empty');
  if (source.length > 500) throw new Error('Formula is too long');

  const tokens = tokenize(source);
  const variables = new Set();
  let pos = 0;

  const peek = () => (tokens[pos]?.type === 'op' ? tokens[pos].value : undefined);
  const eat = (op) => {
    if (peek() !== op) return false;
    pos += 1;
    return true;
  };
  const expect = (op) => {
    if (!eat(op)) throw new Error(`Expected "${op}"`);
  };

  const ternary = () => {
    const test = binary(0);
    if (!eat('?')) return test;
    const yes = ternary();
    expect(':');
    const no = ternary();
    return (v) => (test(v) ? yes(v) : no(v));
  };

  const binary = (level) => {
    if (level === BINARY.length) return unary();
    let left = binary(level + 1);
    while (Object.hasOwn(BINARY[level], peek() ?? '')) {
      const apply = BINARY[level][tokens[pos++].value];
      const a = left;
      const b = binary(level + 1);
      left = (v) => apply(a(v), b(v));
    }
    return left;
  };

  const unary = () => {
    if (eat('-')) {
      const value = unary();
      return (v) => -value(v);
    }
    if (eat('+')) return unary();
    const base = primary();
    if (!eat('**')) return base;
    const exponent = unary();
    return (v) => base(v) ** exponent(v);
  };

  const primary = () => {
    if (eat('(')) {
      const inner = ternary();
      expect(')');
      return inner;
    }
    const token = tokens[pos++];
    if (token?.type === 'num') return () => token.value;
    if (token?.type !== 'name') throw new Error('Incomplete or invalid formula');

    if (token.value.startsWith('Math.')) {
      const fn = token.value.slice(5);
      if (!FUNCTIONS.includes(fn)) throw new Error(`Math.${fn} is not allowed`);
      expect('(');
      const args = [ternary()];
      while (eat(',')) args.push(ternary());
      expect(')');
      return (v) => Math[fn](...args.map((arg) => arg(v)));
    }

    if (token.value.includes('.')) throw new Error(`"${token.value}" is not allowed`);
    variables.add(token.value);
    return (v) => (Object.hasOwn(v, token.value) ? Number(v[token.value]) || 0 : NaN);
  };

  const evaluate = ternary();
  if (pos !== tokens.length) throw new Error('Unexpected text at end of formula');
  return { evaluate, variables: [...variables] };
}

export function runLogic(logic, values) {
  const computed = {};
  for (const rule of logic) {
    if (rule.formula) {
      try {
        computed[rule.id] = compileFormula(rule.formula).evaluate({ ...values, ...computed });
      } catch {
        computed[rule.id] = NaN;
      }
    } else if (rule.type === 'lookup') {
      computed[rule.id] = rule.values[values[rule.field]] ?? 0;
    } else if (rule.type === 'tier') {
      const value = computed[rule.compare];
      const tier = Number.isFinite(value) ? rule.ranges.find((r) => value <= r.max) : null;
      computed[rule.id] = tier?.label ?? '';
    }
  }
  return computed;
}

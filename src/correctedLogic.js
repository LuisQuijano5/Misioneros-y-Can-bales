const { Parser } = require('expr-eval');
const { rules } = require('./rules.js'); 

const runCorrected = () => {
    const parser = new Parser();
    const queue = [];
    const visualize = [];
    const visitedNodes = new Set(); 
    const n0 = {
        no: 0,
        MA: 3,
        MB: 0,
        CA: 3,
        CB: 0,
        SA: 1,
        parent: null
    };
    const nf = "03030";

    let index = 0;
    queue.push(n0);
    visualize.push(n0);
    visitedNodes.add("30301");

    const expand = (node) => {
        for (const rule of rules) {
            let { MA, CA, MB, CB, SA } = node;
            const expression = parser.parse(rule.condition);
            if (!expression.evaluate({ MA, CA, MB, CB, SA })) {
                continue;
            }

            const isAB = rule.direction === "AB";
            let bankA = { M: MA, C: CA };
            let bankB = { M: MB, C: CB };

            const movePerson = (type) => {
                if (isAB) {
                    if (type === "M") { bankA.M--; bankB.M++; }
                    else { bankA.C--; bankB.C++; }
                } else {
                    if (type === "M") { bankB.M--; bankA.M++; }
                    else { bankB.C--; bankA.C++; }
                }
            };

            movePerson(rule.cm1);
            if (rule.cm2 !== "0") {
                movePerson(rule.cm2);
            }

            MA = bankA.M;
            CA = bankA.C;
            MB = bankB.M;
            CB = bankB.C;
            SA = isAB ? 0 : 1;

            const pattern = [MA, MB, CA, CB, SA].join('');
            if (pattern === nf) {
                found = true;
                return {
                    no: index + 1,
                    parent: node.no,
                    rule: rule.no,
                    MA: MA,
                    MB: MB,
                    CA: CA,
                    CB: CB,
                    SA: SA
                };
            }
            if (visitedNodes.has(pattern)) {
                //console.log(rule, node.no, pattern)
                continue;
            }
            index++;
            visitedNodes.add(pattern); 
            visualize.push({
                no: index,
                parent: node.no,
                rule: rule.no,
                MA: MA,
                MB: MB,
                CA: CA,
                CB: CB,
                SA: SA
            });
            queue.push({
                no: index,
                parent: node.no,
                rule: rule.no,
                MA: MA,
                MB: MB,
                CA: CA,
                CB: CB,
                SA: SA
            });
        }
    };

    while (queue.length > 0) { 
        //console.log(queue)
        const result = expand(queue.shift());
        if (result) {
            visualize.push(result);
            return visualize;
        }
    }

    return { error: "No solution found" };
};

module.exports = {
    runCorrected,
};
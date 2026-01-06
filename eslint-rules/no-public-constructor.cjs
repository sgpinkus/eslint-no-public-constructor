/**
 * @fileoverview Disallow public class constructors. Prefer named static factory methods.
 * @author Your Name
 */

"use strict";

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Disallow public class constructors - use static factory methods instead",
      recommended: false,
      url: "", // optional
    },
    schema: [], // no options
    messages: {
      noPublicConstructor:
        "Public constructors are disallowed.",
    },
  },
  create(context) {
    return {
      MethodDefinition(node) {
        if (node.kind !== "constructor") return;
        const accessibility = node.accessibility; // "public" | "protected" | "private" | undefined
        if (accessibility === "public") {
          context.report({
            node,
            messageId: "noPublicConstructor",
          });
          return;
        }
        if (!accessibility) {
          context.report({
            node,
            messageId: "noPublicConstructor",
          });
        }
        // private or protected allowed (no report)
      },
    };
  },
};

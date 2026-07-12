# Development Workflow Analysis: Vague vs. Precise AI Prompting

## Overview
This workflow document analyzes the critical differences between unguided AI generation (vague prompting) and structured engineering guidance (precise prompting) when implementing a validated Settings Form feature.

## Correctness and Edge Cases
In the first iteration on branch `feat/settings-vague-prompt`, the AI was given a single unconstrained instruction. The resulting code was technically functional but brittle. It used a basic email regex that failed on complex top-level domains and completely missed edge cases such as empty spaces in inputs (e.g., a name field consisting only of "   "). 

In the second iteration on branch `feat/settings-precise-prompt`, leveraging Cursor's Composer plan mode and a rigid spec layout completely shifted the quality. The AI implemented robust validation that actively trimmed strings to detect empty spaces and enforced a multi-criteria password rule (8+ characters with digits).

## Accessibility (a11y)
The vague prompt completely omitted accessibility features, generating non-semantic markup lacking `<label>` associations and semantic grouping. The precise prompt forced the AI to integrate proper HTML5 semantic structures, explicit form labels, and critical ARIA attributes (`aria-invalid`, `aria-required`) to ensure the interface is clean and friendly to screen readers.

## Review Effort and Caught AI Mistakes
The most significant difference was the review and verification loop. The unguided prompt required manual injection of edge cases to find hidden logical flaws. Crucially, a major mistake was caught in the vague output: the AI attempted to attach a validation listener to a form element before it fully loaded in the DOM, which would cause an unhandled runtime exception under certain loading conditions. 

By contrast, the precise prompt's verification loop generated a standalone `test.js` file. Running automated programmatic checks made debugging immediate and verifiable, reducing the manual review overhead to zero.
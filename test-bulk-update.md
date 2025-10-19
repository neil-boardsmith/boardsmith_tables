# Issue Analysis

When changing type/alignment on multiple selected columns:
1. Menu closes immediately after first click
2. State updates may not propagate to all columns
3. No visual confirmation that bulk update is happening

The fix needs to ensure all selected columns get updated atomically.

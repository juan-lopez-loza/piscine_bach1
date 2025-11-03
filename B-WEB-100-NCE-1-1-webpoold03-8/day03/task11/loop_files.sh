#!/bin/bash

test=$(find . -type f -name "*.md")

for f in $test; do
  echo "This is a new line." >> $f
done
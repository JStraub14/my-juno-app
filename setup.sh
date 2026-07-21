#!/usr/bin/env bash
set -e

TEMPLATE="git@github.com:junoworks/juno-project.git"
NAME="${1:-my-juno-app}"

echo "Creating JUNO project: $NAME"
git clone --no-checkout --depth 1 "$TEMPLATE" "$NAME"
cd "$NAME"
rm -rf .git
git init > /dev/null
git add .
git commit -m "init" > /dev/null

echo "Project ready at: $(pwd)"
echo "Next: cd $NAME && git remote add origin <your-repo> && git push -u origin main"

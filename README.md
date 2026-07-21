# Start a New JUNO Project

1. Click **"Use this template"** → **Create a new repository**[^1]
2. Clone **your new repo**:

```bash
   git clone https://github.com/yourname/my-juno-app.git
   cd my-juno-app
```

3. Add your exported JUNO project files (see "Export" tab in JUNO)
4. Install dependencies:

```bash
npm install
```

5. Start the dev server:

```bash
npm run dev
```

6. Open [http://localhost:5173](http://localhost:5173) in your browser
7. Check [AGENTS.md](AGENTS.md) and README.md files in different dirs under src/

[^1]: [GitHub: Creating a repository from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template#creating-a-repository-from-a-template)

## Alternative CLI Setup

Manually initialize from this template without the GitHub UI:

```bash
git clone --no-checkout --depth 1 git@github.com:junoworks/juno-project.git my-juno-app
cd my-juno-app
rm -rf .git
git init
git add .
git commit -m "init"
git remote add origin <your-repo-url>
git push -u origin main
```

Or use the helper script [./setup.sh](setup.sh) which will do approx. the same.

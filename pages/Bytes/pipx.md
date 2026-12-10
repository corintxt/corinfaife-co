---
title: Install Python command line tools with pipx
date: 2026/12/10
tag: python, pip, pipx, cli
author: Corin
---

# Install Python command line tools with pipx

Some of the Python packages I use aren't libraries to import into a project, but command line tools that I want available everywhere.

Installing these with pip means they end up in whichever environment happens to be active, or else installed in the global environment which isn't ideal.

[pipx](https://pipx.pypa.io/stable/) fixes this: it installs each tool in its own isolated virtual environment but puts the command on your PATH so it works from anywhere.

On Mac, it can be installed with Homebrew:

```
brew install pipx
pipx ensurepath
```

(`ensurepath` adds `~/.local/bin` to the PATH, so restart the terminal afterwards.)

Then I can install a tool with, for example:

```
pipx install llm
```

Plugins need to go into the same environment as the tool, which is what `pipx inject` is for:

```
pipx inject llm llm-anthropic
```

Another useful command is to see everything installed with pipx:

`pipx list`

Now I can switch between Python environments without losing access to any command line tools.

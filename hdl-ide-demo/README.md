# HDL Web IDE Demo

This is a proof-of-concept for a web-based Hardware Description Language (HDL) IDE, inspired by platforms like ChipVerify Lab.

## Features
- **Monaco Editor:** Industry-standard code editor with Verilog syntax highlighting.
- **Mock Simulator:** Demonstrates simulation flow (Compilation -> Execution -> Logs).
- **Responsive Layout:** Multi-pane IDE feel using Tailwind CSS.

## How to Host on GitHub Pages

Follow these steps to make this website live on your own GitHub account:

1. **Create a New Repository:**
   - Go to [GitHub](https://github.com/) and create a new repository (e.g., `hdl-ide-demo`).

2. **Upload Files:**
   - Upload the contents of the `hdl-ide-demo` folder (`index.html`, `app.js`, `simulator.js`) to the root of your repository.
   - Alternatively, use Git:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/hdl-ide-demo.git
     git push -u origin main
     ```

3. **Enable GitHub Pages:**
   - Go to your repository **Settings**.
   - Navigate to **Pages** in the left sidebar.
   - Under **Build and deployment > Branch**, select `main` and `/ (root)`.
   - Click **Save**.

4. **View Your Site:**
   - Wait a minute for the build to finish. Your site will be available at:
     `https://YOUR_USERNAME.github.io/hdl-ide-demo/`

## Future Improvements
- **Backend Integration:** Connect to a server running `iverilog` or `verilator` in Docker.
- **Waveform Viewer:** Integrate [Surfer](https://gitlab.com/surfer-project/surfer) for VCD visualization.
- **LSP:** Add a Language Server for real-time linting and autocompletion.

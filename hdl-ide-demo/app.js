let editor;

const initialCode = `// 4-bit counter module
module counter (
  input clk,
  input rstn,
  output reg [3:0] out
);

  always @ (posedge clk or negedge rstn) begin
    if (!rstn)
      out <= 4'b0;
    else
      out <= out + 1;
  end

endmodule
`;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Monaco Editor
    if (typeof monaco !== 'undefined') {
        editor = monaco.editor.create(document.getElementById('editor-container'), {
            value: initialCode,
            language: 'verilog',
            theme: 'vs-dark',
            automaticLayout: true,
            fontSize: 14,
            minimap: { enabled: false }
        });
    }

    // UI elements
    const runBtn = document.getElementById('run-btn');
    const clearBtn = document.getElementById('clear-console');
    const output = document.getElementById('console-output');

    runBtn.addEventListener('click', () => {
        logToConsole("Starting simulation...", "info");

        // Use the simulator (defined in simulator.js)
        if (window.runHDLSemulation) {
            window.runHDLSemulation(editor.getValue());
        } else {
            logToConsole("Simulator not loaded yet.", "error");
        }
    });

    clearBtn.addEventListener('click', () => {
        output.innerHTML = "";
    });
});

function logToConsole(message, type = "default") {
    const output = document.getElementById('console-output');
    const div = document.createElement('div');
    div.className = "mb-1";

    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    const prefix = `[${timestamp}] `;

    if (type === "error") div.classList.add("text-red-500");
    if (type === "info") div.classList.add("text-blue-400");

    div.textContent = prefix + message;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
}

// Export for simulator
window.logToConsole = logToConsole;

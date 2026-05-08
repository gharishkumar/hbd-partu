/**
 * Mock HDL Simulator
 * Since we don't have a backend iverilog in this demo,
 * we mock the behavior of a 4-bit counter to show how it would look.
 */

window.runHDLSemulation = function(code) {
    const log = window.logToConsole;

    log("Parsing Verilog files...", "info");

    // Simulate compilation delay
    setTimeout(() => {
        log("Compilation successful.", "info");
        log("Running testbench: counter_tb.v", "info");
        log("-----------------------------------------");
        log("Time | Reset | Count");
        log("-----------------------------------------");

        let count = 0;
        let time = 0;

        const runStep = (step) => {
            if (step > 16) {
                log("-----------------------------------------");
                log("Simulation finished successfully.", "info");
                log("VCD file generated: dump.vcd", "info");
                return;
            }

            const rst = step === 0 ? 0 : 1;
            if (rst === 0) count = 0;
            else count = (count + 1) % 16;

            const countStr = count.toString(2).padStart(4, '0');
            log(`${(time).toString().padStart(4)} |   ${rst}   |  ${countStr} (${count.toString().padStart(2)})`);

            time += 10;
            setTimeout(() => runStep(step + 1), 100);
        };

        runStep(0);

    }, 800);
};

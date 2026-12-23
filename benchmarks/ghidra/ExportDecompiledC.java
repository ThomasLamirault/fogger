// Ghidra Headless post-analysis script: decompiles every function in the imported
// binary (WebAssembly .wasm or native ELF/Mach-O/PE) to pseudo-C and emits a JSON metrics summary.
// Usage: analyzeHeadless <projDir> <projName> -import <bin> -scriptPath benchmarks/ghidra -postScript ExportDecompiledC.java <outDir>

import java.io.File;
import java.io.FileWriter;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;

import ghidra.app.decompiler.DecompInterface;
import ghidra.app.decompiler.DecompileResults;
import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.Data;
import ghidra.program.model.listing.DataIterator;
import ghidra.program.model.listing.Function;
import ghidra.program.model.listing.FunctionIterator;
import ghidra.program.model.listing.InstructionIterator;

public class ExportDecompiledC extends GhidraScript {

    private static String jsonEscape(String s) {
        if (s == null) return "";
        StringBuilder sb = new StringBuilder(s.length() + 16);
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            switch (c) {
                case '"': sb.append("\\\""); break;
                case '\\': sb.append("\\\\"); break;
                case '\b': sb.append("\\b"); break;
                case '\f': sb.append("\\f"); break;
                case '\n': sb.append("\\n"); break;
                case '\r': sb.append("\\r"); break;
                case '\t': sb.append("\\t"); break;
                default:
                    if (c < 0x20) {
                        sb.append(String.format("\\u%04x", (int) c));
                    } else {
                        sb.append(c);
                    }
            }
        }
        return sb.toString();
    }

    @Override
    public void run() throws Exception {
        String[] args = getScriptArgs();
        if (args.length < 1) {
            throw new IllegalArgumentException("Missing output directory argument");
        }
        File outDir = new File(args[0]);
        outDir.mkdirs();

        String progName = currentProgram.getName();
        String baseName = progName.replaceAll("[^A-Za-z0-9._-]", "_");

        DecompInterface decomp = new DecompInterface();
        decomp.openProgram(currentProgram);

        int instrCount = 0;
        InstructionIterator instrIt = currentProgram.getListing().getInstructions(true);
        while (instrIt.hasNext() && !monitor.isCancelled()) {
            instrIt.next();
            instrCount++;
        }

        List<String> definedStrings = new ArrayList<>();
        DataIterator dataIt = currentProgram.getListing().getDefinedData(true);
        while (dataIt.hasNext() && !monitor.isCancelled()) {
            Data d = dataIt.next();
            if (d.hasStringValue()) {
                Object val = d.getValue();
                if (val != null) {
                    definedStrings.add(val.toString());
                }
            }
        }

        StringBuilder allC = new StringBuilder();
        allC.append("/* Ghidra Headless Decompilation: ").append(progName)
            .append(" | Language: ").append(currentProgram.getLanguageID().getIdAsString())
            .append(" | Format: ").append(currentProgram.getExecutableFormat())
            .append(" */\n\n");

        List<String> fnJsonEntries = new ArrayList<>();
        int totalFns = 0;
        int decompiledCount = 0;
        int failedCount = 0;
        long totalDecompileMs = 0;

        FunctionIterator fnIt = currentProgram.getFunctionManager().getFunctions(true);
        while (fnIt.hasNext() && !monitor.isCancelled()) {
            Function fn = fnIt.next();
            totalFns++;
            long t0 = System.nanoTime();
            DecompileResults res = decomp.decompileFunction(fn, 30, monitor);
            long elapsedMs = (System.nanoTime() - t0) / 1_000_000L;
            totalDecompileMs += elapsedMs;

            boolean ok = res != null && res.decompileCompleted() && res.getDecompiledFunction() != null;
            String cCode = ok ? res.getDecompiledFunction().getC() : "/* decompilation failed */";
            int cLines = cCode.split("\r?\n").length;

            if (ok) {
                decompiledCount++;
            } else {
                failedCount++;
            }

            allC.append("// Function: ").append(fn.getName())
                .append(" @ ").append(fn.getEntryPoint().toString())
                .append(" (").append(elapsedMs).append(" ms)\n");
            allC.append(cCode).append("\n\n");

            fnJsonEntries.add(String.format(
                "{\"name\":\"%s\",\"entry\":\"%s\",\"size\":%d,\"decompile_ms\":%d,\"success\":%s,\"c_lines\":%d}",
                jsonEscape(fn.getName()),
                jsonEscape(fn.getEntryPoint().toString()),
                fn.getBody().getNumAddresses(),
                elapsedMs,
                ok ? "true" : "false",
                cLines
            ));
        }

        decomp.dispose();

        File cFile = new File(outDir, baseName + ".c");
        try (PrintWriter pw = new PrintWriter(new FileWriter(cFile))) {
            pw.print(allC.toString());
        }

        File jsonFile = new File(outDir, baseName + ".ghidra.json");
        try (PrintWriter pw = new PrintWriter(new FileWriter(jsonFile))) {
            pw.println("{");
            pw.println("  \"program_name\": \"" + jsonEscape(progName) + "\",");
            pw.println("  \"language_id\": \"" + jsonEscape(currentProgram.getLanguageID().getIdAsString()) + "\",");
            pw.println("  \"executable_format\": \"" + jsonEscape(currentProgram.getExecutableFormat()) + "\",");
            pw.println("  \"instruction_count\": " + instrCount + ",");
            pw.println("  \"function_count\": " + totalFns + ",");
            pw.println("  \"decompiled_count\": " + decompiledCount + ",");
            pw.println("  \"failed_count\": " + failedCount + ",");
            pw.println("  \"total_decompile_ms\": " + totalDecompileMs + ",");
            pw.print("  \"defined_strings\": [");
            for (int i = 0; i < definedStrings.size(); i++) {
                if (i > 0) pw.print(", ");
                pw.print("\"" + jsonEscape(definedStrings.get(i)) + "\"");
            }
            pw.println("],");
            pw.print("  \"functions\": [");
            for (int i = 0; i < fnJsonEntries.size(); i++) {
                if (i > 0) pw.print(", ");
                pw.print(fnJsonEntries.get(i));
            }
            pw.println("]");
            pw.println("}");
        }

        println("[ExportDecompiledC] Exported " + decompiledCount + "/" + totalFns
            + " functions (" + instrCount + " instructions) in " + totalDecompileMs + " ms -> " + cFile.getAbsolutePath());
    }
}

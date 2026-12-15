(function (root) {
	if (!root) return;
	root.QuizHubMindgraphDay9Written = {
	"risc-cisc": [
		[
			"Explain the historical motivation behind Complex Instruction Set Computer (CISC) design, specifically addressing software costs and the 'semantic gap'.",
			"Historical CISC design was driven by the fact that software development costs far exceeded hardware costs in the 1960s and 1970s. Computer architects attempted to bridge the 'semantic gap'\u2014the disparity between high-level language (HLL) constructs (like loops, complex conditionals, and array indexing) and machine-level instructions. This led to large instruction sets with complex addressing modes and microcode-implemented HLL operations intended to simplify compiler writing and improve execution efficiency.",
			"Contrast CISC motivation with the core design philosophy of Reduced Instruction Set Computer (RISC) design.",
			"RISC design philosophy shifts focus toward instruction execution efficiency and pipeline regularity. Instead of implementing complex HLL operations directly in microcode, RISC emphasizes a small set of simple, regular instructions that execute rapidly in hardware. By shifting compilation and optimization complexity to software compilers, RISC enables hardwired control units, uniform single-cycle execution phases, and highly effective instruction pipelining."
		],
		[
			"Describe how microprogrammed control units function in classic CISC processors.",
			"Classic CISC processors rely on microprogrammed control units where complex machine instructions act as entry points into a read-only control memory (microcode store). The control unit executes a series of microinstructions to perform multi-step operations (e.g., fetching operands from memory, performing arithmetic, and writing back to memory).",
			"Explain why RISC architectures prefer hardwired control units and describe the performance benefits of this choice.",
			"RISC architectures utilize hardwired control units where control signals are generated directly by fast combinatorial logic gates. Because RISC instruction formats are fixed and regular, decoding requires no microcode lookup table. Hardwired control eliminates microcode fetch latencies, reduces chip area (silicon real estate), and allows instructions to complete execution in a single fast clock cycle per pipeline stage."
		],
		[
			"Compare operand referencing in CISC vs RISC arithmetic and logical instructions.",
			"CISC arithmetic instructions allow memory locations to serve directly as source and destination operands (e.g., ADD [Memory_A], [Memory_B]). In contrast, RISC arithmetic and logical operations operate strictly on registers (register-to-register operations), restricting memory access exclusively to dedicated load and store instructions.",
			"Discuss the impact of direct memory-operand referencing on instruction pipeline stages.",
			"Direct memory-operand referencing in arithmetic instructions forces the instruction execution unit to interleave memory access cycles with ALU calculations. This makes instruction execution multi-cycle, introduces variable execution latencies, and creates severe memory pipeline structural hazards when data memory and instruction memory contend for bus access."
		],
		[
			"Define the concept of the 'semantic gap' in computer architecture.",
			"The 'semantic gap' refers to the difference in abstraction between high-level programming language concepts (e.g., object orientation, procedure calls, array bounds checking) and primitive hardware instructions.",
			"Explain why empirical studies of HLL execution behavior led architects to question the CISC approach to closing the semantic gap.",
			"Dynamic program execution studies revealed that high-level language compilers rarely utilized complex, specialized CISC instructions (e.g., VAX string operations or complex call instructions). Instead, programs spent over 80% of their execution time executing simple operations (assignments, additions, simple conditional branches). Hardware microcode built to support complex HLL statements added overhead without providing real-world performance benefits."
		],
		[
			"Explain why CISC binaries historically achieved higher code density than RISC binaries.",
			"CISC binaries achieve high code density because complex instructions encode multiple operations (e.g., memory fetch, add, and store) into a single compact variable-length instruction, requiring fewer total bytes of memory storage. RISC requires multiple explicit 32-bit instructions (loads, ALU operations, stores) to accomplish the same work, increasing binary memory footprint.",
			"Discuss why code density is less critical in modern desktop/server computing but remains relevant in embedded systems.",
			"In modern desktop and server systems, main memory (RAM) is inexpensive and abundant, making small differences in code density less important than processor clock speed and pipelining efficiency. However, in embedded systems (like microcontrollers), memory space and cache footprint are tightly constrained, leading to hybrid RISC instruction sets (e.g., ARM Thumb, RISC-V Compressed extension) that compress common 32-bit instructions into 16-bit encodings."
		],
		[
			"Identify the key structural characteristics that make RISC instruction sets highly pipeline-friendly.",
			"RISC instruction sets are pipeline-friendly because they feature fixed-length instruction formats (32 bits), uniform opcode placements, register-to-register ALU operations, and predictable single-stage memory access (Load/Store). These features allow every instruction to pass through identical, equal-duration pipeline stages without structural resource collisions.",
			"Contrast this with the challenges of pipelining a CISC instruction set.",
			"Pipelining CISC instruction sets is extremely challenging because variable instruction lengths prevent predictable instruction fetching, complex addressing modes require multiple execution steps, and instructions vary wildly in execution duration, causing severe pipeline stalls and complex hazard interlocks."
		],
		[
			"Describe how the ARM processor architecture reflects fundamental RISC principles.",
			"ARM (Advanced RISC Machine) architectures strictly follow RISC principles, including a load/store memory model, fixed-length (or fixed-compressed) instruction encodings, a large general-purpose register file, and regular pipeline execution stages.",
			"Discuss the ubiquity of ARM processors in modern computing hardware.",
			"ARM processors dominate mobile devices (smartphones, tablets), wearable technology, IoT, and embedded controllers due to their high power efficiency and performance. In recent years, ARM has expanded into laptops (e.g., Apple Silicon) and high-performance cloud server data centers (e.g., AWS Graviton)."
		],
		[
			"Explain how modern x86 processors (such as Intel Core or AMD Ryzen) bridge the gap between CISC software and RISC hardware.",
			"Modern x86 processors maintain external CISC compatibility to run legacy x86 software binaries, but internal hardware logic operates on RISC principles. The processor front-end fetches x86 CISC instructions and dynamically decodes/translates them into simple, fixed-length internal RISC-like operations called micro-operations (uops or micro-ops), which are then executed by an out-of-order RISC pipeline core.",
			"Discuss the performance costs associated with this hybrid implementation.",
			"The front-end decoding pipeline required to translate variable-length CISC instructions into internal micro-ops consumes significant silicon die area and electrical power, creating higher thermal heat output compared to pure RISC processors."
		],
		[
			"Explain how silicon real estate (transistor budget) is allocated differently on a RISC chip vs a CISC chip.",
			"On a traditional CISC chip, a large portion of silicon area is dedicated to complex control logic, microcode ROM stores, and multi-format instruction decoders. On a RISC chip, control logic requires a tiny fraction of silicon, freeing up vast die area.",
			"Describe how RISC leverages saved silicon area to enhance overall processor performance.",
			"RISC reallocates saved silicon real estate to features that directly boost speed: expanding the general-purpose register file (e.g., 32+ registers or register window structures), embedding larger L1 instruction and data caches on-chip, and adding extra parallel execution units (ALUs, FPUs)."
		],
		[
			"Summarize the key trade-offs between RISC and CISC architectures.",
			"CISC emphasizes software backward-compatibility and high assembly code density through complex, multi-cycle instructions and hardware microcode. RISC emphasizes hardware simplicity, pipeline throughput, uniform 32-bit instructions, register-to-register operations, and compiler-driven optimizations.",
			"Discuss how convergence has blurred the traditional boundaries between RISC and CISC in modern computer engineering.",
			"Modern processor engineering has converged: CISC architectures (x86) decode complex instructions internally into simple RISC micro-ops, while RISC architectures (ARM, RISC-V) have added specialized vector extensions, media instructions, and compressed encodings. Today, microarchitectural execution efficiency, cache design, and power management matter far more than theoretical ISA design traditions."
		]
	],
	"load-store": [
		[
			"State the core rule defining a Load/Store memory architecture.",
			"The core rule of a Load/Store architecture is that memory access is completely separated from arithmetic and logical operations: arithmetic, logic, and data manipulation instructions operate exclusively on processor registers.",
			"Identify which specific instructions are permitted to access main memory in a RISC processor.",
			"In a RISC Load/Store processor, strictly only dedicated Load instructions (e.g., LW, LB, LH) and Store instructions (e.g., SW, SB, SH) are permitted to read data from or write data to main memory."
		],
		[
			"Explain why decoupling arithmetic operations from memory accesses simplifies CPU hardware design.",
			"Decoupling memory operations from arithmetic operations simplifies CPU hardware by ensuring that the ALU execution stage (EX) and the Memory access stage (MEM) never compete for the same functional unit during a single instruction's execution.",
			"Describe how this decoupling simplifies instruction execution timeline tracking.",
			"Decoupling enforces predictable, fixed instruction execution timelines. Arithmetic operations always bypass the Memory (MEM) stage, while Load/Store instructions use the ALU solely for address calculation, eliminating variable multi-cycle operand fetch phases inside arithmetic pipelines."
		],
		[
			"Discuss the hardware complexity required to execute a CISC Memory-ALU instruction like `ADD [Memory_Address], R1`.",
			"Executing `ADD [Memory_Address], R1` in CISC requires complex microcode sequencers: the processor must compute the effective memory address, initiate a memory read bus cycle, stall the CPU until data arrives, pass the data and R1 to the ALU, and write the sum back to memory or register.",
			"Explain why RISC breaks this single CISC operation into explicit Load, Add, and Store instructions.",
			"RISC breaks this operation into explicit primitive instructions (`LW`, `ADD`, `SW`) so that each sub-operation fits perfectly into a standardized 5-stage pipeline. This allows the compiler to schedule independent instructions into the delay gaps between the load and the addition, maximizing overall execution parallelism."
		],
		[
			"Describe the primary addressing mode used by RISC Load/Store instructions (Base Register + Displacement Offset).",
			"The primary addressing mode is Base-Register plus Immediate Offset (Displacement addressing), written as `offset(R_base)`. The instruction specifies a base register holding a memory address and a sign-extended immediate constant offset encoded within the instruction bits.",
			"Explain how the Execution (EX) pipeline stage calculates physical/effective addresses for memory access.",
			"During the Execution (EX) pipeline stage, the processor's Arithmetic Logic Unit (ALU) takes the base memory address read from `R_base` and adds the sign-extended immediate offset value. The resulting sum is the physical/virtual effective memory address passed directly to the memory management unit (MMU) in the MEM stage."
		],
		[
			"Explain how fixed register field locations in RISC Load/Store instructions accelerate instruction decoding.",
			"In RISC Load/Store instructions, register specifier fields (source register 1, source register 2, destination register) are hardwired to exact, fixed bit positions (e.g., bits 19-15, 24-20, 11-7). The instruction decoder reads source registers from the register file simultaneously while decoding the opcode, eliminating decoding latency.",
			"Contrast this with decoding operand fields in variable-length CISC instructions.",
			"In CISC instructions, operand specifiers are variable in position and length depending on addressing mode bytes (e.g., ModR/M and SIB bytes in x86). The decoder must sequentially inspect multiple specifier bytes before knowing which registers or memory modes are referenced."
		],
		[
			"Explain why a standard RISC ALU instruction requires a register file with two read ports and one write port.",
			"Standard RISC ALU instructions (e.g., `ADD R_dst, R_src1, R_src2`) require two simultaneous read ports to fetch operands from `R_src1` and `R_src2` during the ID stage, and one write port to write the result into `R_dst` during the WB stage.",
			"Explain the register port requirements for Store instructions (`SW R_src, offset(R_base)`).",
			"Store instructions also require two read ports in the ID stage: one read port reads `R_base` (used by the ALU in EX to compute the memory address), and the second read port reads `R_src` (the data value to be transmitted to memory during the MEM stage). No write port is needed for Store instructions."
		],
		[
			"Define a Load-Use data hazard in a paged, pipelined Load/Store processor.",
			"A Load-Use data hazard occurs when an instruction immediately following a Load instruction attempts to use the register being loaded as a source operand (e.g., `LW R1, 0(R2)` followed immediately by `ADD R4, R1, R3`).",
			"Explain why register forwarding/bypassing cannot completely eliminate a stall cycle caused by a Load-Use hazard.",
			"Data loaded from memory is not available until the end of the Load instruction's MEM stage (Stage 4). The subsequent ADD instruction requires its source operands at the beginning of its EX stage (Stage 3). Because time moves forward, forwarding cannot deliver data backward in time, forcing the pipeline hardware to insert a 1-cycle stall bubble."
		],
		[
			"Explain how restricting memory access to Load/Store operations simplifies hardwired control unit logic.",
			"Restricting memory access to Load/Store operations ensures that control signals for memory read (`MemRead`) and memory write (`MemWrite`) are asserted exclusively during the MEM stage of specific opcodes, keeping control logic gate depth shallow and fast.",
			"Contrast this with the control logic required to handle multi-step memory operations in CISC architectures.",
			"CISC control logic must maintain complex state machines to handle multi-step instructions where memory reads occur before ALU operations and memory writes occur after, requiring multi-cycle control sequences and complex interrupt recovery mechanisms."
		],
		[
			"Explain why performing data operations inside a register file consumes significantly less energy than performing memory operations.",
			"Register file accesses drive tiny internal capacitive loads across short microscopic wire traces on chip, consuming minimal pico-joules of energy per access. Memory operations drive large off-chip or cache-bus lines with high capacitance, consuming orders of magnitude more nano-joules of energy.",
			"Discuss how Load/Store architectures contribute to low-power mobile processor design.",
			"Load/Store architectures minimize memory operations by keeping active loop variables and temporary calculations inside the register file, directly lowering dynamic power consumption and extending battery life in mobile processors."
		],
		[
			"Summarize the overall architectural advantages of a Load/Store design.",
			"Load/Store architecture simplifies instruction formats, decouples memory access from ALU execution, eliminates structural pipeline hazards, enables uniform single-cycle pipeline stages, and maximizes operand referencing speed via registers.",
			"Evaluate how Load/Store architecture enables modern high-frequency, deeply pipelined microprocessors.",
			"By enforcing standardized pipeline stage execution and eliminating complex multi-cycle memory-ALU instructions, Load/Store architecture allows chip designers to shorten clock cycle times, scale pipeline depths to high frequencies, and build high-throughput out-of-order execution engines."
		]
	],
	"register-compiler": [
		[
			"Explain why CPU registers represent the fastest storage medium in the computer memory hierarchy.",
			"CPU registers represent the fastest storage medium because they are located directly on the processor die adjacent to the ALU, utilize multi-ported SRAM cell designs, and employ short 5-bit addresses decoded instantaneously within a fraction of a clock cycle.",
			"Describe the hardware trade-offs associated with increasing the size of a processor register file.",
			"Increasing register file size (e.g., from 32 to 256 registers) provides more storage for variables, but increases physical chip area, adds capacitive wire loading, increases access latency (potentially lengthening the CPU clock cycle), and requires more instruction bit fields to encode register addresses."
		],
		[
			"Define a local scalar variable and provide C code examples.",
			"A local scalar variable is a single-value variable declared within a function block (e.g., `int sum = 0;`, `float salary = 5000.50;`), holding one value at a time (unlike composite arrays or structures).",
			"Explain why local scalar variables exhibit intense temporal locality during function execution.",
			"Local scalar variables exhibit intense temporal locality because they serve as loop counters, accumulators, and temporary calculation holders accessed repeatedly across consecutive instructions within a short timeframe. Keeping local scalars in registers eliminates repetitive main memory reads and writes."
		],
		[
			"Describe the Register Window concept introduced in UC Berkeley RISC architectures (e.g., SPARC).",
			"Register Windows utilize a large physical register file (e.g., 128+ registers) organized into multiple smaller, fixed-size logical sets (windows) assigned to nested procedure call levels.",
			"Explain how register windows eliminate stack memory access during procedure calls.",
			"Instead of writing registers to stack memory during a function call, the CPU simply shifts an internal pointer (Current Window Pointer) to activate a new register window. The called function receives its own clean set of registers instantly without performing memory stack save/restore operations."
		],
		[
			"Describe how an individual register window is partitioned into three functional logical areas: Parameter, Local, and Temporary registers.",
			"An individual register window (typically 16 or 24 registers) is partitioned into three distinct logical areas: Parameter Registers (In), Local Registers (Local), and Temporary Registers (Out).",
			"Explain the specific purpose of each of these three register areas.",
			"Purpose of each area: - Parameter Registers (In): Hold parameters passed down from the calling procedure and return results back up. - Local Registers (Local): Hold local scalar variables assigned by the compiler for the current procedure. - Temporary Registers (Out): Hold parameters passed down to the next lower nested procedure being called."
		],
		[
			"What is a Register Window Overflow and under what specific condition does it occur?",
			"A Register Window Overflow occurs when procedure call nesting depth exceeds the physical circular buffer capacity, causing CWP to advance and equal the Saved Window Pointer (`CWP == SWP`).",
			"Describe the hardware trap and OS response when a window overflow occurs.",
			"When `CWP == SWP`, advancing CWP would overwrite the active register window of the oldest caller (Window A). The CPU generates a hardware trap interrupt. The OS interrupt handler traps to kernel mode, copies the oldest register window (A.in and A.loc) to memory stack, advances SWP (`SWP = SWP + 1`), and permits the call to proceed."
		],
		[
			"Explain why global variables present a challenge for register window architectures.",
			"Global variables are accessible across all functions regardless of nesting depth. Because register windows shift visibility during calls, local window registers cannot host global variables without losing accessibility across window shifts.",
			"How do register window systems handle global variables (e.g., dedicated global registers)?",
			"Systems handle global variables by allocating a dedicated set of physical Global Registers (e.g., 8 global registers) that remain fixed, un-windowed, and accessible across all procedure levels alongside memory allocation managed by the compiler."
		],
		[
			"Describe how modern optimizing compilers utilize virtual (symbolic) registers during intermediate code generation.",
			"During intermediate representation (IR) compilation, the compiler ignores physical hardware constraints and assigns an infinite number of unique virtual (symbolic) registers (`v0, v1, v2, ...`) to every variable and temporary value in the program.",
			"Explain the mapping step performed to translate infinite virtual registers into a limited set of physical registers.",
			"Before final assembly generation, the compiler performs Register Allocation mapping: it analyzes virtual register lifetimes and maps thousands of virtual registers onto the processor's limited pool of physical hardware registers (e.g., 32 real registers)."
		],
		[
			"What does 'register spilling' mean in compiler optimization?",
			"Register spilling occurs when the compiler cannot color an Interference Graph using `K` available physical registers. The compiler selects one or more virtual registers, removes them from registers, and emits code to store their values in memory stack.",
			"Under what condition must a compiler decide to spill a variable to memory stack?",
			"Spilling occurs when high variable density creates a dense interference graph requiring more than `K` physical colors. The compiler uses heuristics (spilling variables used least frequently inside active loops) to minimize memory spill overhead."
		],
		[
			"Calculate the number of instruction bit fields required to address a register in a 32-register processor versus a 256-register processor.",
			"Addressing 32 registers requires 5 bits (`2^5 = 32`). A triadic instruction (`ADD rd, rs1, rs2`) requires `3 * 5 = 15` bits. Addressing 256 registers requires 8 bits (`2^8 = 256`), requiring `3 * 8 = 24` bits for register fields alone.",
			"Explain how register address field sizes impact instruction encoding flexibility.",
			"In a 32-bit fixed instruction length format, using 24 bits for register fields leaves only 8 bits for opcodes, function codes, and immediate values, severely restricting instruction set flexibility. A 32-register file strikes an optimal balance using 15 bits for register addresses."
		],
		[
			"Summarize the primary trade-offs between hardware register windows and compiler-managed register allocation.",
			"Hardware register windows eliminate call memory traffic but require vast silicon area, consume power, and complicate multitasking context switches. Compiler-managed register allocation works with modest 32-register files, relying on graph coloring to minimize memory spills without hardware complexity.",
			"Explain how modern processors combine large physical register files with compiler optimization.",
			"Modern processors combine modest ISA register counts (e.g., 32 architectural registers) with compiler graph coloring, and use internal hardware Out-of-Order register renaming to map architectural registers onto massive internal physical register pools (e.g., 128+ physical registers) dynamically."
		]
	],
	"risc-pipeline": [
		[
			"Define instruction scheduling in the context of compiler optimization.",
			"Instruction scheduling is a compiler optimization technique that reorders assembly instructions within a program while preserving original program semantics and data dependencies.",
			"State the primary objective of instruction scheduling regarding pipeline hazards and stalls.",
			"The primary objective of instruction scheduling is to eliminate pipeline stalls (bubbles) caused by data hazards (such as Load-Use delays) and control hazards, maximizing the processor's Instruction Per Cycle (IPC) throughput."
		],
		[
			"Describe a Load-Use data hazard and its associated delay gap.",
			"A Load-Use hazard occurs when Instruction N loads a register (`LW R1, 0(R2)`) and Instruction N+1 immediately consumes `R1`. Even with forwarding, a 1-cycle pipeline bubble occurs.",
			"Demonstrate how a compiler fills a Load delay slot with an independent instruction using code before and after scheduling.",
			"Unscheduled Code (Stall): LW R1, 0(R2) # Load R1 from memory ADD R4, R1, R3 # Stalls 1 cycle waiting for R1! SUB R6, R7, R8 # Independent instruction Scheduled Code (No Stall): LW R1, 0(R2) # Load R1 from memory SUB R6, R7, R8 # Scheduled into load delay slot! (Independent) ADD R4, R1, R3 # Executes with R1 fully ready from MEM stage"
		],
		[
			"Identify the specific instructions that constitute 'loop overhead'.",
			"Loop overhead consists of instructions dedicated to managing the loop structure rather than computing useful results: (1) Loop counter increment/decrement (`ADD i, i, 1`), (2) Loop bound comparison (`CMP i, N`), and (3) Conditional branch back to top (`BNE loop_start`).",
			"Calculate the percentage reduction in loop overhead when a loop of 100 iterations is unrolled twice (factor of 2).",
			"In an un-unrolled loop of 100 iterations, loop overhead instructions execute 100 times. When unrolled twice, 2 body iterations execute per unrolled loop pass; loop overhead executes only 50 times, achieving a 50% reduction in total loop overhead instructions."
		],
		[
			"Explain how loop unrolling improves register locality and reduces memory load operations.",
			"In unrolled loops, adjacent iterations often access overlapping array elements (e.g., `a[i]` and `a[i+1]`). The compiler can keep loaded array values in registers across unrolled steps, avoiding redundant memory load instructions.",
			"Provide a conceptual example showing how array references can be reused across unrolled iterations.",
			"Example: In loop `a[i] = a[i] + a[i-1] * a[i+1]`, unrolling twice exposes `a[i+1]` in Iteration 1, which becomes `a[i]` in Iteration 2. The compiler loads `a[i+1]` into register `R_temp` once and reuses `R_temp` directly in Iteration 2, reducing loads per iteration."
		],
		[
			"Discuss the primary negative trade-off of excessive loop unrolling: binary code bloat.",
			"Excessive loop unrolling physically multiplies code size because the loop body is replicated `N` times in assembly binaries. This leads to binary code bloat, increasing executable file size.",
			"Explain how code bloat adversely affects the Instruction Cache (I-Cache) and Instruction TLB.",
			"If an unrolled loop body becomes too large, it exceeds the capacity of the high-speed L1 Instruction Cache (I-Cache) and Instruction TLB. This causes frequent I-Cache misses, forcing CPU fetches from slow main memory and degrading performance."
		],
		[
			"Define software pipelining as a compiler loop optimization technique.",
			"Software pipelining is an advanced compiler optimization where an unrolled loop is reorganized such that a single physical loop iteration executes stage components from different logical iterations simultaneously (e.g., store from iteration `i-1`, compute for iteration `i`, load for iteration `i+1`).",
			"Contrast software pipelining with loop unrolling.",
			"Loop unrolling replicates loop bodies sequentially. Software pipelining interleaves stages of adjacent iterations in parallel, achieving continuous pipeline utilization with smaller code size expansion than massive unrolling."
		],
		[
			"Explain how instruction scheduling reduces control hazard stalls in RISC architectures.",
			"RISC architectures often feature branch delay slots. Instruction scheduling identifies valid instructions from before or inside a branch structure and moves them into branch delay slots, eliminating branch flush bubbles.",
			"Describe how a compiler identifies candidate instructions to fill branch delay slots.",
			"The compiler searches for instructions that meet three criteria: (1) Independent of the branch condition test, (2) Safe to execute regardless of whether the branch is taken or not taken, and (3) Free of destination register conflicts with surrounding code."
		],
		[
			"List three critical criteria a compiler evaluates when selecting an optimal loop unroll factor (e.g., 2x, 4x, 8x).",
			"Criteria evaluated: (1) Number of available physical registers, (2) Loop body size and L1 I-Cache capacity, and (3) Known loop bounds / iteration count divisibility.",
			"Explain what happens if a compiler selects an excessively large unroll factor beyond physical register availability.",
			"If the unroll factor is too large, the unrolled body requires more simultaneous temporary registers than the 32 physical registers available. The compiler is forced to spill variables to memory stack, introducing load/store stack overhead that degrades performance."
		],
		[
			"Define a basic block in compiler theory.",
			"A basic block is a sequence of straight-line code with exactly one entry point (no branch targets inside) and exactly one exit point (no branches except at the end).",
			"Outline the step-by-step DAG scheduling algorithm used within a basic block.",
			"Step-by-step algorithm: (1) Build DAG representing data dependencies, (2) Compute priority for each node (based on path latency to exit), (3) Maintain a 'Ready List' of instructions whose predecessors have completed, and (4) Repeatedly select and emit the highest-priority instruction from the Ready List, updating latencies."
		],
		[
			"Summarize how instruction scheduling and loop unrolling work together to maximize RISC performance.",
			"Loop unrolling expands basic block size, eliminates loop control overhead, and exposes independent operations across iterations. Instruction scheduling takes these unrolled operations and reorganizes them into delay gaps, completely filling load delay slots and execution unit latencies.",
			"Evaluate the net impact of these software optimizations on CPU Instructions Per Cycle (IPC).",
			"Together, loop unrolling and static instruction scheduling transform sparse, stall-heavy assembly code into dense, continuous instruction streams, pushing effective CPU throughput close to the ideal limit of 1.0 IPC on in-order RISC pipelines."
		]
	],
	"day-9-extra-1": [
		[
			"What is a fixed-length instruction encoding and what standard width is used across classic 32-bit RISC architectures?",
			"Fixed-length instruction encoding means every single machine instruction is represented by the exact same number of binary bits. The standard width across classic RISC architectures (MIPS, ARM32, SPARC, RISC-V) is strictly 32 bits (4 bytes).",
			"Explain why fixed-length encodings dramatically simplify the Instruction Fetch (IF) stage.",
			"Fixed-length encodings simplify Instruction Fetch (IF) because the Program Counter (PC) always increments by a constant value of 4 bytes (`PC = PC + 4`). The processor can fetch instructions continuously without decoding prior bytes to determine instruction boundaries."
		],
		[
			"How many distinct instruction formats exist in a typical RISC architecture (e.g., RISC-V)?",
			"A typical RISC architecture uses a very small set of instruction formats\u2014typically 4 to 6 basic formats (e.g., RISC-V uses R-type, I-type, S-type, B-type, U-type, J-type).",
			"Explain how restricting the number of instruction formats simplifies internal multiplexer hardware.",
			"Restricting instruction formats ensures that field extraction multiplexers throughout the CPU datapath require minimal input selection lines, routing instruction bits directly to register inputs, ALU control lines, and immediate generators without multi-level routing logic."
		],
		[
			"Describe the purpose and layout of an I-Type (Immediate) instruction format.",
			"I-Type instructions perform ALU operations with a register and an immediate constant (`rd = rs1 OP Immediate`) or execute Load memory instructions (`rd = Memory[rs1 + Immediate]`).",
			"Explain how I-Type formats encode immediate constants and load memory displacement offsets.",
			"RISC-V 32-bit I-Type Bit Field Breakdown: - Bits [31:20]: `imm[11:0]` (12-bit signed immediate constant / load offset) - Bits [19:15]: `rs1` (5-bit Source Register 1 address / base address) - Bits [14:12]: `funct3` (3-bit function code) - Bits [11:7]: `rd` (5-bit Destination Register address) - Bits [6:0]: `opcode` (7-bit primary Operation Code)"
		],
		[
			"Explain how B-Type (Branch) and J-Type (Jump) instruction formats encode target addresses.",
			"B-Type and J-Type formats encode signed immediate offset values representing displacement from the current PC. B-Type encodes conditional branch offsets; J-Type encodes long unconditional jump offsets (e.g., 20-bit offset).",
			"Define Program-Counter-Relative (PC-Relative) addressing and its advantages for relocatable code.",
			"PC-Relative addressing computes branch targets as `Target = PC + SignExtended(Immediate)`. This makes compiled code position-independent (relocatable): code can be loaded anywhere in main memory without re-linking branch target addresses."
		],
		[
			"Prove mathematically why 5 bits are required to specify a register in a 32-register processor.",
			"A binary bit field of length `b` can represent `2^b` distinct items. To address 32 unique physical registers (`R0` through `R31`), `2^b = 32`, which yields `b = log2(32) = 5` bits.",
			"Explain why RISC architectures standardizing on 32 general-purpose registers influenced 5-bit field sizes.",
			"Standardizing on 32 general-purpose registers provided ample register storage for compilers while requiring exactly 5 bits per register field. In a 3-register instruction, 15 total bits are used, leaving 17 bits in a 32-bit instruction for opcodes and immediate payloads."
		],
		[
			"Describe how x86 CISC variable-length instruction formats are decoded in hardware.",
			"x86 CISC instructions vary from 1 to 15 bytes. Decoders must read prefix bytes, primary opcodes, ModR/M bytes, SIB scale-index-base bytes, displacement fields, and immediate values sequentially through multi-stage decoding pipelines.",
			"Contrast x86 decoding complexity with RISC 32-bit fixed decoding.",
			"x86 decoders require massive silicon area, complex state machines, and multiple clock stages just to identify where an instruction ends. RISC fixed 32-bit formats decode all fields in parallel in a single clock cycle with minimal gate delay."
		],
		[
			"What does 'orthogonality' mean in instruction set architecture design?",
			"Orthogonality means instruction opcodes, addressing modes, and register selection fields are completely independent and uniform: any general-purpose register can be used with any opcode in any valid format.",
			"Provide examples of orthogonal design in RISC instruction formats.",
			"In RISC-V, register `x5` can serve as source or destination in an ADD, SUB, LOAD, STORE, or XOR instruction interchangeably. There are no specialized 'accumulator' or 'index' registers restricted to specific opcodes, simplifying compiler register mapping."
		],
		[
			"What is the Hardwired Zero Register (`R0` in MIPS/SPARC, `x0` in RISC-V)?",
			"The Hardwired Zero Register (`x0` or `R0`) is a physical register location that is hardwired to read binary zero (`0x00000000`) under all conditions; writes to `x0` are discarded by hardware.",
			"Demonstrate how reading from `x0` simplifies pseudoinstructions like register move, clear, and NOP.",
			"`x0` eliminates dedicated hardware opcodes by implementing common operations as pseudoinstructions: - Register Move (`MOV rd, rs`): `ADD rd, rs, x0` (Computes `rd = rs + 0`) - Clear Register (`CLR rd`): `ADD rd, x0, x0` (Computes `rd = 0 + 0`) - No Operation (`NOP`): `ADD x0, x0, x0` (Computes `0 = 0 + 0`, no state change)"
		],
		[
			"Describe the operations executed simultaneously within the Instruction Decode (ID) pipeline stage.",
			"During the ID stage, the processor simultaneously: (1) Decodes opcode bits to generate control signals, (2) Reads 5-bit register specifiers from the register file, (3) Sign-extends immediate field bits, and (4) Checks branch equality conditions.",
			"Explain why fixed instruction formats are essential to completing ID in one clock cycle.",
			"Fixed instruction formats place register fields and immediate bits in static locations, enabling multiplexers and sign-extension units to process instruction bit slices in parallel without waiting for opcode decoding."
		],
		[
			"Summarize the primary design principles of RISC instruction formats.",
			"RISC instruction formats feature fixed 32-bit lengths, fixed opcode locations, hardwired 5-bit register specifiers, triadic register operands, and a small set of uniform format structures (R, I, S, B, J).",
			"Evaluate how simple instruction formats enable high-frequency, deeply pipelined superscalar execution.",
			"By eliminating variable decoding state machines and enabling parallel register reads and immediate sign-extension, simple formats allow chip designers to shorten pipeline decode stages, achieve gigahertz clock frequencies, and build multi-issue superscalar cores that decode 4+ instructions per cycle."
		]
	],
	"day-9-extra-2": [
		[
			"Define a Delayed Branch in instruction pipelining architecture.",
			"A Delayed Branch is an architectural mechanism where a conditional or unconditional branch instruction does not take effect immediately; instead, the instruction physically located immediately following the branch is executed before the branch target jump occurs.",
			"Explain how execution flow proceeds when a delayed branch instruction is encountered.",
			"When a delayed branch is encountered, the processor fetches and executes the instruction in the delay slot regardless of whether the branch condition evaluates to Taken or Not-Taken. Only after executing the delay slot instruction does the Program Counter jump to the target address."
		],
		[
			"Explain the original architectural motivation for introducing delayed branches in early RISC processors.",
			"The motivation was to eliminate pipeline control hazard stalls. In a 5-stage pipeline, the branch outcome and target address are not resolved until the end of the ID or EX stage, leaving a 1-cycle pipeline gap.",
			"Describe how delayed branches prevented pipeline flushing stalls.",
			"Without delayed branches, the CPU would fetch an unwanted sequential instruction that had to be flushed (turned into a bubble), wasting a clock cycle. Delayed branches ensured the instruction fetched during the branch resolution cycle contained useful, executed work instead of a flushed bubble."
		],
		[
			"What is a NOOP (No Operation) instruction and why might a compiler insert a NOOP into a branch delay slot?",
			"A NOOP is an instruction that performs no operation and alters no CPU state. If a compiler cannot find an independent instruction to schedule into a branch delay slot, it must insert a NOOP to prevent unintended execution of subsequent code.",
			"Explain why inserting a NOOP degrades performance back to that of a non-delayed branch flush.",
			"Inserting a NOOP wastes a clock cycle executing useless work, yielding the exact same 1-cycle performance penalty as a pipeline flush bubble in a non-delayed branch processor."
		],
		[
			"List three code locations from which a compiler can select instructions to fill a branch delay slot.",
			"Selection locations: (1) From before the branch instruction, (2) From the target address of the branch, and (3) From the fall-through sequential path.",
			"Describe the safety constraints associated with pulling an instruction from before the branch versus from the target address.",
			"Constraints: - From Before Branch: Must be independent of branch test variables; executes regardless of outcome. - From Target Address: Must be safe to execute even if branch is Not-Taken, or require branch-annulment hardware protection."
		],
		[
			"Explain why branch delay slots do not scale effectively to modern deep pipelines (e.g., 12 to 20 stages).",
			"In deep pipelines, branch targets are resolved many stages late in the execution flow. The number of delay slots required equals `Branch_Resolution_Stage - 1`. Compilers cannot reliably find 10+ mutually independent instructions to fill long delay slots.",
			"Calculate the number of delay slots required if branch resolution occurs at Stage 10.",
			"If branch resolution occurs at Stage 10, the processor would require 9 consecutive branch delay slots (`10 - 1 = 9`). Compilers cannot fill 9 delay slots per branch, rendering delayed branching obsolete."
		],
		[
			"Trace the pipeline timing (IF, ID, EX, MEM, WB across Clock Cycles 1-6) for a Delayed Branch with a NOOP.",
			"Timing with NOOP: - CC1: Branch fetched (IF) - CC2: Branch decoded (ID), NOOP fetched (IF) - CC3: Branch target calculated (EX), NOOP decoded (ID), Target fetched (IF) - Result: CC2 delay slot executes useless NOOP (1 stall cycle).",
			"Trace the pipeline timing for an Optimized Delayed Branch with a reversed independent instruction.",
			"Timing with Optimized Instruction (`ADD` moved to delay slot): - CC1: Branch fetched (IF) - CC2: Branch decoded (ID), `ADD` fetched (IF) - CC3: Branch target calculated (EX), `ADD` decoded/executed (ID/EX), Target fetched (IF) - Result: `ADD` completes useful work in CC2/CC3, zero wasted cycles!"
		],
		[
			"Explain how processor hardware tracks instruction sequencing in a delayed branch pipeline using `PC` and `nPC`.",
			"Hardware maintains two registers: Program Counter (`PC`, current executing instruction) and Next Program Counter (`nPC`, instruction to fetch next). Normally, `nPC = PC + 4`.",
			"Trace `PC` and `nPC` values when executing a delayed branch at address 100 with target 200.",
			"Execution Trace: - Step 1 (Branch at 100): `PC = 100`, `nPC = 104` (Fetch Branch) - Step 2 (Delay slot at 104): `PC = 104`, `nPC = 200` (Fetch Delay slot instruction; branch target loaded into `nPC`) - Step 3 (Target at 200): `PC = 200`, `nPC = 204` (Control shifts to target address)"
		],
		[
			"Define a Precise Exception in computer architecture.",
			"A Precise Exception requires that when an exception occurs, all instructions prior to the faulting instruction have fully completed, and no instructions after the faulting instruction have altered CPU state.",
			"Explain why maintaining precise exceptions requires special hardware support when instructions inside delay slots fault.",
			"If an exception occurs in a delay slot, the branch instruction preceding it has already altered internal control pipeline state (loading `nPC` with branch target). Hardware must preserve branch state so that upon exception handler completion, re-executing the delay slot resumes the branch jump seamlessly."
		],
		[
			"State whether modern ISAs like ARM and RISC-V include architectural branch delay slots.",
			"Modern ISAs such as ARM32/ARM64 and RISC-V explicitly omit branch delay slots.",
			"Explain why modern ISA architects deliberately chose to omit branch delay slots in favor of dynamic branch prediction.",
			"Architects omitted branch delay slots because dynamic hardware branch predictors (like 2-bit saturating counters and Branch Target Buffers) achieve 95%+ prediction accuracy without polluting the ISA. Omitting delay slots keeps ISAs clean, backward-compatible across changing pipeline depths, and easy to scale to superscalar out-of-order cores."
		],
		[
			"Summarize the historical role of delayed branches in early RISC architecture design.",
			"Delayed branches were a brilliant software/hardware co-design innovation in early 5-stage RISC processors (1980s), transferring the burden of control hazard elimination from expensive hardware flushes to smart compiler instruction scheduling.",
			"Contrast historical static delayed branching with modern dynamic branch prediction strategies.",
			"Historical delayed branching exposed fixed 1-cycle pipeline hazards directly in assembly code, limiting scalability. Modern computer architecture relies on dynamic hardware branch prediction (BTB, gshare, TAGE) that predicts branch outcomes dynamically at runtime, decoupling ISA software specifications from microarchitectural pipeline implementation. ================================================================================ END OF DAY 9 STUDY GUIDE"
		]
	]
};
})(typeof window === "undefined" ? null : window);

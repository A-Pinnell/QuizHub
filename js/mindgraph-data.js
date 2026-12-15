(function (root, factory) {
	const api = factory(
		root?.questionBank?.CompArch?.finalExam,
		root?.QuizHubMindgraphMcqBanks,
		root?.QuizHubMindgraphDay7Written,
		root?.QuizHubMindgraphDay8Written,
		root?.QuizHubMindgraphDay9Written,
		root?.QuizHubMindgraphDay10Written,
		root?.QuizHubMindgraphDay11Written,
	);
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubMindgraphData = api;
})(
	typeof window === "undefined" ? null : window,
	function (
		computerArchitectureExamBank,
		mindgraphMcqBanks,
		day7WrittenQuestionBank,
		day8WrittenQuestionBank,
		day9WrittenQuestionBank,
		day10WrittenQuestionBank,
		day11WrittenQuestionBank,
	) {
	"use strict";

	const mc = (q, a, c, hint) => ({ q, a, c, hint });
	const written = (prompt, answer, keywords) => ({
		type: "written",
		prompt,
		answer,
		keywords,
	});
	const dayWrittenQuestionBanks = {
		"day-7": day7WrittenQuestionBank,
		"day-8": day8WrittenQuestionBank,
		"day-9": day9WrittenQuestionBank,
		"day-10": day10WrittenQuestionBank,
		"day-11": day11WrittenQuestionBank,
	};
	const writtenFromGuide = (prompt, answer) =>
		written(prompt, answer, [
			...new Set(answer.toLowerCase().match(/[a-z][a-z0-9-]{3,}/g) || []),
		]);

	const days = [
		{
			id: "day-7",
			day: 7,
			title: "Operating System Support",
			subtitle: "How software safely manages hardware",
			accent: "#6ee7ff",
			topics: [
				{
					id: "os-role",
					title: "OS Role & Services",
					summary: "Resource management, services, and the user/kernel boundary",
					questions: [
						mc(
							"What is the operating system's primary role?",
							[
								"Manage hardware resources and provide controlled services to programs",
								"Compile every application before it can run",
								"Replace the processor's instruction set",
								"Store all application source code permanently",
							],
							0,
							"Think about both convenience for applications and efficient use of hardware.",
						),
						mc(
							"Which operation is typically performed through a system call?",
							[
								"Adding two registers",
								"Requesting file I/O from the kernel",
								"Selecting a branch instruction",
								"Changing a cache line directly",
							],
							1,
							"Applications use a controlled boundary to request privileged services.",
						),
						mc(
							"Why does the OS restrict privileged instructions to kernel mode?",
							[
								"To make every program execute more slowly",
								"To prevent user programs from bypassing resource protection",
								"To eliminate the need for device drivers",
								"To make virtual addresses equal physical addresses",
							],
							1,
							"Privileged operations can affect the whole system.",
						),
					],
					advanced: written(
						"Explain how system calls, user mode, and kernel mode work together to let an application request a file operation without directly controlling the hardware.",
						"An application invokes a system call from user mode. The processor transitions to kernel mode, the OS validates the request and performs the privileged I/O operation, then returns a result and resumes the application.",
						["system call", "user mode", "kernel mode", "validate", "privileged", "return"],
					),
				},
				{
					id: "processes",
					title: "Processes & CPU Use",
					summary: "States, PCB data, scheduling, and context switching",
					questions: [
						mc(
							"What does a process control block (PCB) primarily contain?",
							[
								"Only the process's executable bytes",
								"State and execution information needed to manage and resume a process",
								"Only the process's user interface",
								"A copy of all physical memory",
							],
							1,
							"The PCB is the operating system's bookkeeping record for a process.",
						),
						mc(
							"Which event most directly requires a context switch?",
							[
								"The CPU changes from one process's execution state to another's",
								"A cache hit occurs",
								"A compiler generates an object file",
								"A page is translated by the TLB",
							],
							0,
							"Context switching saves one process's state and restores another's.",
						),
						mc(
							"Which scheduler operates at the finest time scale?",
							[
								"Long-term scheduler",
								"Medium-term scheduler",
								"Short-term scheduler",
								"File-system scheduler",
							],
							2,
							"The short-term scheduler chooses which ready process receives the CPU next.",
						),
					],
					advanced: written(
						"Compare long-term, medium-term, and short-term scheduling and describe the purpose of a context switch.",
						"Long-term scheduling controls which jobs enter the system, medium-term scheduling controls swapping or suspension, and short-term scheduling selects the next ready process for the CPU. A context switch saves the outgoing process state and restores the incoming process state.",
						["long-term", "medium-term", "short-term", "save", "restore", "cpu"],
					),
				},
				{
					id: "memory-management",
					title: "Virtual Memory & Paging",
					summary: "Logical addresses, page tables, faults, and the TLB",
					questions: [
						mc(
							"What is the main purpose of virtual memory?",
							[
								"Give programs an address space independent of physical RAM layout",
								"Remove all fragmentation",
								"Make the CPU execute without instructions",
								"Store the operating system on a disk",
							],
							0,
							"Virtual memory creates an abstraction between program addresses and physical frames.",
						),
						mc(
							"What happens when a referenced page is not resident in physical memory?",
							[
								"A page fault occurs and the OS loads the page",
								"The TLB permanently disables paging",
								"The logical address becomes a physical address",
								"All processes are terminated",
							],
							0,
							"A missing page triggers an exception that the OS handles.",
						),
						mc(
							"Why does a translation lookaside buffer (TLB) improve performance?",
							[
								"It caches recent virtual-to-physical translations",
								"It stores every instruction in a program",
								"It replaces the page table",
								"It prevents all page faults",
							],
							0,
							"Most memory references reuse a small set of recent translations.",
						),
					],
					advanced: written(
						"Trace a memory access through paging, including the TLB, page table, page fault, and physical frame.",
						"The CPU presents a logical address. The TLB is checked first; on a hit it supplies the physical frame. On a miss, the page table is consulted. If the page is resident, the translation is installed in the TLB; if it is not resident, a page fault causes the OS to load it and retry.",
						["tlb", "page table", "page fault", "frame", "load", "retry"],
					),
				},
				{
					id: "memory-performance",
					title: "Fragmentation & Thrashing",
					subtitle: "Why memory management can fail to scale",
					summary: "Memory waste, working sets, and performance collapse",
					questions: [
						mc(
							"What is fragmentation?",
							[
								"Unused memory that cannot be used effectively because it is divided or misplaced",
								"A cache miss caused by a branch",
								"A process waiting for I/O",
								"An instruction dependency",
							],
							0,
							"Fragmentation is a memory-layout problem, not a CPU hazard.",
						),
						mc(
							"What most accurately describes thrashing?",
							[
								"The system spends more time paging than doing useful work",
								"A processor executes one instruction per cycle",
								"A process has no memory pages",
								"A TLB contains too many translations",
							],
							0,
							"Thrashing occurs when paging overhead overwhelms useful execution.",
						),
						mc(
							"Which action can reduce thrashing?",
							[
								"Reduce the number of active processes or increase available memory",
								"Disable page tables",
								"Make every page frame smaller than a byte",
								"Remove all interrupts",
							],
							0,
							"Thrashing reflects an overloaded working-set demand.",
						),
					],
					advanced: written(
						"Explain why a system can suffer severe performance loss when its working sets no longer fit in physical memory.",
						"Processes repeatedly fault because their required pages are displaced before reuse. The OS spends most of its time servicing page faults and swapping pages, so little CPU time remains for useful computation.",
						["working set", "page faults", "displaced", "swapping", "useful work"],
					),
				},
			],
		},
		{
			id: "day-8",
			day: 8,
			title: "Instruction Pipelining",
			subtitle: "Overlapping work without overlapping mistakes",
			accent: "#a78bfa",
			topics: [
				{
					id: "pipeline-basics",
					title: "Pipeline Stages",
					summary: "Fetch, decode, execute, memory, and write-back",
					questions: [
						mc(
							"What does instruction pipelining improve?",
							[
								"Instruction throughput by overlapping stages",
								"The latency of every individual instruction",
								"Instruction-set complexity",
								"Memory capacity",
							],
							0,
							"Multiple instructions occupy different stages at the same time.",
						),
						mc(
							"Which sequence is a common five-stage pipeline?",
							[
								"Fetch, decode, execute, memory, write-back",
								"Compile, link, load, execute, print",
								"Allocate, page, swap, restore, terminate",
								"Issue, rename, retire, cache, branch",
							],
							0,
							"Recall the classic RISC pipeline stages.",
						),
						mc(
							"In an ideal pipeline, what is the maximum steady-state throughput?",
							[
								"One instruction completed per cycle",
								"One instruction completed per pipeline stage",
								"One instruction completed per program",
								"No instructions complete while the pipeline fills",
							],
							0,
							"With one instruction advancing per stage each cycle, one completes each cycle.",
						),
					],
					advanced: written(
						"Describe a five-stage pipeline and explain why pipelining improves throughput even though one instruction still passes through every stage.",
						"Instructions move through fetch, decode, execute, memory, and write-back. Each stage works on a different instruction in the same cycle, so after the pipeline fills one instruction can complete per cycle even though an individual instruction still has the same number of stage latencies.",
						["fetch", "decode", "execute", "memory", "write-back", "overlap", "throughput"],
					),
				},
				{
					id: "pipeline-hazards",
					title: "Pipeline Hazards",
					summary: "Structural, data, and control hazards",
					questions: [
						mc(
							"What causes a structural hazard?",
							[
								"Two instructions need the same hardware resource at the same time",
								"An instruction depends on a previous result",
								"A branch changes the next instruction address",
								"A cache block is invalidated",
							],
							0,
							"Structural hazards are resource conflicts.",
						),
						mc(
							"What causes a data hazard?",
							[
								"An instruction needs data produced by an earlier instruction",
								"Two instructions need the same functional unit",
								"A branch is predicted incorrectly",
								"An instruction cache misses",
							],
							0,
							"Data hazards are caused by producer-consumer dependencies.",
						),
						mc(
							"What causes a control hazard?",
							[
								"The outcome or target of a branch is not known soon enough",
								"Two instructions share a register",
								"A load and store use the same address",
								"A decoder has insufficient bandwidth",
							],
							0,
							"Control hazards concern which instruction should execute next.",
						),
					],
					advanced: written(
						"Distinguish structural, data, and control hazards and give one mitigation for each.",
						"Structural hazards are resource conflicts and can be mitigated with duplicated resources or scheduling. Data hazards are operand dependencies and can be mitigated with forwarding or stalling. Control hazards are uncertain branch paths and can be mitigated with branch prediction and speculative execution.",
						["structural", "resource", "data", "forwarding", "stall", "control", "prediction"],
					),
				},
				{
					id: "dependencies",
					title: "Dependencies & Forwarding",
					summary: "RAW, WAR, WAW, stalls, and bypass paths",
					questions: [
						mc(
							"Which dependency is a true data dependency?",
							[
								"RAW",
								"WAR",
								"WAW",
								"RMW",
							],
							0,
							"Read-after-write requires a value that has not yet been produced.",
						),
						mc(
							"What does forwarding do?",
							[
								"Routes a newly produced result directly to a dependent instruction",
								"Moves a branch instruction to the front",
								"Replaces the cache with a register file",
								"Deletes a data dependency",
							],
							0,
							"Forwarding bypasses the write-back stage when a result is available earlier.",
						),
						mc(
							"When may a pipeline still need a stall despite forwarding?",
							[
								"When a load result is not available before the dependent instruction needs it",
								"When a branch is always taken",
								"When there are no dependencies",
								"When the pipeline is empty",
							],
							0,
							"A load-use hazard needs a cycle because the load result is produced later.",
						),
					],
					advanced: written(
						"Explain RAW, WAR, and WAW dependencies and compare forwarding with stalling.",
						"RAW is a true dependency where an instruction reads a value before an earlier instruction writes it. WAR and WAW are name dependencies caused by reused registers. Forwarding supplies a produced value early, while stalling pauses an instruction when the required value cannot be made available in time.",
						["raw", "war", "waw", "forward", "stall", "dependency"],
					),
				},
				{
					id: "branch-ilp",
					title: "Branch Prediction & ILP",
					summary: "Predicting control flow and exploiting independent work",
					questions: [
						mc(
							"What is the main purpose of branch prediction?",
							[
								"Reduce control-hazard stalls by guessing the next path",
								"Eliminate all cache misses",
								"Convert every branch to a load",
								"Increase register count",
							],
							0,
							"Prediction lets the pipeline continue before a branch outcome is known.",
						),
						mc(
							"What is instruction-level parallelism?",
							[
								"Executing independent instructions concurrently within a program",
								"Running one process per processor",
								"Duplicating the entire operating system",
								"Using only one pipeline stage",
							],
							0,
							"ILP is found inside a single instruction stream.",
						),
						mc(
							"Which condition limits pipeline ILP?",
							[
								"Dependencies, resource conflicts, and branch mispredictions",
								"Using a fixed instruction length",
								"Keeping registers in the CPU",
								"Using a five-stage pipeline",
							],
							0,
							"These conditions prevent instructions from proceeding independently.",
						),
					],
					advanced: written(
						"Explain how branch prediction supports instruction-level parallelism and why a misprediction can still cause a performance penalty.",
						"Prediction lets the processor fetch and execute instructions along an expected path, exposing ILP while a branch is unresolved. A misprediction causes incorrectly executed work to be discarded and the pipeline to restart on the correct path, creating a penalty.",
						["prediction", "fetch", "execute", "ilp", "discard", "restart", "penalty"],
					),
				},
			],
		},
		{
			id: "day-9",
			day: 9,
			title: "Reduced Instruction Set Computers",
			subtitle: "Simple instructions, rich registers, and compiler help",
			accent: "#f59e0b",
			topics: [
				{
					id: "risc-cisc",
					title: "RISC vs CISC",
					summary: "Design motivation and modern hybrid reality",
					questions: [
						mc(
							"What is a central RISC design goal?",
							[
								"Simple regular instructions that execute efficiently in a pipeline",
								"One instruction for every possible operation",
								"Variable-length instructions with complex addressing",
								"Eliminating all compiler involvement",
							],
							0,
							"RISC favors simplicity and regularity.",
						),
						mc(
							"Which statement best reflects modern RISC/CISC comparisons?",
							[
								"Modern processors combine techniques from both traditions",
								"Every RISC processor is automatically faster than every CISC processor",
								"CISC processors cannot be pipelined",
								"Instruction-set style alone determines performance",
							],
							0,
							"Implementation, compiler, and workload also matter.",
						),
						mc(
							"What is a typical CISC characteristic?",
							[
								"Complex instructions that can perform several operations",
								"A strictly load/store architecture",
								"Only fixed-length instructions",
								"A large register file with no memory operations",
							],
							0,
							"CISC historically emphasized powerful instructions and addressing modes.",
						),
					],
					advanced: written(
						"Explain the motivation for RISC and why the simple RISC-versus-CISC label does not fully explain modern processor performance.",
						"RISC seeks simple, regular instructions that decode predictably and fit efficient pipelines. Modern processors combine RISC-like execution and CISC-like instruction decoding or compatibility, while compiler quality, implementation, memory hierarchy, and workload strongly influence performance.",
						["simple", "regular", "pipeline", "combine", "compiler", "implementation", "workload"],
					),
				},
				{
					id: "load-store",
					title: "Load/Store Architecture",
					summary: "Registers as the normal arithmetic workspace",
					questions: [
						mc(
							"In a load/store architecture, where do arithmetic operations normally occur?",
							[
								"Between registers",
								"Directly between memory operands",
								"Only in the instruction cache",
								"Only after a branch",
							],
							0,
							"Loads bring data to registers; arithmetic uses those registers.",
						),
						mc(
							"What is the purpose of a load instruction?",
							[
								"Copy a value from memory into a register",
								"Store a register into memory",
								"Branch to a label",
								"Change the instruction cache",
							],
							0,
							"Load moves memory data inward.",
						),
						mc(
							"Why can register-to-register operations help performance?",
							[
								"They avoid repeated slow memory accesses",
								"They eliminate every cache miss",
								"They make all addresses physical",
								"They remove the need for a compiler",
							],
							0,
							"Registers are close to the processor and faster to access.",
						),
					],
					advanced: written(
						"Describe a load/store architecture and explain the role of register-to-register arithmetic.",
						"Only load and store instructions access memory. Data is loaded into registers, arithmetic and logic operate on register operands, and stores return results to memory. This regular separation simplifies decoding and keeps frequent operations near the processor.",
						["load", "store", "register", "arithmetic", "memory", "decode"],
					),
				},
				{
					id: "register-compiler",
					title: "Registers & Compiler Optimization",
					summary: "Allocation, graph coloring, and local variables",
					questions: [
						mc(
							"What is register allocation?",
							[
								"Assigning frequently used program values to registers",
								"Assigning every variable to disk",
								"Choosing a cache replacement policy",
								"Mapping virtual pages to frames",
							],
							0,
							"The compiler chooses which values should remain in limited registers.",
						),
						mc(
							"What does graph coloring model in register allocation?",
													[
								"Assigning registers so simultaneously live values do not conflict",
								"Coloring pixels in a graphics pipeline",
								"Selecting branch outcomes",
								"Ordering memory pages",
							],
							0,
							"Interference edges represent values that cannot share a register.",
						),
						mc(
							"Why are general-purpose registers useful for local variables?",
							[
								"They provide fast reusable storage close to the processor",
								"They permanently store all program data",
								"They make virtual memory unnecessary",
								"They replace the instruction decoder",
							],
							0,
							"Local values can be kept close to execution.",
						),
					],
					advanced: written(
						"Explain how register allocation and graph coloring help a compiler reduce memory accesses.",
						"The compiler identifies values that are live at the same time and assigns them to registers without conflicts. A graph-coloring model represents live-value interference as edges. Keeping frequently used values in registers reduces loads and stores.",
						["live", "register", "interference", "graph", "color", "loads", "stores"],
					),
				},
				{
					id: "risc-pipeline",
					title: "Scheduling & Loop Unrolling",
					summary: "Compiler techniques for pipeline-friendly code",
					questions: [
						mc(
							"What is instruction scheduling?",
							[
								"Reordering independent instructions to reduce stalls",
								"Selecting the next process in the OS",
								"Allocating disk blocks",
								"Predicting page faults",
							],
							0,
							"Scheduling tries to keep the pipeline busy.",
						),
						mc(
							"What is loop unrolling?",
							[
								"Repeating loop work in the body to reduce branch overhead",
								"Removing every branch from a program",
								"Making each loop iteration slower",
								"Moving loop variables to disk",
							],
							0,
							"Several iterations are combined into a larger loop body.",
						),
						mc(
							"What is a possible disadvantage of loop unrolling?",
							[
								"Larger code size and possibly worse instruction-cache use",
								"More page faults in every program",
								"Elimination of all dependencies",
								"Fewer registers than the original",
							],
							0,
							"Unrolling trades branch reduction for code growth.",
						),
					],
					advanced: written(
						"Compare instruction scheduling and loop unrolling as compiler optimizations for a pipelined processor.",
						"Scheduling reorders independent instructions to hide latency and reduce stalls. Loop unrolling expands the loop body to execute several iterations with fewer branch and control operations. It can improve pipeline utilization but increases code size and may pressure the instruction cache.",
						["schedule", "independent", "stalls", "unroll", "branch", "code size", "cache"],
					),
				},
			],
		},
		{
			id: "day-10",
			day: 10,
			title: "Parallel Processing",
			subtitle: "Multiple processors, shared state, and scalability",
			accent: "#34d399",
			topics: [
				{
					id: "flynn",
					title: "Flynn's Taxonomy",
					summary: "SISD, SIMD, MISD, and MIMD",
					questions: [
						mc(
							"What does SIMD mean?",
							[
								"One instruction stream operates on multiple data streams",
								"Multiple instruction streams operate on one data stream",
								"One instruction stream operates on one data stream",
								"Multiple instruction streams operate on multiple data streams",
							],
							0,
							"Use the first letter of each part: single instruction, multiple data.",
						),
						mc(
							"Which class describes a typical multicore processor running independent threads?",
							[
								"MIMD",
								"SISD",
								"SIMD",
								"MISD",
							],
							0,
							"Different cores can execute different instructions on different data.",
						),
						mc(
							"Which class describes a traditional scalar processor?",
							[
								"SISD",
								"SIMD",
								"MISD",
								"MIMD",
							],
							0,
							"One instruction stream and one data stream.",
						),
					],
					advanced: written(
						"Classify SISD, SIMD, MISD, and MIMD and give one practical example or use for each.",
						"SISD has one instruction and one data stream, like a traditional scalar processor. SIMD applies one instruction to many data elements, as in vector operations. MISD has multiple instruction streams on one data stream and is rare. MIMD has multiple instruction and data streams, as in multicore processors.",
						["sisd", "simd", "misd", "mimd", "instruction", "data"],
					),
				},
				{
					id: "multiprocessor-org",
					title: "SMP, NUMA & Clusters",
					summary: "Shared memory, nonuniform access, and distributed systems",
					questions: [
						mc(
							"What distinguishes an SMP system?",
							[
								"Multiple processors share memory with relatively uniform access",
								"Each processor has no shared address space",
								"Every processor owns a separate operating system",
								"Processors communicate only by file transfer",
							],
							0,
							"SMP uses shared memory and symmetric access.",
						),
						mc(
							"What is the defining feature of NUMA?",
							[
								"Memory access time depends on which node owns the memory",
								"Every memory access has identical latency",
								"No processor can access shared memory",
								"All memory is on one bus",
							],
							0,
							"NUMA means nonuniform memory access.",
						),
						mc(
							"How does a cluster differ from a shared-memory multiprocessor?",
							[
								"Independent computers communicate through a network",
								"All processors share one physical memory",
								"Only one operating system exists",
								"Every processor uses the same cache",
							],
							0,
							"Clusters are distributed-memory systems.",
						),
					],
					advanced: written(
						"Compare SMP, NUMA, and a distributed-memory cluster in terms of memory organization, access latency, and communication.",
						"SMP processors share memory with relatively uniform access. NUMA shares a system address space but local memory is faster than remote memory. A cluster contains independent computers with private memories that communicate through a network, so explicit message passing or distributed software is needed.",
						["smp", "numa", "cluster", "shared", "local", "remote", "network"],
					),
				},
				{
					id: "cache-coherence",
					title: "Cache Coherence",
					summary: "MESI states and consistent shared data",
					questions: [
						mc(
							"Why is cache coherence necessary?",
							[
								"Multiple caches can hold copies of the same shared data",
								"Every cache has a different page size",
								"Registers are not visible to the OS",
								"Virtual memory uses no physical addresses",
							],
							0,
							"Processors must not observe conflicting values.",
						),
						mc(
							"What does the MESI protocol track?",
							[
								"Modified, Exclusive, Shared, and Invalid cache-line states",
								"Memory, Execution, Storage, and Input states",
								"Main, Extended, System, and Interrupt modes",
								"Multiply, Encode, Shift, and Increment operations",
							],
							0,
							"MESI is a cache coherence state protocol.",
						),
						mc(
							"What happens when a processor writes a shared cache line?",
							[
								"It invalidates or updates other copies before proceeding",
								"It always discards the whole address space",
								"It converts the line to a page table",
								"It stops every other processor permanently",
							],
							0,
							"Coherence keeps other copies from becoming stale.",
						),
					],
					advanced: written(
						"Explain the purpose of cache coherence and how MESI states help maintain a consistent view of shared memory.",
						"Multiple caches may contain copies of a shared line. MESI tracks whether a line is Modified, Exclusive, Shared, or Invalid. Coherence messages invalidate stale copies or update ownership so processors do not read conflicting values.",
						["modified", "exclusive", "shared", "invalid", "invalidate", "consistent"],
					),
				},
				{
					id: "threads-scalability",
					title: "Threads & Scalability",
					summary: "SMT, multicore design, and limits to speedup",
					questions: [
						mc(
							"What is the key difference between a process and a thread?",
							[
								"Threads share an address space and resources within a process",
								"Threads always have separate address spaces",
								"Processes cannot contain multiple threads",
								"Threads are only used for I/O",
							],
							0,
							"Threads are lighter-weight execution units inside a process.",
						),
						mc(
							"What does simultaneous multithreading (SMT) exploit?",
							[
								"Idle execution resources by running multiple threads on one core",
								"Only one thread per physical core",
								"Separate physical processors for every instruction",
								"Disk bandwidth for arithmetic",
							],
							0,
							"SMT lets multiple hardware contexts share execution units.",
						),
						mc(
							"Which factor most directly limits parallel speedup?",
							[
								"Serial work, synchronization, and communication overhead",
								"The number of cache lines in a single core",
								"Whether the instruction set is fixed-width",
								"Using a page table",
							],
							0,
							"Amdahl's law and coordination costs limit scaling.",
						),
					],
					advanced: written(
						"Explain why doubling processors does not necessarily double performance and compare SMT with a chip multiprocessor.",
						"Serial work, synchronization, communication, memory contention, and load imbalance limit speedup. SMT runs multiple threads on one core by sharing execution resources, while a chip multiprocessor has multiple physical cores with separate execution resources and often a shared cache hierarchy.",
						["serial", "synchronization", "communication", "smt", "core", "shared"],
					),
				},
			],
		},
		{
			id: "day-11",
			day: 11,
			title: "Superscalar & ILP",
			subtitle: "Issue width, ordering, and speculative execution",
			accent: "#fb7185",
			topics: [
				{
					id: "superscalar",
					title: "Superscalar Processing",
					summary: "Multiple independent instructions per cycle",
					questions: [
						mc(
							"What defines superscalar execution?",
							[
								"Multiple instructions are issued and executed in the same cycle",
								"One instruction is divided into more pipeline stages",
								"Every instruction executes twice",
								"A processor has only one execution unit",
							],
							0,
							"Superscalar adds issue width; superpipelining adds stage depth.",
						),
						mc(
							"Which is the main goal of superscalar processing?",
							[
								"Increase instruction throughput without relying only on clock speed",
								"Eliminate all dependencies",
								"Reduce the instruction set to one instruction",
								"Replace the memory hierarchy",
							],
							0,
							"More useful work can be done in a cycle.",
						),
						mc(
							"Why does issue width not guarantee achieved performance?",
							[
								"Dependencies, resource conflicts, and branch mispredictions limit usable parallelism",
								"Wide issue always creates extra cache hits",
								"Every instruction is independent",
								"Registers eliminate all hazards",
							],
							0,
							"Actual ILP is constrained by program behavior.",
						),
					],
					advanced: written(
						"Distinguish superscalar processing from superpipelining and explain why issue width may exceed achieved instructions per cycle.",
						"Superscalar processors issue multiple instructions per cycle through several execution units. Superpipelining divides a cycle into finer stages and may issue one instruction per shorter cycle. Dependencies, resource conflicts, branch misprediction, and limited available ILP can prevent a wide issue design from reaching its theoretical throughput.",
						["superscalar", "multiple", "issue", "superpipeline", "dependencies", "misprediction", "throughput"],
					),
				},
				{
					id: "ilp-dependencies",
					title: "ILP & Dependencies",
					summary: "The limits of independent instruction execution",
					questions: [
						mc(
							"What is instruction-level parallelism?",
							[
								"The amount of independent work available within an instruction stream",
								"The number of processes in the OS",
								"The number of cache levels",
								"The size of virtual memory",
							],
							0,
							"ILP is about independent instructions in one program.",
						),
						mc(
							"Which dependency prevents an instruction from using a value until an earlier write completes?",
							[
								"RAW",
								"WAR",
								"WAW",
								"RMW",
							],
							0,
							"Read-after-write is a true dependency.",
						),
						mc(
							"Why are WAR and WAW called name dependencies?",
							[
								"They arise from reuse of a register name rather than a value dependency",
								"They require a cache miss",
								"They only occur across processes",
								"They are caused by branch targets",
							],
							0,
							"Register renaming can remove these name conflicts.",
						),
					],
					advanced: written(
						"Explain the difference between true data dependencies and name dependencies in a superscalar processor.",
						"A RAW dependency is a true data dependency because an instruction needs a value produced by an earlier instruction. WAR and WAW dependencies arise because instructions reuse the same register name even though their values are different. Register renaming can eliminate WAR and WAW conflicts without changing true RAW dependencies.",
						["raw", "true", "war", "waw", "register name", "renaming"],
					),
				},
				{
					id: "ooo-renaming",
					title: "Out-of-Order Execution",
					summary: "Register renaming, reorder buffers, and precise results",
					questions: [
						mc(
							"What is the purpose of register renaming?",
							[
								"Remove WAR and WAW name dependencies by giving writes unique physical registers",
								"Rename every instruction to a branch",
								"Move registers into main memory",
								"Replace all cache entries",
							],
							0,
							"Renaming separates physical storage from architectural register names.",
						),
						mc(
							"Why may instructions execute out of order?",
							[
								"An independent instruction can proceed while an earlier one waits",
								"Every instruction has the same dependency",
								"The reorder buffer removes all data",
								"Branches are never resolved",
							],
							0,
							"Out-of-order execution fills issue slots with ready instructions.",
						),
						mc(
							"What does a reorder buffer help preserve?",
							[
								"Architectural order and correct exception/commit behavior",
								"Only the cache's replacement order",
								"Memory page allocation",
								"A fixed instruction-set encoding",
							],
							0,
							"Results may complete out of order but retire in program order.",
						),
					],
					advanced: written(
						"Describe how register renaming and a reorder buffer allow out-of-order execution while preserving correct program semantics.",
						"Register renaming maps architectural register names to unique physical registers, removing WAR and WAW conflicts. Instructions execute when their operands are ready, while a reorder buffer tracks them and commits results in original program order so exceptions and architectural state remain correct.",
						["renaming", "physical registers", "ready", "reorder buffer", "commit", "program order"],
					),
				},
				{
					id: "speculation",
					title: "Branch Prediction & Speculation",
					summary: "Guessing future control flow and recovering safely",
					questions: [
						mc(
							"What is speculative execution?",
							[
								"Executing instructions along a predicted path before the branch is resolved",
								"Executing only instructions that have already committed",
								"Skipping all branch instructions",
								"Running instructions without registers",
							],
							0,
							"Speculation uses a prediction to proceed early.",
						),
						mc(
							"What must happen after a branch misprediction?",
							[
								"Discard speculative state and restart at the correct path",
								"Commit every speculative result",
								"Reset the entire system",
								"Ignore the branch permanently",
							],
							0,
							"Recovery rolls back incorrect speculative work.",
						),
						mc(
							"Which is a benefit of accurate branch prediction?",
							[
								"More useful instructions can be issued before control flow is resolved",
								"Every data dependency disappears",
								"Cache coherence becomes unnecessary",
								"All memory accesses become local",
							],
							0,
							"Prediction keeps the front end supplied with work.",
						),
					],
					advanced: written(
						"Explain how branch prediction and speculative execution increase ILP, and describe the recovery required after a misprediction.",
						"Branch prediction supplies a likely control-flow path so the processor can fetch, issue, and execute instructions before the branch is resolved. If the prediction is wrong, speculative results and state are discarded, architectural state is restored, and execution resumes at the correct target.",
						["branch prediction", "speculative", "fetch", "issue", "discard", "restore", "target"],
					),
				},
			],
		},
	];

	const authoredFinalQuestions = [
		{
			type: "multiple-choice",
			prompt: "A process repeatedly faults and spends most of its CPU time paging. Which diagnosis is most appropriate?",
			a: ["Thrashing", "A structural hazard", "A cache-coherence violation", "A WAR dependency"],
			c: 0,
			hint: "The system is doing more paging than useful work.",
		},
		{
			type: "multiple-choice",
			prompt: "Which change most directly improves a pipeline's throughput when a load result is needed by the next instruction?",
			a: ["Forwarding the load result when available", "Adding a longer branch delay slot", "Increasing page size", "Changing SMP to a cluster"],
			c: 0,
			hint: "The problem is a load-use data hazard.",
		},
		{
			type: "multiple-choice",
			prompt: "A processor has multiple cores and a shared address space, but memory attached to another node is slower. Which organization is this?",
			a: ["NUMA", "SISD", "A cluster", "A pure SIMD array"],
			c: 0,
			hint: "The access time depends on the memory's location.",
		},
		{
			type: "multiple-choice",
			prompt: "Why can a wide superscalar processor still achieve fewer instructions per cycle than its issue width?",
			a: ["Dependencies and resource conflicts limit available parallel instructions", "A wide processor cannot have a reorder buffer", "Registers are always shared by every instruction", "Pipelining always removes ILP"],
			c: 0,
			hint: "Think about the workload, not just the hardware's maximum.",
		},
		{
			type: "written",
			prompt: "Compare a load/store RISC design with a CISC design that permits memory operands in arithmetic instructions.",
			answer: "A load/store design separates memory access into load and store instructions and performs arithmetic on registers, producing regular instructions and a pipeline-friendly format. A CISC design can encode memory operands in complex arithmetic instructions, potentially reducing instruction count but making decoding and execution less uniform.",
			keywords: ["load", "store", "register", "memory operand", "complex", "decode", "regular"],
		},
		{
			type: "written",
			prompt: "Explain how a TLB, page table, page fault, and physical frame work together during a virtual-memory access.",
			answer: "The TLB first caches recent translations. A miss consults the page table; if the page is resident, the mapping is installed in the TLB and the physical frame is used. If it is not resident, a page fault causes the OS to load the page and retry.",
			keywords: ["tlb", "page table", "page fault", "physical frame", "load", "retry"],
		},
		{
			type: "multi-part",
			prompt: "A processor executes I1: R1 = R2 + R3; I2: R4 = R1 + R5; I3: R6 = R7 + R8.",
			parts: [
				{
					type: "multiple-choice",
					prompt: "Which dependency exists between I1 and I2?",
					options: ["RAW", "WAR", "WAW", "No dependency"],
					correctIndex: 0,
					hint: "I2 reads R1 after I1 writes R1.",
				},
				{
					type: "written",
					prompt: "Explain how forwarding or a stall handles this dependency.",
					answer: "Forwarding can pass I1's result directly to I2 when it becomes available. If the value is not available in time, the pipeline stalls I2 until the result is ready.",
					keywords: ["forward", "result", "stall", "ready"],
				},
			],
		},
		{
			type: "multi-part",
			prompt: "A parallel application has 20% serial work and runs on eight processors.",
			parts: [
				{
					type: "multiple-choice",
					prompt: "Which fundamental limit most strongly constrains the maximum speedup?",
					options: ["The serial fraction", "The number of cache states", "The page-table depth", "The branch prediction table"],
					correctIndex: 0,
					hint: "Amdahl's law focuses on work that cannot run in parallel.",
				},
				{
					type: "written",
					prompt: "Name two additional factors that can make actual speedup lower than the theoretical limit.",
					answer: "Synchronization overhead, communication or data-transfer delay, memory contention, and load imbalance can reduce actual speedup.",
					keywords: ["synchronization", "communication", "memory", "contention", "load imbalance"],
				},
			],
		},
		{
			type: "multi-part",
			prompt: "A superscalar core predicts a branch as taken and executes instructions along that path.",
			parts: [
				{
					type: "multiple-choice",
					prompt: "What happens if the prediction is incorrect?",
					options: [
						"Speculative work is discarded and execution restarts at the correct path",
						"All speculative results are committed",
						"The branch becomes a permanent NOP",
						"The reorder buffer is disabled forever",
					],
					correctIndex: 0,
					hint: "Speculation must be reversible.",
				},
				{
					type: "written",
					prompt: "Explain how this speculation can improve performance while preserving correct results.",
					answer: "Accurate predictions keep the processor supplied with useful instructions and expose ILP before the branch resolves. The reorder buffer commits only correct-path results, and a misprediction rolls back speculative state.",
					keywords: ["prediction", "ilp", "reorder buffer", "commit", "rollback", "correct"],
				},
			],
		},
		{
			type: "written",
			prompt: "Compare MESI cache coherence with NUMA memory organization. Explain what problem each one addresses.",
			answer: "MESI addresses consistency when multiple caches hold copies of shared data by tracking modified, exclusive, shared, and invalid states. NUMA addresses placement and access latency in a shared-memory system where memory is local to some nodes and remote to others.",
			keywords: ["mesi", "coherence", "copies", "numa", "local", "remote", "latency"],
		},
	];

	const extraTopicSpecs = {
		"day-7": [
			["OS Protection & Interrupts", "Privileged instructions, timers, interrupts, and controlled hardware access"],
			["Virtual Machines & Containers", "Hypervisors, VM isolation, containers, and shared host kernels"],
		],
		"day-8": [
			["Pipeline Timing Diagrams", "Cycles, stage occupancy, throughput, and pipeline fill/drain"],
			["Pipeline Performance", "Ideal speedup, stalls, clock timing, and real pipeline efficiency"],
		],
		"day-9": [
			["RISC Instruction Formats", "Regular encodings, fixed formats, decoding, and instruction simplicity"],
			["Delayed Branches", "Branch delay slots, scheduling, and control-flow cleanup"],
		],
		"day-10": [
			["Modern Multicore Organization", "Private caches, shared caches, memory controllers, interconnects, and chiplets"],
			["Parallel OS Challenges", "Scheduling, synchronization, load balancing, memory, and fault tolerance"],
		],
		"day-11": [
			["Issue Width & Execution Units", "Dispatch, issue slots, functional-unit availability, and throughput limits"],
			["Precise Exceptions", "Commit ordering, speculative state, rollback, and architectural correctness"],
		],
	};

	const extraTopicWrittenPrompts = {
		"day-7-extra-1": written(
			"An application requests file I/O while a timer interrupt occurs. Explain how privilege levels and interrupts keep the OS in control.",
			"Applications request services through system calls from user mode. The processor enters kernel mode for privileged work, and an interrupt transfers control to an OS handler. The OS can save execution state, service the event, and safely resume or schedule a process.",
			["user mode", "kernel mode", "system call", "interrupt", "handler", "save", "resume"],
		),
		"day-7-extra-2": written(
			"Compare how a virtual machine and a container isolate an application, including what each shares with the host.",
			"A hypervisor presents virtual hardware and isolates virtual machines, which can run separate guest operating systems. Containers isolate applications while sharing the host operating-system kernel, so they are typically lighter but rely on that shared kernel boundary.",
			["hypervisor", "virtual hardware", "guest", "isolate", "container", "shared", "kernel"],
		),
		"day-8-extra-1": written(
			"Read a pipeline timing diagram to explain stage occupancy, a stall, and when steady-state throughput begins.",
			"A timing diagram places each instruction in its pipeline stage for each clock cycle. Instructions overlap diagonally; a stall inserts a bubble and delays dependent work. Throughput approaches one completion per cycle only after the pipeline fills and when hazards do not force stalls.",
			["stage", "cycle", "overlap", "stall", "bubble", "throughput", "fills"],
		),
		"day-8-extra-2": written(
			"Explain why an ideal five-stage pipeline does not guarantee a five-times speedup on a real program.",
			"Ideal speedup assumes balanced stages and no stalls. Real execution includes pipeline fill and drain, unequal stage delays, data and structural hazards, and branch penalties; these reduce the gain, so the number of stages is not a guaranteed speedup.",
			"ideal speedup balanced stages stalls fill drain hazards branch penalties".split(" "),
		),
		"day-9-extra-1": written(
			"Explain how regular RISC instruction formats help decoding and pipelining, and identify a tradeoff of the design.",
			"Relatively simple and regular instruction formats make decoding more predictable and support pipeline-friendly execution. RISC also separates memory access into load/store instructions and keeps arithmetic on registers; the tradeoff is that a task may require more individual instructions than a complex instruction encoding.",
			["regular", "decode", "pipeline", "load", "store", "register", "instructions"],
		),
		"day-9-extra-2": written(
			"Explain how a compiler can use a branch delay slot and what happens when no useful instruction can be placed there.",
			"A delayed-branch design executes the instruction in the branch delay slot before transferring control. The compiler can schedule a safe, useful instruction into the slot to reduce wasted work; if none is available, the slot may be filled with a no-op, adding overhead and making scheduling more complex.",
			["delay slot", "branch", "compiler", "schedule", "useful", "no-op", "overhead"],
		),
		"day-10-extra-1": written(
			"Describe how cores, cache levels, memory controllers, and interconnects cooperate in a modern multicore processor.",
			"Multiple cores execute work in parallel and use private and shared cache levels to keep data close. Memory controllers connect the cache hierarchy to memory, while high-speed interconnects move data among cores, caches, and controllers. Chiplets combine dies in one package, balancing performance, power, cost, and scalability.",
			["cores", "private", "shared", "cache", "memory controller", "interconnect", "chiplets"],
		),
		"day-10-extra-2": written(
			"A parallel workload slows down as more threads are added. Explain OS responsibilities that can address the problem and why coordination still has costs.",
			"The OS schedules threads across processors, balances work, manages shared memory, and supports synchronization and fault tolerance. Contention, synchronization, communication, and uneven workloads add overhead, so adding processors does not guarantee proportional speedup.",
			["schedule", "load balancing", "memory", "synchronization", "fault tolerance", "contention", "overhead"],
		),
		"day-11-extra-1": written(
			"A four-wide processor has several execution units but issues only one instruction in a cycle. Explain the difference between issue width and achieved throughput.",
			"Issue width is the maximum number of instructions the front end can issue per cycle, while execution units provide resources for eligible operations. Dependencies, branches, unavailable operands, and resource conflicts can leave issue slots unused, so actual throughput can be lower than the width.",
			["issue width", "maximum", "execution units", "dependencies", "branches", "resource", "throughput"],
		),
		"day-11-extra-2": written(
			"Explain how a reorder buffer helps a processor recover from an exception during out-of-order or speculative execution.",
			"Instructions may execute and complete out of order, but the reorder buffer retires them in program order. If an instruction raises an exception, the processor can discard younger speculative work and present architectural state corresponding to completed instructions before the fault, preserving precise exceptions.",
			["reorder buffer", "program order", "retire", "exception", "discard", "architectural state", "precise"],
		),
	};

	for (const day of days) {
		for (const [index, [title, summary]] of extraTopicSpecs[day.id].entries()) {
			const topicId = `${day.id}-extra-${index + 1}`;
			day.topics.push({
				id: topicId,
				title,
				summary,
				questions: [],
				advanced: extraTopicWrittenPrompts[topicId],
			});
		}
	}

	if (!computerArchitectureExamBank) {
		throw new Error("The Computer Architecture question bank is unavailable.");
	}
	if (!mindgraphMcqBanks) {
		throw new Error("The Mindgraph multiple-choice banks are unavailable.");
	}

	for (const day of days) {
		for (const topic of day.topics) {
			const sourceQuestions = mindgraphMcqBanks[topic.id];
			if (!Array.isArray(sourceQuestions) || sourceQuestions.length !== 20) {
				throw new Error(
					`${topic.title} needs 20 multiple-choice questions from its lecture bank.`,
				);
			}
			topic.questions = sourceQuestions.map((question, index) => {
				if (
					!question ||
					typeof question.q !== "string" ||
					!question.q.trim() ||
					!Array.isArray(question.a) ||
					question.a.length !== 4 ||
					question.a.some(
						(answer) => typeof answer !== "string" || !answer.trim(),
					) ||
					!Number.isInteger(question.c) ||
					question.c < 0 ||
					question.c >= question.a.length ||
					typeof question.hint !== "string" ||
					!question.hint.trim()
				) {
					throw new Error(
						`${topic.title} has an invalid multiple-choice question at position ${index + 1}.`,
					);
				}
				return mc(question.q, question.a, question.c, question.hint);
			});

			if (
				day.id === "day-7" ||
				day.id === "day-8" ||
				day.id === "day-9" ||
				day.id === "day-10" ||
				day.id === "day-11"
			) {
				const sourceQuestions = dayWrittenQuestionBanks[day.id]?.[topic.id];
				if (
					!Array.isArray(sourceQuestions) ||
					sourceQuestions.length !== 10 ||
					sourceQuestions.some(
						(question) =>
							!Array.isArray(question) ||
							question.length !== 4 ||
							question.some(
								(value) => typeof value !== "string" || value.trim() === "",
							),
					)
				) {
					throw new Error(
						`${topic.title} needs 10 complete written questions from the Day ${day.day} study guide.`,
					);
				}
				topic.advanced.questions = sourceQuestions.map(
					([promptA, answerA, promptB, answerB]) => ({
						parts: [
							writtenFromGuide(promptA, answerA),
							writtenFromGuide(promptB, answerB),
						],
					}),
				);
				continue;
			}

			topic.advanced.questions = Array.from({ length: 10 }, (_, index) => ({
				parts: [0, 1].map((partIndex) => {
					const sourceQuestion = topic.questions[index * 2 + partIndex];
					const correctAnswer = sourceQuestion.a[sourceQuestion.c];
					const prompt =
						index === 0 && partIndex === 0
							? `${topic.advanced.prompt}\n\nExplain the mechanism behind this exam check: ${sourceQuestion.q}`
							: partIndex === 0
								? `Explain the mechanism tested by this exam check and why its answer is correct: ${sourceQuestion.q}`
								: `Apply the lecture concept to this related exam check. Explain the answer and one system-level consequence: ${sourceQuestion.q}`;
					return written(
						prompt,
						`${correctAnswer}. ${topic.advanced.answer}`,
						[
							...new Set([
								...topic.advanced.keywords,
								...correctAnswer
									.toLowerCase()
									.split(/[^a-z0-9]+/)
									.filter((word) => word.length > 3),
							]),
						],
					);
				}),
			}));
		}
	}

	const finalQuestions = [];
	const mindgraphTopics = days.flatMap((day) => day.topics);
	const authoredWrittenQuestions = authoredFinalQuestions.filter(
		(question) => question.type !== "multiple-choice",
	);
	let authoredWrittenQuestionIndex = 0;
	mindgraphTopics.forEach((topic, topicIndex) => {
		const firstQuestion = topic.questions[0];
		finalQuestions.push({
			type: "multiple-choice",
			prompt: firstQuestion.q,
			a: firstQuestion.a,
			c: firstQuestion.c,
			hint: firstQuestion.hint,
		});
		if (topicIndex < 24) {
			const secondQuestion = topic.questions[1];
			finalQuestions.push({
				type: "multiple-choice",
				prompt: secondQuestion.q,
				a: secondQuestion.a,
				c: secondQuestion.c,
				hint: secondQuestion.hint,
			});
		}
		if ((topicIndex + 1) % 5 === 0) {
			finalQuestions.push(
				authoredWrittenQuestions[authoredWrittenQuestionIndex++],
			);
		}
	});
	if (finalQuestions.length !== 60) {
		throw new Error("Mindgraph final practice must contain 60 questions.");
	}

	return { days, finalQuestions };
});

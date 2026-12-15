(function (root) {
	if (!root) return;
	root.QuizHubMindgraphMcqBanks = {
  "os-role": [
    {
      "q": "Which of the following best describes the two primary objectives of an operating system?",
      "a": [
        "Speed and low storage footprint",
        "Convenience and efficiency",
        "Program compilation and execution",
        "High throughput and manual scheduling"
      ],
      "c": 1,
      "hint": "Convenience (user-friendly interface) and efficiency (optimal resource management) are the core OS objectives."
    },
    {
      "q": "As a resource manager, what hardware component does the OS manage jointly with memory management hardware?",
      "a": [
        "Main memory (RAM)",
        "Hard disk drive sectors exclusively",
        "Network interface cards only",
        "GPU shader pipelines"
      ],
      "c": 0,
      "hint": "Main memory is managed jointly by the operating system software and hardware memory management units."
    },
    {
      "q": "What type of operating system service helps detect computer hardware and software faults?",
      "a": [
        "Program creation service",
        "Accounting service",
        "Error detection and response service",
        "File system compilation service"
      ],
      "c": 2,
      "hint": "Error detection and response services monitor and handle hardware faults, illegal instructions, and memory traps."
    },
    {
      "q": "How is the operating system interface viewed from the perspective of an application programmer?",
      "a": [
        "As physical electronic signals",
        "As a set of System Calls / Application Binary Interfaces (ABI)",
        "As a Job Control Language batch queue",
        "As direct assembly register manipulation"
      ],
      "c": 1,
      "hint": "Programmers view the OS through System Calls, APIs, and the Application Binary Interface."
    },
    {
      "q": "Which processor execution mode restricts access to privileged instructions to protect system integrity?",
      "a": [
        "User mode",
        "Kernel mode",
        "Real mode",
        "Compatibility mode"
      ],
      "c": 1,
      "hint": "Kernel (supervisor) mode allows execution of privileged instructions, whereas User mode restricts them."
    },
    {
      "q": "Why does the operating system kernel reside permanently in main memory?",
      "a": [
        "Because disk drives cannot store operating system files",
        "To ensure immediate execution of core OS functions like scheduling and interrupt handling",
        "To prevent users from modifying application source code",
        "Because main memory cannot be cleared during power cycles"
      ],
      "c": 1,
      "hint": "The kernel holds the most frequently used OS functions and must stay in RAM for low-latency system management."
    },
    {
      "q": "In early computer systems (late 1940s\u00e2\u20ac\u201cmid 1950s) operating without an OS, how was machine time allocated?",
      "a": [
        "Through automated round-robin scheduling",
        "Via physical sign-up sheets",
        "Using Job Control Language scripts",
        "By hardware timer interrupts"
      ],
      "c": 1,
      "hint": "Early systems relied on physical sign-up sheets, leading to wasted processor time when setups took longer than expected."
    },
    {
      "q": "What was a primary operational disadvantage of early bare-metal computing setups?",
      "a": [
        "High network latency",
        "Long setup times involving physical hardware configuration",
        "Virtual memory thrashing",
        "Page table overhead"
      ],
      "c": 1,
      "hint": "Setup time required loading compilers, mounting tapes, and setting switches, wasting processor cycles."
    },
    {
      "q": "What was the main function of the resident monitor in early batch operating systems?",
      "a": [
        "To provide a graphical user interface",
        "To automatically sequence jobs without manual setup delays",
        "To allocate virtual memory pages across network nodes",
        "To translate high-level code directly to hardware gates"
      ],
      "c": 1,
      "hint": "The resident monitor automatically read and executed sequential jobs submitted via magnetic tapes or card readers."
    },
    {
      "q": "How did user applications transfer instructions to the resident monitor in batch systems?",
      "a": [
        "Via Graphical User Interfaces",
        "Through Job Control Language (JCL)",
        "By writing direct hardware BIOS routines",
        "Using POSIX threads"
      ],
      "c": 1,
      "hint": "Job Control Language (JCL) directives provided instructions to the resident monitor on how to set up and run jobs."
    },
    {
      "q": "What was the primary motivation for transitioning from uniprogramming to multiprogramming batch systems?",
      "a": [
        "High processor idle time during I/O operations in uniprogramming",
        "The invention of optical storage drives",
        "Insufficient hard disk storage capacity",
        "Elimination of compiler software"
      ],
      "c": 0,
      "hint": "In uniprogramming, processor idle time exceeded 90%+ during slow I/O, prompting multiprogramming to keep the CPU active."
    },
    {
      "q": "What is the principal objective of a time-sharing operating system?",
      "a": [
        "Maximizing batch job throughput",
        "Minimizing user response time for interactive users",
        "Eliminating the need for RAM",
        "Running non-preemptable scientific calculations"
      ],
      "c": 1,
      "hint": "Time-sharing prioritizes interactive response time across multiple terminal users."
    },
    {
      "q": "In a time-sharing system with n active users, what is the effective average processing speed perceived per user?",
      "a": [
        "1/n of the total system capacity",
        "n times the total system capacity",
        "Log2(n) of the system capacity",
        "Equal to full uniprogramming capacity"
      ],
      "c": 0,
      "hint": "Interleaving time quanta allocates approximately 1/n of the CPU time to each of the n active users."
    },
    {
      "q": "How does time-sharing differ fundamentally from batch multiprogramming?",
      "a": [
        "Time-sharing relies on terminal user commands rather than pre-packaged JCL directives",
        "Batch multiprogramming supports virtual memory whereas time-sharing does not",
        "Time-sharing runs without processor clock timers",
        "Batch multiprogramming requires user mode execution only"
      ],
      "c": 0,
      "hint": "Time-sharing is interactive and driven by terminal commands, whereas batch processing uses JCL directives."
    },
    {
      "q": "Which of the following is an OS function regulating access to physical storage files?",
      "a": [
        "Dynamic branch prediction",
        "Controlled access to files with user permissions",
        "Floating-point register forwarding",
        "Instruction fetch prefetching"
      ],
      "c": 1,
      "hint": "Controlled access enforces file access permissions and security protection across multi-user environments."
    },
    {
      "q": "What role does the OS play during program execution setup?",
      "a": [
        "Compiling C source code directly to silicon",
        "Loading object code and dynamic libraries into main memory",
        "Designing processor ALU pipelines",
        "Performing hardware bus clocking"
      ],
      "c": 1,
      "hint": "The OS loads program code and data into memory, initializes registers, and prepares execution contexts."
    },
    {
      "q": "Which of the following hardware features is REQUIRED to prevent a single user program from monopolizing the CPU?",
      "a": [
        "Hardware timer",
        "Translation Lookaside Buffer",
        "Write-back cache controller",
        "Vector floating-point unit"
      ],
      "c": 0,
      "hint": "A hardware timer generates periodic interrupts that allow the OS scheduler to preempt long-running processes."
    },
    {
      "q": "In a resident monitor layout, where is the monitor software placed in memory?",
      "a": [
        "At the highest address space only",
        "In a designated protected region separated by a memory boundary",
        "Mixed randomly inside user application frames",
        "On an external storage drive without RAM allocation"
      ],
      "c": 1,
      "hint": "The monitor resides in a fixed, protected region of memory separated by a hardware boundary from user code."
    },
    {
      "q": "How does multiprogramming increase overall system utilization?",
      "a": [
        "By increasing the clock speed of the CPU",
        "By switching the CPU to another runnable process whenever the current process waits for I/O",
        "By executing all instructions in a single clock cycle",
        "By disabling operating system system calls"
      ],
      "c": 1,
      "hint": "When Process A blocks on I/O, the OS context switches the CPU to Process B, maximizing CPU utilization."
    },
    {
      "q": "Which evolution best captures the path of early operating systems?",
      "a": [
        "Time-sharing -> Bare Metal -> Batch Systems -> Multiprogramming",
        "Bare Metal -> Simple Batch Monitor -> Multiprogramming -> Time-Sharing",
        "Multiprogramming -> Time-Sharing -> Bare Metal -> Virtual Machines",
        "Batch Systems -> Real-Time Systems -> Bare Metal -> Multiprogramming"
      ],
      "c": 1,
      "hint": "Computing evolved from bare metal setup to simple batch monitors, multiprogramming batch systems, and time-sharing systems."
    }
  ],
  "processes": [
    {
      "q": "What is the formal definition of a process in an operating system?",
      "a": [
        "A static file saved on a hard disk drive",
        "A program in execution managed by the operating system",
        "A physical instruction register in the CPU",
        "A read-only memory segment in RAM"
      ],
      "c": 1,
      "hint": "A process is an active instance of a computer program being executed by the processor."
    },
    {
      "q": "In the Five-State Process Model, which state represents a process waiting for an I/O operation to complete?",
      "a": [
        "Ready",
        "Running",
        "Waiting (Blocked)",
        "New"
      ],
      "c": 2,
      "hint": "The Waiting (Blocked) state holds processes waiting for an external event or I/O operation."
    },
    {
      "q": "What state transition occurs when the short-term scheduler selects a process from the Ready queue for execution?",
      "a": [
        "Admit",
        "Timeout",
        "Dispatch",
        "Release"
      ],
      "c": 2,
      "hint": "The Dispatch transition moves a process from Ready to Running."
    },
    {
      "q": "What event causes a process to transition directly from Running to Ready?",
      "a": [
        "I/O completion",
        "Quantum expiration (Timeout)",
        "System crash",
        "Process termination"
      ],
      "c": 1,
      "hint": "When a running process exhausts its allocated time quantum, a Timeout preemption moves it to Ready."
    },
    {
      "q": "Which data structure contains all essential context information about a specific process?",
      "a": [
        "Page Table Entry (PTE)",
        "Process Control Block (PCB)",
        "Interrupt Vector Table (IVT)",
        "Translation Lookaside Buffer (TLB)"
      ],
      "c": 1,
      "hint": "The Process Control Block (PCB) stores all metadata, state, register values, and pointers for a process."
    },
    {
      "q": "What field in the Process Control Block holds the address of the next instruction to be executed by the process?",
      "a": [
        "Memory Boundary Register",
        "Program Counter (PC)",
        "Process Identifier (PID)",
        "Accounting Register"
      ],
      "c": 1,
      "hint": "The Program Counter field inside the PCB saves the address of the next instruction for context restoration."
    },
    {
      "q": "Which category of information in the PCB tracks CPU time used, time limits, and clock counts?",
      "a": [
        "I/O status information",
        "Accounting information",
        "Memory management information",
        "Processor state registers"
      ],
      "c": 1,
      "hint": "Accounting information tracks CPU utilization metrics, execution limits, and process runtime statistics."
    },
    {
      "q": "What is a 'context switch' in an operating system?",
      "a": [
        "Swapping a hard disk drive with an solid-state drive",
        "Saving the state of the current running process and loading the saved state of another process",
        "Re-compiling source code during execution",
        "Changing processor power states from high to low"
      ],
      "c": 1,
      "hint": "A context switch saves CPU registers into the running process's PCB and loads registers from the newly selected PCB."
    },
    {
      "q": "Which operating system module is responsible for performing short-term CPU scheduling decisions?",
      "a": [
        "Long-term scheduler",
        "Dispatcher",
        "Medium-term swapper",
        "Spooling subsystem"
      ],
      "c": 1,
      "hint": "The dispatcher (short-term scheduler) selects runnable processes from the ready queue and allocates CPU execution."
    },
    {
      "q": "Which type of scheduler controls the overall 'degree of multiprogramming' by admitting new jobs into the system?",
      "a": [
        "Short-term scheduler",
        "Long-term scheduler",
        "I/O scheduler",
        "Memory swapper"
      ],
      "c": 1,
      "hint": "The long-term scheduler decides which submitted jobs are admitted to memory as active processes."
    },
    {
      "q": "What is the primary function of the medium-term scheduler?",
      "a": [
        "Selecting which thread executes on the CPU next microsecond",
        "Swapping processes between main memory and secondary storage (disk)",
        "Parsing user Job Control Language directives",
        "Generating clock interrupt pulses"
      ],
      "c": 1,
      "hint": "The medium-term scheduler manages process swapping between RAM and secondary memory to manage RAM pressure."
    },
    {
      "q": "How are processes ready for CPU execution typically stored in memory?",
      "a": [
        "In a static array in ROM",
        "In a Ready Queue managed by the short-term scheduler",
        "Scattered unlinked across sectors of a hard drive",
        "Inside hardware branch target buffers"
      ],
      "c": 1,
      "hint": "Processes ready to execute are queued in a Ready Queue data structure."
    },
    {
      "q": "Why does an OS maintain separate I/O queues for each physical device?",
      "a": [
        "Because each device operates independently and has its own waiting list of processes",
        "To eliminate the need for Process Control Blocks",
        "Because memory protection prevents sharing a single queue",
        "To allow user mode applications to control physical buses directly"
      ],
      "c": 0,
      "hint": "Each physical device (disk, network, keyboard) operates at different speeds and maintains its own queue of waiting processes."
    },
    {
      "q": "How does multiprogramming prevent CPU starvation when a process makes an I/O call?",
      "a": [
        "It forces the CPU to wait until the I/O finishes",
        "It context switches the CPU to another process in the Ready queue",
        "It increases the clock frequency of the I/O bus",
        "It cancels the I/O request immediately"
      ],
      "c": 1,
      "hint": "The OS switches CPU execution to a Ready process while the initiating process waits in the device I/O queue."
    },
    {
      "q": "On a multicore processor, how does the scheduler allocate threads?",
      "a": [
        "By assigning threads across multiple physical execution cores concurrently",
        "By disabling all cores except Core 0",
        "By running all threads sequentially on one core only",
        "By storing thread instructions inside peripheral devices"
      ],
      "c": 0,
      "hint": "Multicore schedulers distribute runnable threads across available CPU cores for true hardware parallelism."
    },
    {
      "q": "What challenge arises when scheduling threads across shared-resource multicore CPUs?",
      "a": [
        "Contention for shared L3 caches, memory buses, and synchronization locks",
        "Inability to execute user-mode applications",
        "Destruction of Process Control Blocks",
        "Elimination of physical memory addresses"
      ],
      "c": 0,
      "hint": "Multicore scheduling must mitigate shared resource contention (caches, buses, memory bandwidth)."
    },
    {
      "q": "What is the fundamental difference between a software service call and a hardware interrupt?",
      "a": [
        "Service calls are synchronous requests initiated by software; interrupts are asynchronous signals from hardware",
        "Service calls occur in user mode; interrupts can only occur when the PC is 0",
        "Interrupts destroy process state; service calls preserve it",
        "Service calls require power cycling the system"
      ],
      "c": 0,
      "hint": "Service calls (traps) are intentional software requests; hardware interrupts are external asynchronous notifications."
    },
    {
      "q": "What happens to a process's PCB when its execution finishes completely?",
      "a": [
        "It is permanently locked in main memory",
        "Its resources are reclaimed by the OS and its PCB is removed/freed",
        "It is written into the BIOS firmware",
        "It is transferred to the instruction prefetch queue"
      ],
      "c": 1,
      "hint": "Upon exit/termination, the OS reclaims allocated memory/handles and deallocates the process's PCB."
    },
    {
      "q": "Which queue transition occurs when a process's pending disk read operation finishes?",
      "a": [
        "From Running to Blocked",
        "From Blocked/Waiting to Ready",
        "From Ready to Exit",
        "From New to Exit"
      ],
      "c": 1,
      "hint": "When the requested I/O event completes, the OS moves the unblocked process from the I/O Queue back to the Ready Queue."
    },
    {
      "q": "How do priority-based scheduling algorithms organize the Ready Queue?",
      "a": [
        "Processes are ordered based on priority levels, giving higher priority processes CPU time first",
        "Processes are chosen randomly regardless of priority",
        "Lowest priority processes always execute first",
        "Priorities are used only when RAM is completely full"
      ],
      "c": 0,
      "hint": "Priority schedulers order the Ready queue so higher-priority processes are dispatched ahead of lower-priority ones."
    }
  ],
  "memory-management": [
    {
      "q": "What is a logical (virtual) memory address?",
      "a": [
        "A physical pin location on a RAM chip",
        "An address generated by the CPU referencing a virtual address space",
        "A hard drive sector index",
        "A network MAC address"
      ],
      "c": 1,
      "hint": "Logical (virtual) addresses are generated by the CPU during instruction execution and translated to physical RAM addresses."
    },
    {
      "q": "Which hardware component is responsible for translating logical addresses to physical addresses in real time?",
      "a": [
        "Arithmetic Logic Unit (ALU)",
        "Memory Management Unit (MMU)",
        "Direct Memory Access (DMA) Controller",
        "Reorder Buffer (ROB)"
      ],
      "c": 1,
      "hint": "The MMU contains translation hardware that maps virtual addresses to physical RAM locations."
    },
    {
      "q": "In basic paging, how is physical memory partitioned?",
      "a": [
        "Into variable-sized segments defined by the programmer",
        "Into fixed-size blocks called page frames",
        "Into contiguous strips spanning the entire hard drive",
        "Into dynamic partitions based on job arrival order"
      ],
      "c": 1,
      "hint": "Physical memory is divided into fixed-size blocks called page frames (or memory frames)."
    },
    {
      "q": "What is the primary function of a process page table?",
      "a": [
        "To store compiled binary executable code",
        "To map logical page numbers of a process to physical frame numbers in RAM",
        "To sequence CPU instructions for execution",
        "To hold network socket connections"
      ],
      "c": 1,
      "hint": "The page table maps each virtual page number (VPN) to its corresponding physical frame number (PFN)."
    },
    {
      "q": "How is a logical virtual address formatted in a paged memory system?",
      "a": [
        "As a single unbroken integer representing disk sectors",
        "Split into a Page Number (p) and an Offset (d)",
        "As a Segment ID and a Bus Channel",
        "As a Process ID and a Thread Handle"
      ],
      "c": 1,
      "hint": "Logical addresses consist of a Page Number (high-order bits) and a Page Offset (low-order bits)."
    },
    {
      "q": "Why does the relative offset within a page remain unchanged during address translation?",
      "a": [
        "Because page frames and virtual pages are identical in size",
        "Because the offset is multiplied by the page table size",
        "Because the MMU ignores the offset completely",
        "Because the offset references external hard drive tracks"
      ],
      "c": 0,
      "hint": "Since virtual pages and physical frames are the exact same size, the offset within the page is identical to the offset within the frame."
    },
    {
      "q": "What is the main conceptual benefit of Virtual Memory?",
      "a": [
        "It allows execution of programs whose virtual memory footprint exceeds physical RAM capacity",
        "It eliminates the need for CPU caches",
        "It makes hard disk drives run at light speed",
        "It removes the need for operating system kernels"
      ],
      "c": 0,
      "hint": "Virtual memory decouples logical memory from physical RAM, enabling programs larger than physical memory to execute."
    },
    {
      "q": "What is demand paging?",
      "a": [
        "Loading all program pages into main memory before execution starts",
        "Loading virtual pages into RAM only when they are referenced during execution",
        "Writing memory contents to disk continuously every second",
        "Allocating physical frames exclusively to high-priority processes"
      ],
      "c": 1,
      "hint": "Demand paging loads pages into physical RAM only when referenced by the executing program."
    },
    {
      "q": "What condition triggers a page fault in a demand-paged system?",
      "a": [
        "Attempting to divide an integer by zero",
        "Referencing a virtual page that is currently not loaded in physical RAM",
        "Exceeding allocated CPU quantum time",
        "Writing to a read-only variable in C"
      ],
      "c": 1,
      "hint": "A page fault occurs when an instruction references a virtual page marked invalid/absent in the page table."
    },
    {
      "q": "What step does the OS take immediately after a page fault trap occurs?",
      "a": [
        "Terminates the program immediately",
        "Fetches the required page from disk storage into an empty physical frame in RAM",
        "Clears the Translation Lookaside Buffer",
        "Reboots the operating system"
      ],
      "c": 1,
      "hint": "The OS page fault handler locates the missing page on disk, reads it into RAM, updates the page table, and resumes the instruction."
    },
    {
      "q": "Why must the CPU re-execute the instruction that caused a page fault after the page is loaded into RAM?",
      "a": [
        "Because the instruction failed to complete when its required memory operand was absent",
        "Because the instruction address changed during disk I/O",
        "To check for hardware timer interrupts",
        "Because the page table was deleted"
      ],
      "c": 0,
      "hint": "The instruction must be re-executed from the beginning so it can access the newly loaded memory operand."
    },
    {
      "q": "What performance penalty occurs in a basic paging system without caching hardware?",
      "a": [
        "Every memory reference requires two physical RAM accesses (one for page table, one for data)",
        "Disk drives must spin twice as fast",
        "CPU clock frequency drops by half",
        "Programs must be recompiled every time they run"
      ],
      "c": 0,
      "hint": "Without caching, accessing data requires accessing the page table in RAM first, then accessing the actual data in RAM."
    },
    {
      "q": "What is a Translation Lookaside Buffer (TLB)?",
      "a": [
        "A hard drive buffer for caching video files",
        "A high-speed hardware associative cache that stores recent page table translations",
        "An OS data queue for thread synchronization",
        "A floating-point register file inside the ALU"
      ],
      "c": 1,
      "hint": "The TLB is a fast hardware cache inside the MMU that stores recent page table entries for instant address translation."
    },
    {
      "q": "What happens during a TLB hit?",
      "a": [
        "The MMU retrieves the physical frame number directly from the TLB in 1 clock cycle",
        "The OS issues an I/O request to the hard drive",
        "The CPU triggers a page fault trap",
        "The page table in main memory is overwritten"
      ],
      "c": 0,
      "hint": "On a TLB hit, the frame translation is found immediately in the TLB, bypassing main memory page table lookup."
    },
    {
      "q": "What is the complete hardware lookup sequence when accessing cached virtual memory?",
      "a": [
        "Virtual Address -> TLB Check -> Physical Address -> Cache Check -> Main Memory",
        "Virtual Address -> Main Memory -> TLB -> Cache",
        "Disk Sector -> Cache -> Virtual Address -> Frame",
        "Cache -> TLB -> Virtual Address -> Physical Address"
      ],
      "c": 0,
      "hint": "The CPU translates via TLB (falling back to RAM page table on a miss), then uses the physical address to check the L1/L2 cache and main memory."
    },
    {
      "q": "How does segmentation differ fundamentally from paging regarding programmer visibility?",
      "a": [
        "Segmentation is visible to programmers as variable-sized logical units; paging is transparent",
        "Paging allows larger files than segmentation",
        "Segmentation only works on 8-bit microcontrollers",
        "Paging requires manual assembly code management"
      ],
      "c": 0,
      "hint": "Segments correspond to logical program modules (functions, arrays) visible to programmers, whereas pages are fixed-size hardware blocks transparent to software."
    },
    {
      "q": "What is a key advantage of memory segmentation?",
      "a": [
        "Convenient code sharing and protection aligned with logical software modules",
        "Complete elimination of external fragmentation",
        "Zero RAM consumption for translation tables",
        "Instant execution of system calls"
      ],
      "c": 0,
      "hint": "Segmentation aligns memory protection and sharing with logical program structures like procedure segments."
    },
    {
      "q": "How does a combined segmentation and paging architecture translate virtual addresses?",
      "a": [
        "Virtual Address -> Segment Table -> Page Table -> Physical Address",
        "Virtual Address -> Hard Drive -> Cache -> Physical Address",
        "Segment Table -> TLB -> Hard Drive -> Offset",
        "Page Table -> Segment Table -> Virtual Address"
      ],
      "c": 0,
      "hint": "The address is split into Segment, Page, and Offset: the Segment Table yields the Page Table base, which maps the Page to a Physical Frame."
    },
    {
      "q": "Why does virtual memory provide process isolation?",
      "a": [
        "Each process has its own separate virtual address space mapped to distinct physical frames by its own page table",
        "Processes share the exact same physical addresses",
        "User processes are executed on separate physical CPUs",
        "Virtual memory disables read permissions for all files"
      ],
      "c": 0,
      "hint": "Separate page tables map independent virtual address spaces to isolated physical frames, preventing illegal cross-process access."
    },
    {
      "q": "What bit in a page table entry indicates whether a virtual page is present in RAM or stored on disk?",
      "a": [
        "Present/Valid bit",
        "Dirty bit",
        "Referenced bit",
        "Protection bit"
      ],
      "c": 0,
      "hint": "The Present (Valid) bit indicates whether the virtual page currently resides in physical main memory."
    }
  ],
  "memory-performance": [
    {
      "q": "What is internal fragmentation?",
      "a": [
        "Wasted memory space inside an allocated fixed-size partition when a process is smaller than the partition",
        "Unallocated memory gaps scattered between separate processes",
        "Data corruption on a magnetic hard drive sector",
        "Loss of cache coherence across multiple CPU cores"
      ],
      "c": 0,
      "hint": "Internal fragmentation is internal wasted space within a fixed partition assigned to a smaller process."
    },
    {
      "q": "Which memory allocation scheme is most vulnerable to internal fragmentation?",
      "a": [
        "Fixed-size partitioning",
        "Dynamic partitioning",
        "Pure segmentation",
        "Demand paging with 1-byte blocks"
      ],
      "c": 0,
      "hint": "Fixed-size partitioning creates internal wasted space whenever job memory needs do not match partition boundaries."
    },
    {
      "q": "If a 3 MB process is placed into a 4 MB fixed memory partition, how much internal fragmentation occurs?",
      "a": [
        "7 MB",
        "1 MB",
        "0.75 MB",
        "0 MB"
      ],
      "c": 1,
      "hint": "The wasted space inside the partition is 4 MB - 3 MB = 1 MB."
    },
    {
      "q": "What is external fragmentation?",
      "a": [
        "Wasted space inside an allocated page frame",
        "Small, unusable free memory holes scattered between dynamic partitions",
        "Buffer overflow in network sockets",
        "Memory latency caused by long bus lines"
      ],
      "c": 1,
      "hint": "External fragmentation occurs when total free memory is sufficient for a job, but divided into small non-contiguous holes."
    },
    {
      "q": "Which memory management approach suffers from external fragmentation?",
      "a": [
        "Dynamic partitioning",
        "Paging",
        "Fixed equal-sized partitioning",
        "Read-only register files"
      ],
      "c": 0,
      "hint": "Dynamic partitioning creates dynamic gaps between allocated regions as processes load and exit."
    },
    {
      "q": "What memory management operation combines adjacent free memory gaps into a single contiguous block?",
      "a": [
        "Coalescing",
        "Paging",
        "Thrashing",
        "Vectorizing"
      ],
      "c": 0,
      "hint": "Coalescing merges adjacent free memory blocks whenever a process terminates and releases memory."
    },
    {
      "q": "What is memory compaction?",
      "a": [
        "Relocating active processes in RAM to consolidate all free memory into one large contiguous block",
        "Compacting text files using ZIP algorithms",
        "Reducing the clock cycle frequency of the processor",
        "Writing page table entries into BIOS ROM"
      ],
      "c": 0,
      "hint": "Compaction shifts active memory segments together to unite scattered external free memory holes."
    },
    {
      "q": "What hardware capability is MANDATORY to perform memory compaction safely while programs execute?",
      "a": [
        "Dynamic address relocation hardware (e.g., base/relocation registers)",
        "Static hardwired instruction decoding",
        "Floating-point coprocessors",
        "Parallel graphics processing units"
      ],
      "c": 0,
      "hint": "Dynamic address relocation allows memory blocks to be moved in RAM without breaking hardcoded code addresses."
    },
    {
      "q": "Why does paging eliminate external fragmentation entirely?",
      "a": [
        "Because all pages and page frames are fixed equal sizes, so any free frame can fulfill any page request",
        "Because paging uses zero physical memory",
        "Because paging compresses all data on disk",
        "Because page tables store data in CPU registers"
      ],
      "c": 0,
      "hint": "Since any available fixed frame can hold any page, no unallocatable gaps exist between partitions."
    },
    {
      "q": "Where can minor fragmentation still occur in a paged virtual memory system?",
      "a": [
        "External fragmentation between frames",
        "Internal fragmentation on the last page of a process",
        "Bus line fragmentation during TLB misses",
        "Cache fragmentation in register files"
      ],
      "c": 1,
      "hint": "If a process size is not an exact multiple of the page size, internal fragmentation occurs on its final page."
    },
    {
      "q": "What is thrashing in an operating system?",
      "a": [
        "High system performance during parallel multithreading",
        "A state of severe performance degradation where the OS spends more time swapping pages than executing instructions",
        "Physical vibration of magnetic hard drive platters",
        "Rapid clearing of CPU register values"
      ],
      "c": 1,
      "hint": "Thrashing occurs when memory is overcommitted and the OS is overwhelmed by continuous page faults and disk swapping."
    },
    {
      "q": "What fundamental condition triggers system thrashing?",
      "a": [
        "The total working sets of active processes exceed available physical RAM frames",
        "CPU clock speed is set too high",
        "All processes are residing entirely in cache memory",
        "The hard drive is completely full"
      ],
      "c": 0,
      "hint": "When total memory requested by active working sets exceeds physical RAM, continuous page evictions and faults trigger thrashing."
    },
    {
      "q": "How does increasing the degree of multiprogramming beyond system capacity lead to thrashing?",
      "a": [
        "It reduces the number of physical frames available per process below their working set size",
        "It forces the CPU into sleep mode",
        "It increases cache memory hit rates to 100%",
        "It converts all page tables to segment tables"
      ],
      "c": 0,
      "hint": "Adding more processes divides physical frames into smaller allocations per process, raising page fault frequencies exponentially."
    },
    {
      "q": "Why does an inefficient page replacement algorithm exacerbate thrashing?",
      "a": [
        "It evicts pages that will be referenced immediately in the near future",
        "It prevents the CPU from executing system calls",
        "It increases physical RAM capacity",
        "It converts dynamic partitions into fixed partitions"
      ],
      "c": 0,
      "hint": "Selecting active pages for eviction causes immediate page faults when those pages are referenced again."
    },
    {
      "q": "Which of the following strategies directly resolves system thrashing?",
      "a": [
        "Reducing the degree of multiprogramming by suspending active processes",
        "Increasing the CPU clock speed",
        "Disabling page protection bits",
        "Converting page tables into job control directives"
      ],
      "c": 0,
      "hint": "Suspending processes frees up frames for remaining processes, allowing their working sets to fit in RAM."
    },
    {
      "q": "How does installing additional physical RAM (hardware expansion) affect thrashing?",
      "a": [
        "It provides more physical frames, allowing processes to hold their full working sets in RAM",
        "It increases internal fragmentation by 500%",
        "It eliminates the need for page replacement algorithms",
        "It forces the system to run in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Expanding RAM increases available physical frames so working sets fit in memory without thrashing."
    },
    {
      "q": "What is the primary operational difference between normal swapping and thrashing?",
      "a": [
        "Normal swapping is productive process movement; thrashing is excessive, non-productive page fault handling",
        "Normal swapping uses physical RAM; thrashing uses CPU registers",
        "Normal swapping occurs only at boot time; thrashing occurs during shutdown",
        "Normal swapping requires graphics cards"
      ],
      "c": 0,
      "hint": "Swapping moves inactive processes to disk productively; thrashing is destructive continuous page swapping under memory pressure."
    },
    {
      "q": "What role does the medium-term scheduler play in preventing thrashing?",
      "a": [
        "It swaps out blocked or low-priority processes to relieve memory pressure",
        "It translates virtual addresses to physical frame numbers",
        "It fetches instructions from instruction caches",
        "It renames registers to eliminate data hazards"
      ],
      "c": 0,
      "hint": "The medium-term scheduler de-allocates frames by swapping processes out to secondary storage."
    },
    {
      "q": "How did historical partitioning problems lead to modern demand-paged virtual memory?",
      "a": [
        "Paging combined the flexibility of non-contiguous allocation with fixed frame sizes, avoiding external fragmentation and manual compaction",
        "Fixed partitioning was too fast for modern CPUs",
        "Compaction destroyed hard disk drive magnetic sectors",
        "Early systems had unlimited physical RAM"
      ],
      "c": 0,
      "hint": "Demand paging combined fixed-size allocation (eliminating external fragmentation) with virtual addressing (eliminating manual compaction)."
    },
    {
      "q": "What diagnostic metric signals that a system is actively thrashing?",
      "a": [
        "CPU utilization near zero alongside extremely high disk I/O paging queue lengths",
        "100% CPU utilization with zero disk accesses",
        "Low memory usage with 100% network bandwidth",
        "Zero page faults per second"
      ],
      "c": 0,
      "hint": "Thrashing is characterized by low useful CPU utilization accompanied by continuous heavy disk I/O activity."
    }
  ],
  "day-7-extra-1": [
    {
      "q": "Why are hardware protection mechanisms required in modern multi-user operating systems?",
      "a": [
        "To prevent user programs from interfering with the kernel or accessing other users' memory",
        "To increase processor clock speeds",
        "To compress files saved on secondary storage",
        "To eliminate the need for system call software"
      ],
      "c": 0,
      "hint": "Hardware protection isolates OS memory and user process spaces from unauthorized access or malicious interference."
    },
    {
      "q": "What distinguishes User Mode execution from Kernel Mode execution in a processor?",
      "a": [
        "User mode permits execution of all hardware instructions; kernel mode restricts I/O",
        "Kernel mode allows execution of privileged instructions; user mode restricts direct hardware access",
        "User mode executes code twice as fast as kernel mode",
        "Kernel mode cannot access physical RAM addresses"
      ],
      "c": 1,
      "hint": "Kernel mode grants full hardware privilege; user mode restricts execution of sensitive hardware instructions."
    },
    {
      "q": "Which of the following is an example of a privileged instruction?",
      "a": [
        "Adding two registers (`ADD R1, R2`)",
        "Modifying system memory protection base/limit registers",
        "Branching to a local label (`JMP loop`)",
        "Pushing a value onto a user stack"
      ],
      "c": 1,
      "hint": "Altering hardware memory protection boundaries is restricted to privileged kernel mode."
    },
    {
      "q": "How does a user application safely request a service from the operating system kernel?",
      "a": [
        "By jumping directly to an arbitrary RAM address in kernel memory",
        "By executing a System Call trap instruction to switch CPU mode from user to kernel",
        "By rewriting the BIOS microcode",
        "By disabling hardware interrupt lines"
      ],
      "c": 1,
      "hint": "A system call trap raises an intentional trap, switching processor execution mode safely through predefined gates."
    },
    {
      "q": "What hardware registers are used to enforce base memory protection for contiguous process allocation?",
      "a": [
        "Base and Limit Registers",
        "Program Counter and Instruction Register",
        "Accumulator and Status Register",
        "Floating-Point Control Registers"
      ],
      "c": 0,
      "hint": "Base and limit registers define the legal physical memory range accessible by a user process."
    },
    {
      "q": "What hardware response occurs if a user process attempts to access a memory address outside its limit register boundary?",
      "a": [
        "The operation succeeds silently",
        "The hardware CPU triggers a Memory Protection Fault trap to the OS kernel",
        "The computer reboots automatically",
        "The data is written to secondary storage instead"
      ],
      "c": 1,
      "hint": "Boundary violation triggers a memory protection exception trap, handing control to the OS to terminate or handle the process."
    },
    {
      "q": "What is the primary function of a hardware programmable timer?",
      "a": [
        "To keep track of real-world calendar dates",
        "To generate periodic hardware interrupts that prevent user jobs from monopolizing the CPU",
        "To measure bus signal voltage levels",
        "To accelerate floating-point multiplication"
      ],
      "c": 1,
      "hint": "The timer interrupts the CPU periodically, allowing the OS scheduler to maintain control and enforce process time-slicing."
    },
    {
      "q": "Why is resetting the hardware timer considered a privileged instruction?",
      "a": [
        "Otherwise a user program could reset the timer repeatedly to monopolize the CPU indefinitely",
        "Because timers consume physical RAM bytes",
        "Because setting timers requires disk read permissions",
        "To allow user mode graphics rendering"
      ],
      "c": 0,
      "hint": "If user code could reset timers, a malicious program could prevent scheduler preemption indefinitely."
    },
    {
      "q": "What is an interrupt in computer architecture?",
      "a": [
        "An asynchronous or synchronous signal that alerts the CPU to suspend current execution and run an interrupt service routine",
        "A hardware failure that permanently destroys processor gates",
        "A high-level C++ software class",
        "A memory compaction technique"
      ],
      "c": 0,
      "hint": "An interrupt breaks the normal execution flow to execute a specific Interrupt Service Routine (ISR)."
    },
    {
      "q": "How does interrupt-driven I/O differ from polling-based I/O?",
      "a": [
        "Interrupt-driven I/O lets the CPU execute other tasks until notified by hardware; polling wastes CPU cycles checking status repeatedly",
        "Polling uses hardware interrupt vectors; interrupt-driven I/O does not",
        "Polling is 100 times faster than interrupt-driven I/O",
        "Interrupt-driven I/O operates only when the computer is turned off"
      ],
      "c": 0,
      "hint": "Interrupt-driven I/O frees the CPU from polling device status registers continuously."
    },
    {
      "q": "Which of the following is an example of an asynchronous hardware interrupt?",
      "a": [
        "Division-by-zero error trap",
        "Keyboard key press or disk controller I/O completion signal",
        "Software `SYSCALL` instruction execution",
        "Invalid opcode execution trap"
      ],
      "c": 1,
      "hint": "External device events (keyboard, disk I/O complete) generate asynchronous hardware interrupts."
    },
    {
      "q": "What is the primary responsibility of the OS Interrupt Handler routine?",
      "a": [
        "To identify the interrupt source, service the hardware request, and restore execution state",
        "To compile assembly code to machine language",
        "To perform dynamic page replacement on secondary storage",
        "To assign IP addresses to network interfaces"
      ],
      "c": 0,
      "hint": "The interrupt handler saves context, determines the interrupting device, executes the service routine, and resumes process execution."
    },
    {
      "q": "Why must processor register context be saved immediately when an interrupt occurs?",
      "a": [
        "To enable restoring the exact process execution state after the interrupt service routine finishes",
        "To clear register data for security wipes",
        "To transfer register contents to secondary disk drives",
        "Because kernel mode cannot use registers"
      ],
      "c": 0,
      "hint": "Saving context preserves CPU state so the interrupted program can resume seamlessly."
    },
    {
      "q": "Where does the hardware lookup the memory entry point of an Interrupt Service Routine?",
      "a": [
        "In the Interrupt Vector Table (IVT)",
        "Inside the Process Control Block",
        "On the hard drive boot sector",
        "In the Translation Lookaside Buffer"
      ],
      "c": 0,
      "hint": "The Interrupt Vector Table (or Interrupt Descriptor Table) holds address pointers to specific ISR routines."
    },
    {
      "q": "What hardware trap occurs when a program attempts an illegal operation like dividing an integer by zero?",
      "a": [
        "Program Execution Exception/Trap",
        "Timer Interrupt",
        "Disk Ready Interrupt",
        "Direct Memory Access Interrupt"
      ],
      "c": 0,
      "hint": "Internal instruction execution errors generate synchronous CPU traps/exceptions."
    },
    {
      "q": "Why must entry into kernel mode be restricted strictly to predefined interrupt vectors?",
      "a": [
        "To prevent user code from jumping to arbitrary kernel routines and bypassing security checks",
        "Because RAM cannot store kernel addresses",
        "To accelerate compiler performance",
        "To avoid using base registers"
      ],
      "c": 0,
      "hint": "Controlled entry gates prevent user applications from executing arbitrary kernel code with supervisor privileges."
    },
    {
      "q": "In early resident monitor batch systems, why were memory protection and timers introduced?",
      "a": [
        "To prevent user jobs from overwriting the monitor code or running infinitely",
        "To enable time-shared multi-user terminals",
        "To support virtual memory paging",
        "To allow 3D graphics rendering"
      ],
      "c": 0,
      "hint": "Early monitors needed basic boundary registers and timers to safeguard the monitor from buggy batch jobs."
    },
    {
      "q": "What performance overhead is associated with frequent hardware interrupt processing?",
      "a": [
        "Context switching overhead (saving/restoring registers, cache flushing, pipeline stalls)",
        "Physical RAM degradation",
        "Increased compiler execution time",
        "Permanent loss of disk sector storage"
      ],
      "c": 0,
      "hint": "Context switches caused by interrupts consume CPU cycles and interrupt execution flow."
    },
    {
      "q": "How do operating system file access controls complement hardware protection mechanisms?",
      "a": [
        "Hardware protection enforces memory boundary access; file access controls enforce data read/write permissions",
        "File access controls disable hardware timer interrupts",
        "Hardware protection operates only on network routers",
        "File access controls replace physical memory chips"
      ],
      "c": 0,
      "hint": "Hardware protection isolates execution memory; software file permissions regulate access to persistent storage."
    },
    {
      "q": "Which components work together to maintain system stability in modern computing architectures?",
      "a": [
        "Dual-mode execution, memory boundary hardware, hardware timers, and interrupt vectors",
        "Hard drives, magnetic tapes, JCL directives, and uniprogramming",
        "Polling loops, fixed partitions, and manual sign-up sheets",
        "Analog amplifiers, paper tape readers, and vacuum tubes"
      ],
      "c": 0,
      "hint": "Dual-mode CPU execution, boundary protection, timer preemption, and structured interrupt vectoring ensure system stability."
    }
  ],
  "day-7-extra-2": [
    {
      "q": "What is computer virtualization?",
      "a": [
        "Abstracting physical hardware resources to create isolated virtual execution environments",
        "Compressing hard drive partitions using ZIP software",
        "Increasing physical CPU core counts using overclocking",
        "Writing application software in assembly language"
      ],
      "c": 0,
      "hint": "Virtualization separates computing environments from physical hardware via an abstraction layer."
    },
    {
      "q": "What is a Hypervisor (Virtual Machine Monitor - VMM)?",
      "a": [
        "Software/firmware layer that manages and executes multiple virtual machines on underlying physical hardware",
        "A high-speed CPU cache controller",
        "A dynamic web browser plugin",
        "A disk defragmentation utility"
      ],
      "c": 0,
      "hint": "A hypervisor controls physical resources and presents virtualized hardware to guest operating systems."
    },
    {
      "q": "What is the primary structural difference between a Type-1 and Type-2 hypervisor?",
      "a": [
        "Type-1 runs directly on bare-metal hardware; Type-2 runs as an application on a host OS",
        "Type-1 supports containers; Type-2 supports magnetic tapes",
        "Type-1 executes user mode code only; Type-2 executes kernel code only",
        "Type-1 requires liquid cooling; Type-2 runs on microcontrollers"
      ],
      "c": 0,
      "hint": "Bare-metal (Type-1) hypervisors run on raw hardware; hosted (Type-2) hypervisors run atop a conventional Host OS."
    },
    {
      "q": "In a Virtual Machine environment, what is the role of the Guest Operating System?",
      "a": [
        "An OS running inside a virtual machine instance, unaware that its hardware is virtualized",
        "The OS managing physical hardware directly beneath the hypervisor",
        "A specialized web browser engine",
        "A BIOS firmware utility"
      ],
      "c": 0,
      "hint": "The Guest OS executes inside a VM, managing virtualized hardware provided by the hypervisor."
    },
    {
      "q": "What is the complete software stack of a hosted (Type-2) Virtual Machine?",
      "a": [
        "Physical Hardware -> Host OS -> Hypervisor -> Guest OS -> Application",
        "Physical Hardware -> Application -> Guest OS -> Hypervisor",
        "Guest OS -> Host OS -> Physical Hardware -> Application",
        "Hypervisor -> Guest OS -> Physical Hardware -> Host OS"
      ],
      "c": 0,
      "hint": "Type-2 virtualization stacks Host OS, Hypervisor, Guest OS, and applications atop physical hardware."
    },
    {
      "q": "What is containerization (e.g., Docker)?",
      "a": [
        "OS-level virtualization that packages applications and dependencies while sharing the host OS kernel",
        "Emulating a completely different CPU instruction set in software",
        "Formatting hard drives into fixed 4KB sectors",
        "Running multiple hypervisors simultaneously"
      ],
      "c": 0,
      "hint": "Containerization isolates application user-space environments while sharing a single underlying host OS kernel."
    },
    {
      "q": "What component is present in a Virtual Machine stack but ABSENT in a Container stack?",
      "a": [
        "Full Guest Operating System kernel",
        "Application binary code",
        "Host physical RAM",
        "User execution mode"
      ],
      "c": 0,
      "hint": "Containers eliminate the overhead of full Guest OS kernels by sharing the host kernel."
    },
    {
      "q": "Why do containers generally initialize faster and consume less memory than virtual machines?",
      "a": [
        "Because containers do not boot separate guest operating system kernels",
        "Because containers run exclusively in CPU cache memory",
        "Because containers bypass CPU instruction execution",
        "Because containers execute only during hardware interrupts"
      ],
      "c": 0,
      "hint": "Sharing the host OS kernel allows containers to launch in milliseconds with minimal RAM overhead."
    },
    {
      "q": "What is a security trade-off of containerization compared to virtual machines?",
      "a": [
        "Containers share a single host OS kernel, meaning a kernel vulnerability could affect all co-located containers",
        "Containers cannot use password protection",
        "Virtual machines execute code without CPU encryption",
        "Containers require hardware floppy disk drives"
      ],
      "c": 0,
      "hint": "Because containers share the host kernel, kernel exploits potentially expose all container instances on that host."
    },
    {
      "q": "How does a hypervisor handle privileged instructions executed by a Guest OS?",
      "a": [
        "It intercepts (traps) and emulates the privileged instructions safely",
        "It permits the Guest OS to overwrite host hardware BIOS",
        "It crashes the physical computer system immediately",
        "It converts the instructions into text files"
      ],
      "c": 0,
      "hint": "Hardware virtualization traps sensitive guest instructions and emulates their behavior safely."
    },
    {
      "q": "On multicore processors, how does a hypervisor assign compute capacity to virtual machines?",
      "a": [
        "By mapping virtual CPUs (vCPUs) to physical CPU threads and execution cores",
        "By binding all VMs to Core 0 exclusively",
        "By converting CPU cores into hard drive storage space",
        "By disabling hardware multithreading"
      ],
      "c": 0,
      "hint": "Hypervisors map virtual CPUs (vCPUs) onto physical hardware execution cores."
    },
    {
      "q": "What is Second Level Address Translation (SLAT) / Extended Page Tables (EPT)?",
      "a": [
        "Hardware acceleration features that assist hypervisors in translating Guest virtual addresses to Host physical RAM",
        "Software algorithms for compressing container images",
        "Disk storage defragmentation methods",
        "Network routing protocols for virtual switches"
      ],
      "c": 0,
      "hint": "SLAT/EPT hardware accelerates double address translation (Guest Virtual -> Guest Physical -> Host Physical)."
    },
    {
      "q": "How is I/O hardware virtualized for guest operating systems?",
      "a": [
        "The hypervisor intercepts guest I/O operations and routes them through host drivers or virtual device queues",
        "Guest OS drivers directly overwrite host PCI bus registers without coordination",
        "I/O hardware is disabled completely inside virtual machines",
        "Virtual machines use paper tape readers for I/O"
      ],
      "c": 0,
      "hint": "Hypervisors provide virtual device abstractions, translating guest I/O requests into host hardware actions."
    },
    {
      "q": "In what scenario is a Virtual Machine preferred over a Container?",
      "a": [
        "When running applications that require a completely different operating system kernel (e.g., Windows on Linux)",
        "When microservice startup latency must be under 10 milliseconds",
        "When minimizing total disk space footprint is the primary goal",
        "When application code consists of simple Python scripts"
      ],
      "c": 0,
      "hint": "VMs are required when running heterogeneous operating system kernels on the same physical host."
    },
    {
      "q": "In what scenario is Containerization preferred over Virtual Machines?",
      "a": [
        "Deploying lightweight microservices that require rapid scaling and high resource density on a common kernel",
        "Emulating legacy mainframe hardware ISAs",
        "Executing real-time bare-metal kernel drivers",
        "Formatting secondary storage drives"
      ],
      "c": 0,
      "hint": "Containers excel at microservice density, fast deployment, and CI/CD application portability."
    },
    {
      "q": "How does the Host OS role expand when hosting containerized workloads?",
      "a": [
        "The Host OS manages isolation mechanisms (namespaces, cgroups) and schedules container threads across cores",
        "The Host OS turns off memory protection features",
        "The Host OS stops executing system calls",
        "The Host OS acts as a static magnetic tape reader"
      ],
      "c": 0,
      "hint": "The host kernel provides namespaces (isolation) and cgroups (resource limits) to control containerized workloads."
    },
    {
      "q": "What hardware execution feature supports hypervisors running guest kernels safely?",
      "a": [
        "Hardware Virtualization Extensions (e.g., Intel VT-x, AMD-V) adding a VMX root/non-root execution mode",
        "Floating-point register files",
        "Single-stage prefetch instruction buffers",
        "Polling-based I/O loops"
      ],
      "c": 0,
      "hint": "Hardware extensions (VT-x / AMD-V) introduce hardware privilege levels tailored for hypervisor operation."
    },
    {
      "q": "How do translation lookaside buffers (TLBs) maintain isolation between multiple running VMs?",
      "a": [
        "By tagging TLB entries with Address Space Identifiers (ASID) or Virtual Machine IDs (VMID)",
        "By clearing the entire memory chip every clock cycle",
        "By disabling TLB caching during VM execution",
        "By storing TLB entries on secondary storage"
      ],
      "c": 0,
      "hint": "VMID tagging prevents invalid cross-VM cache lookups without requiring full TLB flushes on every VM exit."
    },
    {
      "q": "How does cloud infrastructure leverage virtualization and containerization?",
      "a": [
        "By dynamically provisioning VMs and containers to achieve multi-tenant resource isolation and elasticity",
        "By requiring manual hardware setup for every web request",
        "By eliminating the need for server data centers",
        "By executing all customer workloads in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Cloud multi-tenancy and dynamic scaling rely on rapid VM/container allocation across server clusters."
    },
    {
      "q": "Which statement synthesizes the evolution of operating system hardware abstraction?",
      "a": [
        "OS abstraction evolved from physical bare metal to batch scheduling, process isolation, hypervisors, and container user-spaces",
        "OS abstraction started with containers and moved backwards to bare metal sign-up sheets",
        "Hardware virtualization eliminated the need for processor scheduling algorithms",
        "Modern containers perform all operations without hardware CPUs"
      ],
      "c": 0,
      "hint": "System abstraction progressed continuously from bare metal to batch scheduling, process isolation, virtual machines, and containerization."
    }
  ],
  "pipeline-basics": [
    {
      "q": "What is the primary mechanism by which instruction pipelining improves processor performance?",
      "a": [
        "Reducing the execution time (latency) of a single instruction",
        "Overlapping the execution of multiple instructions to increase instruction throughput",
        "Increasing the physical memory size of RAM",
        "Eliminating the need for register files"
      ],
      "c": 1,
      "hint": "Pipelining overlaps execution stages of consecutive instructions to maximize throughput, even though single-instruction latency remains similar."
    },
    {
      "q": "In a basic two-stage prefetch instruction pipeline, why does processor speed NOT double?",
      "a": [
        "Fetch time is always twice as long as execution time",
        "Execution time is generally longer than fetch time, and conditional branches invalidate prefetched instructions",
        "The prefetch buffer consumes all CPU cache",
        "Two-stage pipelines require optical buses"
      ],
      "c": 1,
      "hint": "Execution typically takes longer than fetching, and branches cause prefetch buffer flushes."
    },
    {
      "q": "What are the 5 standard stages in a classic RISC instruction pipeline?",
      "a": [
        "IF (Fetch), ID (Decode), EX (Execute), MEM (Memory Access), WB (Write Back)",
        "Fetch, Read, Add, Store, Clear",
        "Decode, Compile, Execute, Swap, Exit",
        "Load, Shift, ALU, Branch, Interrupt"
      ],
      "c": 0,
      "hint": "The classic 5-stage RISC pipeline consists of Instruction Fetch, Instruction Decode/Register Read, Execute/Address Calculation, Memory Access, and Write Back."
    },
    {
      "q": "What operation occurs during the Instruction Fetch (IF) pipeline stage?",
      "a": [
        "Reading register operands from the register file",
        "Fetching the instruction byte from memory/cache into the instruction register using the PC",
        "Computing effective memory addresses",
        "Writing arithmetic results back to destination registers"
      ],
      "c": 1,
      "hint": "The IF stage uses the Program Counter (PC) to fetch the instruction from instruction cache/memory."
    },
    {
      "q": "What takes place during the Instruction Decode / Register Read (ID) stage?",
      "a": [
        "The instruction opcode is decoded and source register operands are read from the register file",
        "The ALU performs floating-point division",
        "Data is written back to main memory",
        "The next PC address is calculated for conditional branches"
      ],
      "c": 0,
      "hint": "The ID stage decodes instruction fields and fetches register operand values."
    },
    {
      "q": "Which action is performed during the Execute (EX) stage of an arithmetic instruction?",
      "a": [
        "Reading instructions from secondary storage",
        "Performing the requested ALU operation on input operands",
        "Writing the final output to disk",
        "Generating a timer interrupt"
      ],
      "c": 1,
      "hint": "The EX stage uses the Execution Unit / ALU to perform arithmetic, logic, or address calculation operations."
    },
    {
      "q": "What happens during the Memory Access (MEM) stage of a Load instruction?",
      "a": [
        "The target memory location is read and data is retrieved for loading into a register",
        "The instruction opcode is decoded",
        "The register file is cleared",
        "The Program Counter is reset to zero"
      ],
      "c": 0,
      "hint": "During MEM stage, Load reads data from data cache/memory; Store writes data to memory."
    },
    {
      "q": "What occurs during the Write Back (WB) stage?",
      "a": [
        "The computed result or loaded memory value is written into the destination register",
        "The instruction is fetched from the cache",
        "A page fault trap is generated",
        "The instruction buffer is cleared"
      ],
      "c": 0,
      "hint": "The WB stage writes the final computational or memory result back into the target register file entry."
    },
    {
      "q": "In a 6-stage pipeline (FI, DI, CO, FO, EI, WO), what does the CO stage handle?",
      "a": [
        "Calculate Operations (CO) - computing effective memory addresses",
        "Code Optimization",
        "Cache Overwrite",
        "Compiler Ordering"
      ],
      "c": 0,
      "hint": "In 6-stage pipelines, CO stands for Calculate Operands/Addresses."
    },
    {
      "q": "What hardware component separates adjacent stages in a pipelined processor?",
      "a": [
        "Pipeline Registers (Latch Registers)",
        "Main RAM chips",
        "Optical couplers",
        "Hard drive heads"
      ],
      "c": 0,
      "hint": "Pipeline latches/registers hold intermediate state between pipeline stages on each clock cycle edge."
    },
    {
      "q": "Why must all pipeline stages ideally be balanced in execution duration?",
      "a": [
        "Because the slowest pipeline stage dictates the maximum clock cycle time of the processor",
        "To prevent memory fragmentation",
        "To allow user applications to run without system calls",
        "Because pipeline stages use identical transistors"
      ],
      "c": 0,
      "hint": "The clock cycle time (tau) is constrained by the delay of the longest (slowest) stage plus latch overhead."
    },
    {
      "q": "How does a pipelined CPU handle instructions when an execution stage requires multiple clock cycles?",
      "a": [
        "The pipeline stalls or inserts pipeline bubbles in preceding stages",
        "The CPU reboots automatically",
        "The instruction is deleted from memory",
        "The pipeline clock frequency increases dynamically by 10x"
      ],
      "c": 0,
      "hint": "Multi-cycle stage execution forces preceding stages to stall, introducing pipeline bubbles."
    },
    {
      "q": "What happens to the Program Counter (PC) during normal sequential pipeline execution?",
      "a": [
        "It increments by the instruction length (e.g., +4 bytes) every clock cycle in the IF stage",
        "It stays at 0 until all instructions finish",
        "It decrements towards negative infinity",
        "It is reset by the Write Back stage"
      ],
      "c": 0,
      "hint": "PC automatically advances to PC + 4 to fetch the next sequential instruction."
    },
    {
      "q": "How does instruction prefetching interact with memory caches?",
      "a": [
        "Prefetch units read upcoming instructions from L1 Instruction Cache into prefetch buffers ahead of execution",
        "Prefetching bypasses L1 cache and reads directly from secondary magnetic tapes",
        "Prefetching disables memory management units",
        "Prefetching converts data bytes into micro-code"
      ],
      "c": 0,
      "hint": "Instruction prefetching retrieves upcoming instruction streams from L1 I-cache to minimize IF stalls."
    },
    {
      "q": "What is the impact of an unaligned instruction fetch on the IF stage?",
      "a": [
        "It requires extra memory access cycles, stalling the pipeline IF stage",
        "It accelerates pipeline throughput by 50%",
        "It converts a 5-stage pipeline into a 2-stage pipeline",
        "It bypasses register decode"
      ],
      "c": 0,
      "hint": "Unaligned memory references span multiple cache lines, causing extra memory read stalls."
    },
    {
      "q": "Why are RISC instructions inherently easier to pipeline than CISC instructions?",
      "a": [
        "RISC instructions have fixed lengths and uniform formats, making decode and stage timing regular",
        "RISC instructions do not use registers",
        "RISC processors run without clock signals",
        "CISC instructions never access main memory"
      ],
      "c": 0,
      "hint": "Fixed-length RISC formats simplify decoding and equalize stage propagation delays."
    },
    {
      "q": "How does a CISC processor achieve efficient pipelining internally?",
      "a": [
        "By decoding complex CISC instructions into uniform internal RISC-like micro-operations (uops)",
        "By executing one CISC instruction every 10 minutes",
        "By replacing registers with magnetic core memory",
        "By disabling hardware interrupt lines"
      ],
      "c": 0,
      "hint": "Modern CISC front-ends decode complex instructions into simple fixed-size micro-ops (uops) for execution in a RISC-style pipeline."
    },
    {
      "q": "What role does the instruction register (IR) play in the IF/ID pipeline latch?",
      "a": [
        "It holds the fetched machine code instruction for the ID stage to decode on the next clock cycle",
        "It calculates floating-point square roots",
        "It stores page table base addresses",
        "It manages network socket connections"
      ],
      "c": 0,
      "hint": "The IR inside the IF/ID latch preserves the fetched instruction bits for processing by the ID stage."
    },
    {
      "q": "What is pipeline latency?",
      "a": [
        "The total time required for a single instruction to travel from the first stage to the final stage",
        "The number of instructions completed per second",
        "The clock frequency of the processor bus",
        "The capacity of the L3 cache"
      ],
      "c": 0,
      "hint": "Pipeline latency is the time elapsed for one instruction to complete all pipeline stages."
    },
    {
      "q": "What is pipeline throughput?",
      "a": [
        "The rate at which completed instructions exit the final pipeline stage per unit of time",
        "The latency of a single load instruction",
        "The capacity of the disk drive buffer",
        "The size of the register file"
      ],
      "c": 0,
      "hint": "Throughput measures completed instructions per unit of time (e.g., Instructions Per Cycle - IPC)."
    }
  ],
  "pipeline-hazards": [
    {
      "q": "What is a pipeline hazard?",
      "a": [
        "A condition that prevents the next instruction in the instruction stream from executing in its designated clock cycle",
        "A physical short-circuit on the motherboard",
        "An operating system driver error",
        "A power outage in the server room"
      ],
      "c": 0,
      "hint": "A hazard is any structural, data, or control conflict that stalls pipeline execution."
    },
    {
      "q": "What are the three main categories of pipeline hazards?",
      "a": [
        "Structural Hazards, Data Hazards, and Control Hazards",
        "Memory Hazards, Bus Hazards, and Power Hazards",
        "Compile Hazards, Link Hazards, and Run Hazards",
        "Hardware Hazards, Software Hazards, and User Hazards"
      ],
      "c": 0,
      "hint": "Pipeline hazards fall into Structural (resource contention), Data (operand dependencies), and Control (branch) hazards."
    },
    {
      "q": "What causes a structural hazard in a processor pipeline?",
      "a": [
        "Hardware resource conflicts where two pipeline stages attempt to access the same physical component simultaneously",
        "A missing register operand",
        "A conditional branch instruction",
        "A division by zero exception"
      ],
      "c": 0,
      "hint": "Structural hazards occur when hardware components (e.g., single-ported memory) cannot support simultaneous access by multiple stages."
    },
    {
      "q": "How does a unified single-ported L1 cache cause a structural hazard between IF and MEM stages?",
      "a": [
        "IF needs to fetch an instruction while MEM needs to read/write data from memory in the same clock cycle",
        "IF and MEM stages use different registers",
        "Unified cache runs at half the CPU clock speed",
        "It triggers a system kernel panic"
      ],
      "c": 0,
      "hint": "If IF reads instructions and MEM reads data from a single memory port at the same time, one stage must stall."
    },
    {
      "q": "How do modern processor architectures resolve the IF/MEM memory port structural hazard?",
      "a": [
        "By implementing a Harvard Architecture with separate L1 Instruction Cache and L1 Data Cache",
        "By executing all load instructions in user mode",
        "By disabling the IF stage during load operations",
        "By replacing RAM with ROM"
      ],
      "c": 0,
      "hint": "Separate L1 I-cache and L1 D-cache allow simultaneous instruction fetching and data access."
    },
    {
      "q": "What is a data hazard?",
      "a": [
        "A conflict that arises when an instruction depends on the result of a prior instruction that has not yet completed",
        "Corruption of secondary storage data sectors",
        "An invalid memory address trap",
        "Operating system page table overflow"
      ],
      "c": 0,
      "hint": "Data hazards occur when instructions read or write operands before prior dependent instructions produce their final values."
    },
    {
      "q": "What is a pipeline 'stall' or 'bubble'?",
      "a": [
        "Inserting a non-functional cycle (NOP delay) into pipeline stages to allow dependent operations to complete",
        "Turning off the CPU clock power",
        "Clearing physical RAM contents",
        "Flushing the BIOS firmware"
      ],
      "c": 0,
      "hint": "A stall bubble delays dependent pipeline stages while preserving hardware state."
    },
    {
      "q": "What is a control (branch) hazard?",
      "a": [
        "A delay caused by conditional or unconditional branch instructions that alter the sequential flow of the PC",
        "An ALU register overflow",
        "A failure of the power supply unit",
        "A memory partition alignment error"
      ],
      "c": 0,
      "hint": "Control hazards arise when the pipeline fetches instructions following a branch before the branch outcome/target is known."
    },
    {
      "q": "Why does a conditional branch cause a pipeline penalty if unpredicted?",
      "a": [
        "Because instructions fetched after the branch must be squashed/flushed if the branch is taken",
        "Because branches erase register file entries",
        "Because branch instructions execute for 1000 clock cycles",
        "Because the CPU converts branches into page faults"
      ],
      "c": 0,
      "hint": "If a branch is taken, speculatively fetched sequential instructions in IF/ID stages are invalid and must be flushed."
    },
    {
      "q": "What is 'pipeline flushing'?",
      "a": [
        "Clearing speculative instructions from pipeline stage latches when a branch misprediction occurs",
        "Washing the physical CPU die with chemical solvent",
        "Overwriting all main memory with zeros",
        "Disabling thread scheduling in the OS"
      ],
      "c": 0,
      "hint": "Flushing converts invalid speculatively fetched instructions into NOP bubbles upon a branch misprediction."
    },
    {
      "q": "Which hardware unit is responsible for identifying pipeline hazards and inserting stalls?",
      "a": [
        "Hazard Detection Unit",
        "Floating-Point Divider",
        "Direct Memory Access Controller",
        "Interrupt Vector Table"
      ],
      "c": 0,
      "hint": "The Hazard Detection Unit monitors pipeline register fields to insert stalls or signal forwarding logic."
    },
    {
      "q": "What is the pipeline performance cost of a 3-cycle branch hazard penalty?",
      "a": [
        "3 wasted clock cycles (bubbles) whenever a branch misprediction occurs",
        "A 3% drop in CPU RAM capacity",
        "3 additional register files",
        "3 seconds of OS execution delay"
      ],
      "c": 0,
      "hint": "A 3-cycle branch penalty introduces 3 empty bubble cycles in the pipeline throughput."
    },
    {
      "q": "How does increasing pipeline depth (more stages) affect branch misprediction penalties?",
      "a": [
        "Deeper pipelines increase branch penalty cycles because target resolution occurs later in the pipeline",
        "Deeper pipelines eliminate branch penalties entirely",
        "Deeper pipelines decrease clock cycle times to zero",
        "Deeper pipelines remove the need for Program Counters"
      ],
      "c": 0,
      "hint": "In deeper pipelines, branch outcomes are resolved in later stages (e.g., stage 7 instead of stage 3), increasing misprediction flush cycles."
    },
    {
      "q": "Which instruction sequence demonstrates a classic data hazard?",
      "a": [
        "`ADD R1, R2, R3` followed immediately by `SUB R4, R1, R5`",
        "`ADD R1, R2, R3` followed by `NOP` 10 times",
        "`MOV R1, 0` followed by `MOV R2, 0`",
        "`JMP 1000` followed by `JMP 2000`"
      ],
      "c": 0,
      "hint": "`SUB` needs `R1` produced by `ADD`. In a basic pipeline, `ADD` writes `R1` in stage 5, but `SUB` reads `R1` in stage 2."
    },
    {
      "q": "What is a structural hazard caused by execution unit contention?",
      "a": [
        "Multiple pipeline stages attempting to use a shared non-pipelined floating-point multiplier concurrently",
        "Multiple CPUs executing different user programs",
        "Memory management unit page table lookup",
        "Secondary hard drive sector write operations"
      ],
      "c": 0,
      "hint": "If a complex execution unit (e.g., FP divider) is non-pipelined, subsequent instructions requiring that unit must stall."
    },
    {
      "q": "How does instruction reordering by a compiler mitigate pipeline hazards?",
      "a": [
        "By placing independent instructions between dependent operations to fill stall cycles productively",
        "By converting all instructions into branch instructions",
        "By reducing physical memory access speeds",
        "By disabling hardware interrupt handlers"
      ],
      "c": 0,
      "hint": "Compilers reorder independent instructions into stall slots, preserving program logic while eliminating bubbles."
    },
    {
      "q": "What is the effect of a pipeline hazard on Instruction Per Cycle (IPC)?",
      "a": [
        "It lowers average IPC below the ideal peak throughput",
        "It increases peak IPC to infinity",
        "It has no effect on IPC",
        "It doubles clock cycle frequency"
      ],
      "c": 0,
      "hint": "Stalls introduced by hazards waste clock cycles, dropping real-world IPC below theoretical peak."
    },
    {
      "q": "Why are branch hazards particularly costly in wide superscalar pipelines?",
      "a": [
        "Because flushing a wide pipeline squashes multiple parallel instructions per wasted cycle",
        "Because superscalar pipelines do not have registers",
        "Because branches cannot be executed on superscalar CPUs",
        "Because wide pipelines do not use clock signals"
      ],
      "c": 0,
      "hint": "In a 4-wide superscalar pipeline, a 3-cycle misprediction flush squashes 12 potential instruction execution slots."
    },
    {
      "q": "What software technique can eliminate control hazards for small loops?",
      "a": [
        "Loop unrolling",
        "Virtual memory paging",
        "Interrupt vectoring",
        "System call trapping"
      ],
      "c": 0,
      "hint": "Loop unrolling replicates loop bodies, reducing branch instruction frequency and associated control hazards."
    },
    {
      "q": "How do modern CPUs minimize structural hazards in execution stages?",
      "a": [
        "By fully pipelining functional units (ALUs, FP multipliers) and duplicating critical execution hardware",
        "By running execution stages sequentially in uniprogramming mode",
        "By removing execution units from the CPU",
        "By executing operations inside main memory chips"
      ],
      "c": 0,
      "hint": "Pipelining functional units allows new inputs every clock cycle, preventing execution unit structural contention."
    }
  ],
  "dependencies": [
    {
      "q": "What is a Read-After-Write (RAW) data dependency (True Dependency)?",
      "a": [
        "Instruction B reads a register operand that Instruction A has not yet written",
        "Instruction B writes a register before Instruction A reads it",
        "Instruction B writes a register before Instruction A writes it",
        "Instruction B fetches code from secondary storage"
      ],
      "c": 0,
      "hint": "A RAW dependency is a true data flow dependency: B needs the output produced by A."
    },
    {
      "q": "What is a Write-After-Read (WAR) hazard (Anti-dependency)?",
      "a": [
        "Instruction B attempts to write a destination register before Instruction A reads its old value",
        "Instruction B reads a value before Instruction A writes it",
        "Instruction B branches to an invalid target",
        "Instruction B fetches data from L1 cache"
      ],
      "c": 0,
      "hint": "WAR occurs when B writes a register that A needs to read. In basic in-order pipelines WAR is naturally avoided, but arises in Out-of-Order engines."
    },
    {
      "q": "What is a Write-After-Write (WAW) hazard (Output Dependency)?",
      "a": [
        "Instruction B attempts to write a destination register before Instruction A writes its output to the same register",
        "Instruction B reads data written by Instruction A",
        "Instruction B triggers a page fault",
        "Instruction B stalls the IF stage"
      ],
      "c": 0,
      "hint": "WAW occurs when two instructions write to the same target register out of program order."
    },
    {
      "q": "What hardware technique resolves RAW hazards without inserting pipeline stall bubbles?",
      "a": [
        "Register Forwarding (Bypassing)",
        "Virtual Memory Compaction",
        "Interrupt Vectoring",
        "Dynamic Page Table Lookup"
      ],
      "c": 0,
      "hint": "Register forwarding routes computed results directly from pipeline stage outputs (EX/MEM or MEM/WB) back to execution inputs."
    },
    {
      "q": "How does EX-to-EX register forwarding work?",
      "a": [
        "The ALU output from the EX stage of Instruction A is fed directly to the ALU input multiplexer of Instruction B in the next cycle",
        "Data is written to main memory and re-read",
        "Data is transferred over a network socket",
        "The Program Counter is reset"
      ],
      "c": 0,
      "hint": "Forwarding paths connect EX/MEM pipeline latches back to ALU input MUXes, bypassing register file write-back delay."
    },
    {
      "q": "What is a Load-Use Data Hazard?",
      "a": [
        "A RAW hazard where an instruction immediately depends on data fetched by a preceding Load instruction",
        "A branch hazard caused by a load instruction",
        "Writing data directly to magnetic disk",
        "Fetching instructions from ROM"
      ],
      "c": 0,
      "hint": "A Load-Use hazard occurs when Instruction B needs data being retrieved from memory by a preceding Load instruction."
    },
    {
      "q": "Why CANNOT hardware forwarding completely eliminate a stall for a Load-Use hazard in a classic 5-stage pipeline?",
      "a": [
        "Because loaded data is only available at the end of the MEM stage, which occurs after the dependent instruction's EX stage needs it",
        "Because Load instructions do not use registers",
        "Because forwarding wires cannot carry load data",
        "Because Load instructions execute in User Mode only"
      ],
      "c": 0,
      "hint": "Data from a Load is available at the end of MEM stage. The subsequent instruction needs it at the start of EX stage, requiring at least 1 stall bubble even with forwarding."
    },
    {
      "q": "What is the minimal stall penalty for a Load-Use hazard when register forwarding is enabled?",
      "a": [
        "1 clock cycle bubble",
        "10 clock cycles",
        "0 clock cycles",
        "100 clock cycles"
      ],
      "c": 0,
      "hint": "With forwarding, a Load-Use hazard requires exactly 1 stall bubble cycle before data can be forwarded from MEM/WB to EX."
    },
    {
      "q": "How can a compiler eliminate a 1-cycle Load-Use stall bubble?",
      "a": [
        "By scheduling an independent instruction between the Load instruction and the dependent instruction",
        "By removing the Load instruction completely",
        "By increasing CPU voltage",
        "By executing the Load in kernel mode"
      ],
      "c": 0,
      "hint": "Compilers reorder independent code into the slot after a Load to absorb the 1-cycle latency."
    },
    {
      "q": "Which pipeline control signals govern register forwarding multiplexers?",
      "a": [
        "Forwarding Unit control signals based on comparing source and destination register specifiers across stage latches",
        "Hard drive sector signals",
        "Power supply voltage control signals",
        "User mode execution switches"
      ],
      "c": 0,
      "hint": "The Forwarding Unit compares destination registers in EX/MEM and MEM/WB latches with source registers in ID/EX latches."
    },
    {
      "q": "Under what register condition is forwarding bypassed (not activated)?",
      "a": [
        "When the destination register is the Hardwired Zero Register (`R0` / `x0`) or reg-write control is disabled",
        "When running floating-point additions",
        "When the CPU clock is active",
        "When instructions are fetched from L1 cache"
      ],
      "c": 0,
      "hint": "Writes to `R0` (which always holds zero) do not trigger forwarding logic."
    },
    {
      "q": "What is Register Renaming?",
      "a": [
        "A hardware technique that maps architectural register names to a larger pool of physical registers to eliminate WAR and WAW false dependencies",
        "Renaming variable names in C source code",
        "Changing hard drive volume labels",
        "Re-assigning IP addresses"
      ],
      "c": 0,
      "hint": "Register renaming eliminates anti-dependencies (WAR) and output dependencies (WAW) by mapping specifiers to physical registers."
    },
    {
      "q": "Why are WAR and WAW dependencies called 'False Dependencies' (Name Dependencies)?",
      "a": [
        "Because they result from reusing register names rather than actual data flow requirements between instructions",
        "Because they do not exist in computer architecture",
        "Because compiler errors cause them",
        "Because they occur only in ROM memory"
      ],
      "c": 0,
      "hint": "WAR/WAW arise purely because finite register names are reused; allocation to distinct physical registers resolves them."
    },
    {
      "q": "How does a Data Dependency Graph (DAG) assist compiler instruction scheduling?",
      "a": [
        "It maps true data dependencies between instructions to identify safe reordering opportunities",
        "It computes page table entry offsets",
        "It draws graphical images on user displays",
        "It generates hardware clock signals"
      ],
      "c": 0,
      "hint": "DAGs illustrate dependencies, enabling compilers to schedule code without violating program semantics."
    },
    {
      "q": "In a pipeline without forwarding, how many stall cycles occur for an `ADD R1, R2, R3` followed immediately by `SUB R4, R1, R5`?",
      "a": [
        "2 stall cycles (waiting for WB stage to write R1)",
        "0 stall cycles",
        "10 stall cycles",
        "50 stall cycles"
      ],
      "c": 0,
      "hint": "Without forwarding, `SUB` must wait in ID while `ADD` finishes EX and MEM to write `R1` back in WB (2 stall cycles)."
    },
    {
      "q": "What hardware component detects register matching between stage latches for forwarding?",
      "a": [
        "Digital equality comparators inside the Forwarding Unit",
        "Floating-point square-root units",
        "Dynamic RAM refresh counters",
        "Interrupt vector tables"
      ],
      "c": 0,
      "hint": "Comparators check if `EX/MEM.RegisterRd == ID/EX.RegisterRs`."
    },
    {
      "q": "How does MEM-to-EX forwarding operate?",
      "a": [
        "Data written to the MEM/WB latch by a memory load or ALU operation is forwarded to the EX stage input multiplexer",
        "Data is fetched from secondary hard drive sectors",
        "Instructions are re-decoded in the IF stage",
        "The interrupt service routine is triggered"
      ],
      "c": 0,
      "hint": "MEM-to-EX paths forward data from the MEM/WB latch to instructions arriving at the EX stage."
    },
    {
      "q": "What is 'delayed load' scheduling in early RISC processors?",
      "a": [
        "A ISA rule requiring compiler insertion of NOPs or independent instructions after every Load",
        "Delaying memory read operations until system reboot",
        "Executing Load instructions in background threads",
        "Loading software from magnetic tape drives"
      ],
      "c": 0,
      "hint": "Architectures with delayed load semantics require the software/compiler to ensure the slot following a Load is independent."
    },
    {
      "q": "What happens if both EX/MEM and MEM/WB forward to the same source register?",
      "a": [
        "The Forwarding Unit prioritizes the most recent instruction result (EX/MEM hazard priority over MEM/WB)",
        "The CPU crashes immediately",
        "Both values are added together",
        "The register is set to zero"
      ],
      "c": 0,
      "hint": "The hazard unit selects the newest result (EX/MEM) to preserve correct sequential semantics."
    },
    {
      "q": "How does register forwarding impact pipeline execution time?",
      "a": [
        "It significantly decreases CPI by removing RAW data stall cycles",
        "It increases clock cycle time by 500%",
        "It doubles memory storage requirements",
        "It forces all instructions to run sequentially without pipelining"
      ],
      "c": 0,
      "hint": "Forwarding eliminates most RAW stalls, bringing CPI closer to the ideal 1.0 throughput."
    }
  ],
  "branch-ilp": [
    {
      "q": "What is Branch Prediction?",
      "a": [
        "A hardware technique that guesses the outcome of a conditional branch instruction before it is resolved",
        "Predicting when a hard drive will fail",
        "Estimating software development costs",
        "Calculating arithmetic square roots"
      ],
      "c": 0,
      "hint": "Branch prediction speculatively guesses whether a branch is Taken or Not-Taken to keep the IF stage active."
    },
    {
      "q": "What is Static Branch Prediction?",
      "a": [
        "Fixed prediction rules determined at compile time or hardcoded in hardware (e.g., Predict Not-Taken)",
        "Hardware predictors that dynamically update state tables during execution",
        "Random guessing by the ALU",
        "Predicting branches using network ping times"
      ],
      "c": 0,
      "hint": "Static branch prediction uses fixed rules (e.g., always predict not-taken, or BTFNT) regardless of execution history."
    },
    {
      "q": "What is the 'BTFNT' (Backward Taken, Forward Not-Taken) static branch prediction rule?",
      "a": [
        "Predict backward branches (e.g., loop bottom jumps) as Taken; predict forward branches (e.g., IF-conditions) as Not-Taken",
        "Predict all branches as Taken",
        "Predict forward branches as Taken and backward branches as Not-Taken",
        "Flip a coin on every branch"
      ],
      "c": 0,
      "hint": "BTFNT exploits program structure: loop back-edges usually repeat (Taken), while forward error-checks usually pass (Not-Taken)."
    },
    {
      "q": "What is Dynamic Branch Prediction?",
      "a": [
        "Hardware mechanisms that track runtime execution history of branches to make predictions",
        "Compiling source code during system boot",
        "Changing processor voltage levels",
        "Re-writing hard drive sectors"
      ],
      "c": 0,
      "hint": "Dynamic branch prediction uses runtime execution history stored in hardware tables (e.g., BHT, PHT)."
    },
    {
      "q": "How does a 1-bit dynamic branch predictor operate?",
      "a": [
        "It records the last outcome of a branch (0=Not-Taken, 1=Taken) and predicts the exact same outcome next time",
        "It flips a 1-bit coin on every branch",
        "It uses 1-bit to store page table addresses",
        "It predicts 1 branch every 10 minutes"
      ],
      "c": 0,
      "hint": "A 1-bit predictor remembers the previous outcome and predicts it will repeat."
    },
    {
      "q": "What is a major limitation of a 1-bit dynamic branch predictor in nested loops?",
      "a": [
        "It mispredicts twice per loop execution (on first entry and loop exit)",
        "It cannot store taken branch addresses",
        "It requires 1 GB of RAM",
        "It disables hardware prefetching"
      ],
      "c": 0,
      "hint": "In a loop, a 1-bit predictor mispredicts on the final exit (sets to Not-Taken) and mispredicts again on the first iteration next call."
    },
    {
      "q": "How does a 2-bit saturating counter branch predictor overcome the 1-bit predictor weakness?",
      "a": [
        "It requires two consecutive mispredictions to flip its prediction state",
        "It uses two CPUs to process branches",
        "It predicts two instructions simultaneously",
        "It doubles clock cycle frequency"
      ],
      "c": 0,
      "hint": "A 2-bit predictor has four states (Strongly Taken, Weakly Taken, Weakly Not-Taken, Strongly Not-Taken) and resists flipping on a single loop exit."
    },
    {
      "q": "What are the 4 states of a classic 2-bit saturating counter state machine?",
      "a": [
        "00 (Strongly Not-Taken), 01 (Weakly Not-Taken), 10 (Weakly Taken), 11 (Strongly Taken)",
        "Fetch, Decode, Execute, WriteBack",
        "Read, Write, Execute, Clear",
        "High, Medium, Low, Off"
      ],
      "c": 0,
      "hint": "The 2-bit counter transitions between 00, 01, 10, and 11 based on actual branch outcomes."
    },
    {
      "q": "What is a Branch Target Buffer (BTB)?",
      "a": [
        "A high-speed hardware cache that stores target addresses of recently taken branches",
        "A secondary disk storage partition",
        "An OS queue for ready processes",
        "A register file for floating-point operands"
      ],
      "c": 0,
      "hint": "The BTB caches predicted target PC addresses so the IF stage can fetch target instructions immediately."
    },
    {
      "q": "What is a Branch Delay Slot?",
      "a": [
        "A instruction slot immediately following a branch that is executed regardless of whether the branch is taken",
        "A hardware failure in the instruction fetch unit",
        "A 10-cycle CPU power pause",
        "A page fault trap routine"
      ],
      "c": 0,
      "hint": "In architectures with branch delay slots (e.g., MIPS), instructions in delay slots execute unconditionally after the branch."
    },
    {
      "q": "What is Speculative Execution?",
      "a": [
        "Executing instructions along a predicted branch path before knowing for certain if the branch path is correct",
        "Running software without testing for bugs",
        "Buying CPU chips on stock markets",
        "Compiling code in memory"
      ],
      "c": 0,
      "hint": "Speculative execution executes down predicted paths ahead of confirmation, rolling back state if mispredicted."
    },
    {
      "q": "What happens to speculatively executed instructions if a branch misprediction is detected?",
      "a": [
        "Their results are squashed/flushed from pipeline latches and ROB without modifying architectural registers",
        "They are permanently written to main memory",
        "The operating system reboots",
        "They are sent to secondary hard drives"
      ],
      "c": 0,
      "hint": "Speculative results are discarded cleanly so architectural state remains unaffected."
    },
    {
      "q": "What is Instruction-Level Parallelism (ILP)?",
      "a": [
        "The degree to which instructions in a program execution stream can be executed simultaneously in parallel",
        "Running multiple computer towers in a cluster",
        "Operating multiple user display monitors",
        "Compiling source code on parallel GPUs"
      ],
      "c": 0,
      "hint": "ILP measures how many instructions in a single thread can execute in parallel without dependencies."
    },
    {
      "q": "What hardware technique tracks global branch patterns across multiple distinct branch instructions?",
      "a": [
        "Gshare / Two-Level Adaptive Branch Predictor",
        "Direct Memory Access Controller",
        "Single-stage prefetch buffer",
        "Harvard L1 cache controller"
      ],
      "c": 0,
      "hint": "Gshare XORs global branch history registers with instruction PC bits to predict correlated branches."
    },
    {
      "q": "What is the theoretical maximum prediction accuracy achieved by modern dynamic branch predictors?",
      "a": [
        "90% to 98%+",
        "50%",
        "10%",
        "100% under all conditions"
      ],
      "c": 0,
      "hint": "Advanced predictors (TAGE, Gshare, Neural) achieve 90%\u00e2\u20ac\u201c98%+ prediction accuracy on real-world code."
    },
    {
      "q": "How does a Reorder Buffer (ROB) support speculative branch execution?",
      "a": [
        "It holds speculative instruction results in FIFO order, committing them to architectural registers only after branch validation",
        "It compiles assembly code to machine bytes",
        "It clears page tables during page faults",
        "It manages power distribution"
      ],
      "c": 0,
      "hint": "The ROB buffers speculative outputs and commits them in-order only after branches resolve correctly."
    },
    {
      "q": "What is 'branch misprediction penalty'?",
      "a": [
        "The total clock cycles wasted flushing the pipeline and fetching correct path instructions after a wrong branch prediction",
        "The price of buying new CPU hardware",
        "The storage size of the branch table",
        "The time taken to boot the OS"
      ],
      "c": 0,
      "hint": "Misprediction penalty reflects wasted flush cycles needed to redirect fetch to the correct target path."
    },
    {
      "q": "What is a Return Address Stack (RAS)?",
      "a": [
        "A dedicated hardware stack predictor that accurately predicts subroutine return addresses (`RET` instructions)",
        "A disk drive sector stack",
        "A network routing queue",
        "An OS process control block table"
      ],
      "c": 0,
      "hint": "A RAS pushes procedure call return addresses (`CALL`) to accurately predict `RET` target addresses."
    },
    {
      "q": "Why does code with unpredictable branches (e.g., random data checks) degrade processor performance?",
      "a": [
        "Frequent branch mispredictions trigger continuous pipeline flushes, incurring heavy misprediction cycle penalties",
        "Unpredictable branches erase CPU caches",
        "They force physical RAM chips to disconnect",
        "They cause floating-point registers to overflow"
      ],
      "c": 0,
      "hint": "Frequent mispredictions invalidate speculative work and stall execution throughput."
    },
    {
      "q": "How do branch prediction and register forwarding interact in modern pipelines?",
      "a": [
        "Branch prediction keeps fetch active while forwarding resolves data dependencies along the predicted path",
        "They destroy pipeline latches",
        "Branch prediction replaces forwarding logic",
        "Forwarding predicts branch target addresses"
      ],
      "c": 0,
      "hint": "Branch prediction prevents control stalls while forwarding prevents data stalls, optimizing pipeline flow."
    }
  ],
  "day-8-extra-1": [
    {
      "q": "What does a pipeline space-time grid diagram illustrate?",
      "a": [
        "Horizontal axis represents clock cycles; vertical axis lists sequential instructions showing stage progression",
        "Physical dimensions of silicon transistors",
        "Hard drive sector layout across disk platters",
        "Operating system process memory boundaries"
      ],
      "c": 0,
      "hint": "Pipeline timing diagrams plot instructions vertically and time (clock cycles) horizontally to visualize stage progress."
    },
    {
      "q": "In an ideal 5-stage pipeline executing 4 independent instructions without hazards, how many clock cycles are required?",
      "a": [
        "8 clock cycles (Stage 5 finishes Inst 4 at cycle 8: k + n - 1 = 5 + 4 - 1 = 8)",
        "20 clock cycles",
        "4 clock cycles",
        "100 clock cycles"
      ],
      "c": 0,
      "hint": "Formula: Clock Cycles = k + n - 1 = 5 + 4 - 1 = 8 cycles."
    },
    {
      "q": "In a timing diagram, how is a 1-cycle pipeline stall represented for Instruction 2 at the EX stage?",
      "a": [
        "Instruction 2 stays in ID stage for an extra cycle, showing a repeated 'ID' symbol before moving to 'EX'",
        "Instruction 2 vanishes from the diagram",
        "All instructions finish at cycle 1",
        "The clock cycle axis is deleted"
      ],
      "c": 0,
      "hint": "A stall holds the instruction in its current stage (e.g., ID ID EX MEM WB), inserting a bubble cycle."
    },
    {
      "q": "In a timing diagram without forwarding, where does a RAW dependency hazard stall appear?",
      "a": [
        "Dependent instruction pauses in ID stage until preceding instruction reaches WB stage",
        "Preceding instruction moves backwards to IF stage",
        "All instructions execute in cycle 1 simultaneously",
        "The diagram displays disk I/O sectors"
      ],
      "c": 0,
      "hint": "Without forwarding, the dependent instruction stays in ID until the source register is updated in WB."
    },
    {
      "q": "How does a Taken Branch flush appear in a timing diagram?",
      "a": [
        "Instructions fetched after the branch show squashed/flushed stages (or bubbles) while target instruction enters IF",
        "The branch instruction is deleted",
        "All subsequent instructions execute in 0 cycles",
        "The clock cycle counter resets to negative infinity"
      ],
      "c": 0,
      "hint": "Flushed instructions display canceled cycles (bubbles) as fetch is redirected to the target PC."
    },
    {
      "q": "On a pipeline timing diagram, what represents the steady-state instruction completion rate of an un-stalled 5-stage pipeline?",
      "a": [
        "1 instruction completing (WB) every 1 clock cycle",
        "5 instructions completing every 1 clock cycle",
        "1 instruction completing every 5 clock cycles",
        "0 instructions completing"
      ],
      "c": 0,
      "hint": "In steady state, one instruction enters and one instruction exits (WB) every single clock cycle."
    },
    {
      "q": "How does a Load-Use hazard with forwarding appear on a 5-stage timing diagram?",
      "a": [
        "1 stall bubble in ID stage followed by MEM-to-EX forwarding in the subsequent cycle",
        "10 stall bubbles in IF stage",
        "0 stalls and instantaneous execution",
        "A complete pipeline flush"
      ],
      "c": 0,
      "hint": "Load-Use with forwarding shows 1 cycle stall in ID before EX receives forwarded MEM data."
    },
    {
      "q": "What is the cycle-by-cycle pipeline fill phase?",
      "a": [
        "The initial k - 1 clock cycles where pipeline stages fill with instructions before the first instruction completes",
        "The time taken to boot the computer",
        "The period when RAM is formatted",
        "The time taken to flush a branch"
      ],
      "c": 0,
      "hint": "Fill phase is the warm-up period (cycles 1 to k-1) before the first instruction reaches WriteBack."
    },
    {
      "q": "What is the pipeline drain phase?",
      "a": [
        "The final cycles after instruction fetch stops, where remaining in-flight instructions finish execution",
        "Draining heat from the CPU heat-sink",
        "Erasing register files",
        "Writing memory to disk"
      ],
      "c": 0,
      "hint": "Drain phase is the cool-down period where in-flight instructions drain through remaining stages."
    },
    {
      "q": "In a timing diagram for a 2-wide superscalar pipeline, how many instructions enter IF per clock cycle?",
      "a": [
        "2 instructions per cycle",
        "1 instruction per cycle",
        "10 instructions per cycle",
        "0.5 instructions per cycle"
      ],
      "c": 0,
      "hint": "A 2-wide superscalar pipeline fetches, decodes, and issues 2 instructions in parallel per clock cycle."
    },
    {
      "q": "In a timing diagram, how does an execution stage structural hazard (e.g., non-pipelined FP divide taking 3 cycles) display?",
      "a": [
        "The FP instruction holds the EX stage for 3 consecutive cycles, stalling subsequent instructions in ID",
        "The FP instruction jumps out of the CPU",
        "The EX stage disappears",
        "Preceding instructions execute twice"
      ],
      "c": 0,
      "hint": "Multi-cycle EX stages block subsequent instructions from entering EX, holding them in ID."
    },
    {
      "q": "What does a vertical column in a pipeline timing diagram represent?",
      "a": [
        "The exact state of all pipeline stages during a single specific clock cycle",
        "The total lifetime of a single instruction",
        "The physical wiring of the ALU",
        "The hard drive sector layout"
      ],
      "c": 0,
      "hint": "A vertical slice/column shows what every stage (IF, ID, EX, MEM, WB) is doing during cycle T."
    },
    {
      "q": "What does a horizontal row in a pipeline timing diagram represent?",
      "a": [
        "The stage-by-stage progression of one specific instruction across time cycles",
        "The status of all instructions in cycle 1",
        "The physical layout of RAM memory",
        "The temperature of the CPU core"
      ],
      "c": 0,
      "hint": "A horizontal row tracks a single instruction from IF through WB over time."
    },
    {
      "q": "How does register forwarding alter dependencies in a timing diagram?",
      "a": [
        "Diagonal arrows point from output stage latches (EX/MEM, MEM/WB) directly to input stages (EX) of subsequent instructions",
        "It erases horizontal rows",
        "It doubles the total instruction count",
        "It turns all instructions into branch operations"
      ],
      "c": 0,
      "hint": "Forwarding paths are depicted as diagonal data flow arrows bypassing register writeback cycles."
    },
    {
      "q": "In a 5-stage pipeline, if Instruction 1 enters IF at Cycle 1, at which cycle does it complete WB?",
      "a": [
        "Cycle 5",
        "Cycle 1",
        "Cycle 10",
        "Cycle 2"
      ],
      "c": 0,
      "hint": "Instruction 1 proceeds IF(1), ID(2), EX(3), MEM(4), WB(5), completing at cycle 5."
    },
    {
      "q": "In a timing diagram, if Instruction 1 enters IF at Cycle 1, at which cycle does Instruction 2 complete WB (assuming no hazards)?",
      "a": [
        "Cycle 6",
        "Cycle 5",
        "Cycle 10",
        "Cycle 2"
      ],
      "c": 0,
      "hint": "Instruction 2 enters IF at cycle 2 and completes WB at cycle 6."
    },
    {
      "q": "How is a NOP (No Operation) instruction depicted in a timing diagram?",
      "a": [
        "As an empty bubble or 'bubble' cycle that consumes a stage without altering architectural state",
        "As an illegal instruction fault",
        "As a page fault trap",
        "As a CPU hardware reboot"
      ],
      "c": 0,
      "hint": "NOP bubbles propagate through stages without modifying register or memory state."
    },
    {
      "q": "Why do timing diagrams assist computer architects?",
      "a": [
        "They visually diagnose hazards, stall penalties, forwarding paths, and pipeline throughput bottlenecks",
        "They compile high-level source code to binary",
        "They format hard drive storage sectors",
        "They manage user password encryption"
      ],
      "c": 0,
      "hint": "Timing diagrams provide visual traces of pipeline behavior under various hazard conditions."
    },
    {
      "q": "In a timing diagram with a 2-cycle branch penalty where branch is resolved in EX (Stage 3), which cycles are flushed?",
      "a": [
        "The two instructions speculatively fetched in IF and ID during the branch execution cycle",
        "All instructions executed in the past 10 hours",
        "The branch instruction itself",
        "The WriteBack stage of Instruction 1"
      ],
      "c": 0,
      "hint": "The 2 speculative instructions occupying IF and ID during branch EX resolution are flushed."
    },
    {
      "q": "How does a timing diagram demonstrate the performance impact of 10 stall bubbles on 100 instructions?",
      "a": [
        "Total execution cycles increase from 104 cycles (ideal) to 114 cycles",
        "Execution time drops to 0 cycles",
        "Instruction count drops to 10",
        "CPI improves to 0.01"
      ],
      "c": 0,
      "hint": "Total cycles = k + n - 1 + stalls = 5 + 100 - 1 + 10 = 114 cycles."
    }
  ],
  "day-8-extra-2": [
    {
      "q": "What is the fundamental CPU Execution Time equation?",
      "a": [
        "CPU Time = Instruction Count (IC) x Cycles Per Instruction (CPI) x Clock Cycle Time (tau)",
        "CPU Time = RAM Size / Hard Drive Speed",
        "CPU Time = Number of Cores x Voltage",
        "CPU Time = Bus Width + Cache Size"
      ],
      "c": 0,
      "hint": "CPU Time = IC * CPI * tau (or IC * CPI / Frequency)."
    },
    {
      "q": "What is the ideal Cycles Per Instruction (CPI) for a single-issue, hazard-free pipeline in steady state?",
      "a": [
        "1.0",
        "5.0",
        "0.0",
        "100.0"
      ],
      "c": 0,
      "hint": "In an ideal single-issue pipeline without stalls, 1 instruction completes per cycle (CPI = 1.0)."
    },
    {
      "q": "What is the formula for ideal pipeline speedup (Sk) of a k-stage pipeline over a non-pipelined processor for n instructions?",
      "a": [
        "Sk = (n * k) / (k + n - 1)",
        "Sk = k * n",
        "Sk = (k + n) / 2",
        "Sk = 1 / k"
      ],
      "c": 0,
      "hint": "Speedup = T_nonpipelined / T_pipelined = (n * k * tau) / ((k + n - 1) * tau) = (n * k) / (k + n - 1)."
    },
    {
      "q": "As the number of instructions (n) approaches infinity, what is the theoretical maximum speedup (Sk) of a k-stage pipeline?",
      "a": [
        "Sk approaches k (the number of pipeline stages)",
        "Sk approaches infinity",
        "Sk approaches 1.0",
        "Sk approaches 0"
      ],
      "c": 0,
      "hint": "As n -> infinity, (n * k) / (k + n - 1) -> k."
    },
    {
      "q": "Calculate the speedup of a 5-stage pipeline (k=5) over a non-pipelined CPU for n = 100 instructions (assume no hazards).",
      "a": [
        "Sk = (100 * 5) / (5 + 100 - 1) = 500 / 104 = 4.81x",
        "Sk = 1.0x",
        "Sk = 25.0x",
        "Sk = 100.0x"
      ],
      "c": 0,
      "hint": "Formula: (100 * 5) / 104 = 500 / 104 = 4.807x (approx 4.81x)."
    },
    {
      "q": "How do real-world hazards (stalls, mispredictions) impact average CPI?",
      "a": [
        "They increase average CPI above 1.0 (CPI = 1.0 + Stall Cycles per Instruction)",
        "They reduce average CPI to 0",
        "They double the clock frequency",
        "They reduce instruction count"
      ],
      "c": 0,
      "hint": "Hazards add stall cycles: CPI_real = CPI_ideal + CPI_stalls = 1.0 + Stalls/Instruction."
    },
    {
      "q": "What is Pipeline Efficiency (Ek)?",
      "a": [
        "Ek = Speedup / k = Sk / k (measures how close the pipeline operates to its theoretical maximum speedup)",
        "Ek = Hard Drive Free Space / RAM",
        "Ek = Voltage * Current",
        "Ek = Number of Pins / Cores"
      ],
      "c": 0,
      "hint": "Pipeline efficiency measures speedup relative to stage count: Ek = Sk / k."
    },
    {
      "q": "As instruction count n approaches infinity in an ideal k-stage pipeline, what does Pipeline Efficiency (Ek) approach?",
      "a": [
        "1.0 (100% efficiency)",
        "0.0",
        "k",
        "50%"
      ],
      "c": 0,
      "hint": "As n -> infinity, Sk -> k, so Ek = Sk / k -> k / k = 1.0 (100%)."
    },
    {
      "q": "Why does increasing pipeline stage depth (e.g., from 5 stages to 30 stages) eventually yield diminishing returns?",
      "a": [
        "Pipeline latch overhead delays, imbalance between thin stages, and higher branch misprediction penalties",
        "RAM runs out of space",
        "CPU clock frequency drops to zero",
        "Hard drive storage decays"
      ],
      "c": 0,
      "hint": "Latch setup/hold times become a large percentage of stage cycle time, and deeper branches incur heavier flush costs."
    },
    {
      "q": "What is 'Superpipelining'?",
      "a": [
        "Decomposing pipeline stages into very fine-grained, short-duration stages to achieve extremely high clock frequencies",
        "Connecting multiple computers over Ethernet",
        "Running graphics cards in parallel",
        "Storing instructions on magnetic tape"
      ],
      "c": 0,
      "hint": "Superpipelining uses high stage counts (e.g., 20+ stages) to shorten clock cycle time (tau)."
    },
    {
      "q": "If clock cycle time tau = 2 ns in a 5-stage pipeline, what is the execution time for 1000 instructions (no stalls)?",
      "a": [
        "Total cycles = 5 + 1000 - 1 = 1004 cycles; Time = 1004 x 2 ns = 2008 ns (2.008 microseconds)",
        "1000 ns",
        "5000 ns",
        "10,000 ns"
      ],
      "c": 0,
      "hint": "Time = (k + n - 1) * tau = 1004 * 2 ns = 2008 ns."
    },
    {
      "q": "What is MIPS (Millions of Instructions Per Second)?",
      "a": [
        "A performance metric: MIPS = Instruction Count / (Execution Time x 10^6) = Clock Rate / (CPI x 10^6)",
        "Memory In Page System",
        "Magnetic Input Power Supply",
        "Multi Instruction Page Swap"
      ],
      "c": 0,
      "hint": "MIPS = Clock Frequency / (CPI * 10^6)."
    },
    {
      "q": "Why can MIPS be a misleading metric when comparing different instruction set architectures (ISAs)?",
      "a": [
        "Because different ISAs require different instruction counts (IC) to perform the exact same task",
        "Because MIPS measures hard drive speed",
        "Because MIPS ignores clock speed",
        "Because RISC processors do not use MIPS"
      ],
      "c": 0,
      "hint": "A RISC program may execute more simple instructions than a CISC program for the same task, making raw MIPS an unfair comparison."
    },
    {
      "q": "How does instruction cache (I-cache) miss rate impact pipeline performance?",
      "a": [
        "Cache misses stall the IF stage while fetching from main memory, dramatically increasing CPI_stalls",
        "Cache misses increase CPU clock speed",
        "Cache misses eliminate branch hazards",
        "Cache misses convert user mode to kernel mode"
      ],
      "c": 0,
      "hint": "I-cache misses require main memory access (100+ cycles), introducing massive stall bubbles into IF."
    },
    {
      "q": "Calculate the average CPI if an ideal pipeline (CPI_base = 1.0) experiences 0.2 branch stalls per instruction and 0.1 load stalls per instruction.",
      "a": [
        "CPI_avg = 1.0 + 0.2 + 0.1 = 1.3",
        "CPI_avg = 0.3",
        "CPI_avg = 3.0",
        "CPI_avg = 10.0"
      ],
      "c": 0,
      "hint": "CPI_avg = CPI_base + Branch_stalls + Load_stalls = 1.0 + 0.2 + 0.1 = 1.3."
    },
    {
      "q": "If a non-pipelined processor takes 10 ns per instruction and a 5-stage pipelined version has a clock cycle of 2.5 ns (including latch delay), what is the actual speedup for large n?",
      "a": [
        "Speedup = 10 ns / 2.5 ns = 4.0x (less than 5.0x due to latch overhead)",
        "Speedup = 5.0x",
        "Speedup = 1.0x",
        "Speedup = 0.5x"
      ],
      "c": 0,
      "hint": "Real speedup = T_nonpipelined_stage / T_pipelined_clock = 10 ns / 2.5 ns = 4.0x."
    },
    {
      "q": "How does Amdahl's Law apply to pipeline stage optimization?",
      "a": [
        "Overall performance improvement is limited by the fraction of execution time spent in the non-optimized pipeline stages",
        "Speedup is always equal to core count",
        "Adding memory doubles CPU speed",
        "Pipeline stages consume 100% of power"
      ],
      "c": 0,
      "hint": "Optimizing one stage yields overall speedup limited by the un-optimized remaining stages."
    },
    {
      "q": "What is Instructions Per Cycle (IPC)?",
      "a": [
        "The inverse of CPI (IPC = 1 / CPI), measuring completed instructions per clock cycle",
        "Interrupts Per Code",
        "Instruction Page Cache",
        "Inter-Process Communication speed"
      ],
      "c": 0,
      "hint": "IPC = 1 / CPI. In superscalar pipelines, IPC can exceed 1.0."
    },
    {
      "q": "In a 4-wide superscalar pipeline running at 3 GHz, what is the theoretical peak performance in MIPS?",
      "a": [
        "Peak MIPS = Peak IPC x Clock Rate = 4 x 3000 MHz = 12,000 MIPS",
        "3,000 MIPS",
        "750 MIPS",
        "100 MIPS"
      ],
      "c": 0,
      "hint": "Peak MIPS = 4 instructions/cycle * 3000 Million cycles/sec = 12,000 MIPS."
    },
    {
      "q": "What design tradeoff summarizes processor pipeline optimization?",
      "a": [
        "Balancing pipeline depth (clock rate) against hazard complexity, latch delays, and branch misprediction penalties",
        "Replacing software compilers with hardware switches",
        "Eliminating secondary hard drive storage",
        "Using uniprogrammed batch monitors"
      ],
      "c": 0,
      "hint": "Architects balance stage count (clock frequency) against stall frequencies, latch overhead, and branch penalties to optimize execution time."
    }
  ],
  "risc-cisc": [
    {
      "q": "What does RISC stand for?",
      "a": [
        "Reduced Instruction Set Computer",
        "Rapid Instruction System Compiler",
        "Random Instruction Storage Core",
        "Relational Instruction Set Controller"
      ],
      "c": 0,
      "hint": "RISC stands for Reduced Instruction Set Computer."
    },
    {
      "q": "What was the primary design philosophy behind CISC (Complex Instruction Set Computer) architectures?",
      "a": [
        "To narrow the 'semantic gap' between high-level programming languages and machine instructions",
        "To eliminate hardware registers completely",
        "To enforce a strict load/store execution model",
        "To achieve 1-cycle instruction execution"
      ],
      "c": 0,
      "hint": "CISC aimed to reduce the semantic gap by providing complex hardware instructions matching high-level language constructs."
    },
    {
      "q": "How do RISC architectures prioritize CPU performance in the Execution Time equation (CPU Time = IC x CPI x tau)?",
      "a": [
        "RISC minimizes CPI (targeting 1.0) and clock cycle time tau by using simple, uniform instructions, accepting a slightly higher Instruction Count (IC)",
        "RISC minimizes Instruction Count by making single instructions perform complex multi-step operations",
        "RISC maximizes clock cycle time tau",
        "RISC eliminates the CPI variable"
      ],
      "c": 0,
      "hint": "RISC simplifies instructions to achieve CPI close to 1.0 and high clock speeds, accepting higher IC."
    },
    {
      "q": "What type of control unit logic is typically used in RISC processors?",
      "a": [
        "Microprogrammed control memory",
        "Fast hardwired control logic",
        "Software-simulated control code",
        "Optical bus control gates"
      ],
      "c": 1,
      "hint": "RISC uses hardwired control logic for single-cycle opcode execution, unlike CISC microprogram ROMs."
    },
    {
      "q": "How is transistor real estate allocated differently in a RISC die compared to a CISC die?",
      "a": [
        "RISC uses transistor budget for large register files and caches; CISC uses transistor budget for complex microcode decoding logic",
        "CISC allocates all transistors to memory caches",
        "RISC allocates 100% of transistors to hard drive interfaces",
        "CISC eliminates hardware control logic"
      ],
      "c": 0,
      "hint": "RISC saves silicon area by omitting microcode ROM, reallocating area to large register files and caches."
    },
    {
      "q": "Which of the following is a characteristic feature of a RISC instruction set?",
      "a": [
        "Variable instruction lengths from 1 to 15 bytes",
        "Fixed instruction length (typically 32 bits) and single-cycle execution for most instructions",
        "Complex memory-to-memory arithmetic operations",
        "Hundreds of specialized addressing modes"
      ],
      "c": 1,
      "hint": "RISC features fixed-length instructions (e.g. 32 bits) and simple addressing modes for single-cycle throughput."
    },
    {
      "q": "Which of the following is a classic CISC architecture?",
      "a": [
        "MIPS",
        "RISC-V",
        "x86 (Intel IA-32 / AMD64)",
        "ARMv8-A"
      ],
      "c": 2,
      "hint": "Intel x86 is a classic CISC ISA featuring variable instruction lengths and memory-to-memory operations."
    },
    {
      "q": "How do modern x86 processors (such as Intel Core or AMD Ryzen) execute CISC instructions internally?",
      "a": [
        "Hardware decoders translate complex CISC instructions into simple RISC-like micro-operations (uops)",
        "By disabling pipelining completely",
        "By running all software in an external interpreter",
        "By executing code directly from secondary storage"
      ],
      "c": 0,
      "hint": "Modern x86 chips translate CISC instructions into internal RISC-like micro-ops (uops) executed by a RISC core."
    },
    {
      "q": "Why do CISC architectures feature variable-length instructions?",
      "a": [
        "To conserve memory bandwidth and code space in early systems with scarce RAM",
        "To simplify hardware instruction decoding logic",
        "To eliminate the need for Program Counters",
        "To allow fast 1-cycle hardwired execution"
      ],
      "c": 0,
      "hint": "Variable-length instructions saved memory space when RAM was expensive and scarce in the 1970s."
    },
    {
      "q": "What addressing mode characteristic distinguishes RISC from CISC?",
      "a": [
        "RISC offers few, simple addressing modes (base+offset, register indirect); CISC offers many complex addressing modes",
        "RISC offers 50 complex memory indirect modes",
        "CISC does not support memory addresses",
        "RISC requires hard drive sector addresses"
      ],
      "c": 0,
      "hint": "RISC restricts addressing modes to simple base+offset to maintain fast 1-cycle address calculation."
    },
    {
      "q": "What is the primary trade-off of RISC code size compared to CISC code size?",
      "a": [
        "RISC binaries may be 20%\u00e2\u20ac\u201c30% larger because more simple instructions are required to perform complex operations",
        "RISC binaries are 90% smaller than CISC binaries",
        "RISC binaries cannot be saved to hard drives",
        "CISC binaries contain no machine code"
      ],
      "c": 0,
      "hint": "Simple RISC instructions mean more total instructions are needed, slightly increasing executable code size."
    },
    {
      "q": "Which of the following architectures is a modern open-source RISC ISA?",
      "a": [
        "RISC-V",
        "VAX-11/780",
        "Motorola 68000",
        "Intel 8086"
      ],
      "c": 0,
      "hint": "RISC-V is an open-source, modular RISC Instruction Set Architecture."
    },
    {
      "q": "Why were microprogrammed control units widely adopted in early CISC computers?",
      "a": [
        "Microcode allowed easy instruction additions and modification without redesigning physical hardware chips",
        "Microcode made CPUs run 100x faster than hardwired logic",
        "Microcode eliminated the need for main memory",
        "Microcode removed compiler requirements"
      ],
      "c": 0,
      "hint": "Microcode ROMs made ISA implementation flexible and simplified complex instruction decoding."
    },
    {
      "q": "What is a key advantage of RISC fixed-length instructions for hardware pipelining?",
      "a": [
        "The Instruction Fetch (IF) stage can determine next instruction boundaries and PC updates instantly without decoding",
        "It forces all instructions to take 100 clock cycles",
        "It eliminates register files",
        "It prevents branch instructions"
      ],
      "c": 0,
      "hint": "Fixed 32-bit length means PC advances by +4 every cycle without needing to decode instruction length first."
    },
    {
      "q": "In CISC architectures, what is a memory-to-memory instruction?",
      "a": [
        "An instruction that reads operands directly from RAM, performs an operation, and writes the result back to RAM",
        "An instruction that transfers data between hard drives",
        "An operation that bypasses main memory using registers",
        "A virtual memory page fault trap"
      ],
      "c": 0,
      "hint": "CISC instructions (like `ADD [mem1], [mem2]`) access memory operands directly without loading them to registers first."
    },
    {
      "q": "What impact does a large register file have on RISC execution?",
      "a": [
        "It reduces memory access traffic by keeping active scalar variables in high-speed CPU registers",
        "It increases page fault frequencies",
        "It forces the CPU to run in uniprogramming mode",
        "It eliminates the need for L1 caches"
      ],
      "c": 0,
      "hint": "Large register files keep operands local to the CPU, reducing RAM bus traffic."
    },
    {
      "q": "Which compiler requirement is more critical for RISC processors than CISC processors?",
      "a": [
        "Intelligent register allocation and instruction scheduling to avoid pipeline stalls",
        "Writing microcode ROM tables",
        "Converting source code directly to vacuum tube states",
        "Manual physical sign-up scheduling"
      ],
      "c": 0,
      "hint": "RISC relies heavily on optimizing compilers for register allocation, hazard scheduling, and loop unrolling."
    },
    {
      "q": "Why did early CISC designers focus on reducing the 'semantic gap'?",
      "a": [
        "Compilers were primitive, so high-level language operations were implemented directly in hardware/microcode",
        "To eliminate operating system kernels",
        "Because main memory operated faster than registers",
        "To make CPU hardware cheap and software expensive"
      ],
      "c": 0,
      "hint": "Complex hardware instructions simplified assembly programming when compiler code generation was basic."
    },
    {
      "q": "What is the typical CPI target of an ideal single-issue RISC pipeline?",
      "a": [
        "CPI = 1.0",
        "CPI = 10.0",
        "CPI = 0.01",
        "CPI = 100.0"
      ],
      "c": 0,
      "hint": "RISC aims for a baseline CPI of 1.0 in a single-issue pipeline."
    },
    {
      "q": "Which statement best summarizes the convergence of modern RISC and CISC design?",
      "a": [
        "Modern CPUs combine RISC micro-architectural cores with CISC front-end decoders and advanced caching",
        "CISC replaced RISC completely in mobile devices",
        "RISC discarded instruction pipelining",
        "Modern CPUs no longer use instruction sets"
      ],
      "c": 0,
      "hint": "Modern processors blend RISC core execution pipelines with legacy CISC instruction translation front-ends."
    }
  ],
  "load-store": [
    {
      "q": "What is the defining rule of a Load/Store Architecture?",
      "a": [
        "Memory is accessed ONLY via explicit Load and Store instructions; ALU operations act strictly on registers",
        "Every ALU instruction must read one operand directly from RAM",
        "Instructions load data directly into secondary hard drives",
        "Store instructions execute only in kernel mode"
      ],
      "c": 0,
      "hint": "Load/Store architectures forbid ALU operations on memory locations, restricting memory access to `LOAD` and `STORE`."
    },
    {
      "q": "In a RISC Load/Store architecture, which instruction sequence correctly computes `C = A + B` (where A, B, C are memory variables)?",
      "a": [
        "`LOAD R1, A`; `LOAD R2, B`; `ADD R3, R1, R2`; `STORE R3, C`",
        "`ADD C, A, B`",
        "`STORE A, R1`; `STORE B, R2`; `ADD R3, R1, R2`",
        "`LOAD C, ADD(A, B)`"
      ],
      "c": 0,
      "hint": "Explicit Loads bring operands to registers `R1` and `R2`, `ADD` computes `R3`, and explicit Store writes `R3` to memory `C`."
    },
    {
      "q": "Why does a Load/Store architecture simplify instruction pipeline design?",
      "a": [
        "It decouples memory access from ALU execution, ensuring uniform fixed-stage pipeline timing",
        "It eliminates the Memory Access (MEM) stage completely",
        "It allows memory reads to happen in 0 nanoseconds",
        "It removes register files"
      ],
      "c": 0,
      "hint": "Restricting memory access to specific `LOAD`/`STORE` stages keeps execution stages uniform and hazard-predictable."
    },
    {
      "q": "What structural hazard is eliminated by separating memory access from ALU operations?",
      "a": [
        "Variable-latency execution hazards in the ALU stage caused by unexpected memory wait cycles",
        "Program Counter overflow",
        "Page table deletion",
        "User mode transition faults"
      ],
      "c": 0,
      "hint": "Preventing ALU instructions from accessing RAM avoids unpredictable memory latency stalls during arithmetic operations."
    },
    {
      "q": "How does a Load-Use data hazard occur in a Load/Store architecture?",
      "a": [
        "An ALU instruction immediately uses a register being loaded from memory by the preceding Load instruction",
        "A Store instruction writes to ROM",
        "A Load instruction fetches code from a branch target",
        "Two Load instructions read the same memory byte"
      ],
      "c": 0,
      "hint": "When an instruction uses a register target right after a `LOAD`, data is not available until the end of the `MEM` stage."
    },
    {
      "q": "What is the typical latency penalty of a Load-Use hazard in a pipelined Load/Store CPU with forwarding?",
      "a": [
        "1 clock cycle stall bubble",
        "100 clock cycles",
        "0 clock cycles",
        "50 clock cycles"
      ],
      "c": 0,
      "hint": "Even with register forwarding, a 1-cycle stall bubble is required between `LOAD` and its immediate dependent instruction."
    },
    {
      "q": "How can a compiler eliminate a Load-Use stall cycle in Load/Store code?",
      "a": [
        "By reordering independent instructions into the slot immediately following the Load",
        "By replacing the Load with a Store instruction",
        "By deleting the ALU instruction",
        "By disabling hardware interrupt lines"
      ],
      "c": 0,
      "hint": "Compilers insert independent operations right after `LOAD` to absorb the 1-cycle memory load latency."
    },
    {
      "q": "In a RISC assembly language (e.g. MIPS or RISC-V), what does `LW R1, 4(R2)` perform?",
      "a": [
        "Loads 32-bit word from memory address `(R2 + 4)` into register `R1`",
        "Adds 4 to register `R1` and stores in `R2`",
        "Shifts register `R1` left by 4 bits",
        "Writes register `R1` to disk sector 4"
      ],
      "c": 0,
      "hint": "`LW R1, 4(R2)` calculates base address `R2` + offset `4`, reads memory, and loads the word into `R1`."
    },
    {
      "q": "What does `SW R3, 8(R4)` perform in a Load/Store ISA?",
      "a": [
        "Stores the contents of register `R3` into memory address `(R4 + 8)`",
        "Loads register `R3` from memory address `(R4 + 8)`",
        "Swaps register `R3` and `R4`",
        "Subtracts 8 from `R3`"
      ],
      "c": 0,
      "hint": "`SW R3, 8(R4)` writes data from register `R3` into memory at address `R4 + 8`."
    },
    {
      "q": "Why do Load/Store architectures require multi-ported register files?",
      "a": [
        "To support simultaneous reading of two source registers and writing of one destination register per cycle (2 Read / 1 Write ports)",
        "To allow RAM chips to plug directly into ALU ports",
        "To support hard drive read/write access",
        "To connect display monitors directly to registers"
      ],
      "c": 0,
      "hint": "Pipelined 3-operand instructions require 2 read ports (for source operands) and 1 write port (for result writeback) simultaneously."
    },
    {
      "q": "What is memory address alignment in a Load/Store system?",
      "a": [
        "Data objects (words, halfwords) must be stored at memory addresses that are multiples of their byte size (e.g., 4-byte words at addresses divisible by 4)",
        "Storing all memory files on hard drive track 0",
        "Aligning instruction registers with CPU power lines",
        "Setting virtual memory page tables to zero"
      ],
      "c": 0,
      "hint": "Aligned accesses (e.g., 32-bit words at 4-byte boundaries) require only single memory bus read cycles."
    },
    {
      "q": "What happens when an unaligned Load instruction is executed on an architecture that strictly requires alignment?",
      "a": [
        "The CPU generates an Alignment Fault exception/trap",
        "The data is loaded 10x faster",
        "The register file is cleared",
        "The operating system shuts down without notice"
      ],
      "c": 0,
      "hint": "Strict alignment architectures trigger an Alignment Trap when unaligned addresses are accessed."
    },
    {
      "q": "How does a Load/Store architecture facilitate compiler code optimization?",
      "a": [
        "Operands reside in explicit registers, allowing compilers to perform register allocation and data reuse without memory side effects",
        "It eliminates compiler optimization flags",
        "It automatically compiles C code to HTML",
        "It forces all variables to be saved to hard disk"
      ],
      "c": 0,
      "hint": "Explicit register operands enable clean compiler data flow analysis, register allocation, and code reordering."
    },
    {
      "q": "Which of the following operations is ILLEGAL in a pure Load/Store RISC ISA?",
      "a": [
        "`ADD R1, R2, [R3]` (adding data in memory address R3 directly to R2)",
        "`ADD R1, R2, R3`",
        "`LW R1, 0(R3)`",
        "`SW R2, 4(R3)`"
      ],
      "c": 0,
      "hint": "`ADD R1, R2, [R3]` attempts to read memory during an ALU operation, violating pure Load/Store rules."
    },
    {
      "q": "Why are Load and Store instructions the primary consumers of memory bus bandwidth in RISC systems?",
      "a": [
        "Because all data transfers between CPU registers and RAM pass exclusively through Load and Store instructions",
        "Because Load and Store instructions consume 90% of code space",
        "Because instructions are loaded from disk every clock cycle",
        "Because ALU instructions bypass registers"
      ],
      "c": 0,
      "hint": "Loads and Stores are the sole bridge between CPU registers and main memory data space."
    },
    {
      "q": "What is 'register pressure' in a Load/Store architecture?",
      "a": [
        "A condition where an application has more active variables than available physical registers, forcing 'register spilling' to memory",
        "High electrical voltage on register silicon wires",
        "High physical pressure on CPU cooling fans",
        "Overflow of the Instruction Fetch buffer"
      ],
      "c": 0,
      "hint": "Register pressure occurs when variable demand exceeds register capacity, requiring temporary memory spills."
    },
    {
      "q": "What is 'register spilling'?",
      "a": [
        "Saving an active register value to stack memory via a Store instruction to free up the register for another variable",
        "Dropping physical RAM chips on the floor",
        "Leaking data over network interfaces",
        "Clearing the Program Counter register"
      ],
      "c": 0,
      "hint": "Spilling uses `STORE` to push register contents to RAM when register shortage occurs."
    },
    {
      "q": "How does a large register file (e.g., 32 or 64 registers) mitigate register spilling?",
      "a": [
        "It allows more live variables to remain in CPU registers simultaneously, reducing Load/Store memory traffic",
        "It increases hard drive access speeds",
        "It eliminates the need for main memory",
        "It forces all variables to be written to disk"
      ],
      "c": 0,
      "hint": "More registers keep active data local, reducing `LOAD`/`STORE` spill operations."
    },
    {
      "q": "What addressing mode is used in `LW R1, 100(R2)`?",
      "a": [
        "Register Displacement (Base + Offset) Addressing Mode",
        "Immediate Addressing Mode",
        "Memory Indirect Addressing Mode",
        "PC-Relative Branch Mode"
      ],
      "c": 0,
      "hint": "`100(R2)` adds immediate displacement `100` to base register `R2`."
    },
    {
      "q": "Why do modern high-performance processors include dedicated Load/Store Queues (LSQ)?",
      "a": [
        "To buffer, execute out-of-order, and forward memory references between pending Loads and Stores dynamically",
        "To convert RISC assembly into CISC microcode",
        "To store system log files",
        "To format hard drive partitions"
      ],
      "c": 0,
      "hint": "LSQs manage memory dependency disambiguation and forward store data to younger loads dynamically."
    }
  ],
  "register-compiler": [
    {
      "q": "Why are registers the fastest storage tier in a computer memory hierarchy?",
      "a": [
        "They are integrated directly inside the CPU core on the same silicon die, operating at core clock speeds with zero bus latency",
        "They use magnetic storage platters",
        "They are located on external motherboard expansion cards",
        "They rely on optical fiber connections"
      ],
      "c": 0,
      "hint": "Registers reside directly within the CPU datapath, providing sub-nanosecond single-cycle access."
    },
    {
      "q": "What is the primary objective of compiler Register Allocation?",
      "a": [
        "Mapping an unbounded number of program variables to a bounded set of physical hardware registers while minimizing memory spills",
        "Deleting all variables from C code",
        "Writing variable names into BIOS ROM",
        "Converting floating-point numbers into text strings"
      ],
      "c": 0,
      "hint": "Register allocation assigns active variables to physical registers to minimize slow RAM memory accesses."
    },
    {
      "q": "What graph-theoretic algorithm is widely used by optimizing compilers for global register allocation?",
      "a": [
        "Graph Coloring (Chaitin's Algorithm)",
        "Dijkstra's Shortest Path Algorithm",
        "Binary Search Tree Traversal",
        "Kruskal's Minimum Spanning Tree"
      ],
      "c": 0,
      "hint": "Compiler Register Allocation models variable interference as a graph and uses Graph Coloring to assign registers."
    },
    {
      "q": "In compiler Register Coloring, what does a node in the Interference Graph represent?",
      "a": [
        "A temporary variable (virtual register) in the program",
        "A physical CPU clock pin",
        "A hard drive sector index",
        "An operating system system call"
      ],
      "c": 0,
      "hint": "Each node represents a live range of a variable (virtual register)."
    },
    {
      "q": "In compiler Register Coloring, what does an edge between two nodes in the Interference Graph represent?",
      "a": [
        "That two variables are 'live' simultaneously and cannot be assigned to the exact same physical register",
        "That two variables are added together",
        "A physical bus wire connecting memory chips",
        "A network socket connection"
      ],
      "c": 0,
      "hint": "An edge denotes interference: both variables are active concurrently, requiring distinct physical registers (colors)."
    },
    {
      "q": "What happens during Graph Coloring when the graph cannot be colored using K available physical registers?",
      "a": [
        "The compiler selects a variable node to 'spill' to memory (inserting Store and Load instructions)",
        "The compiler aborts with a hardware error",
        "The computer CPU reboots automatically",
        "The code is converted into microcode ROM"
      ],
      "c": 0,
      "hint": "If K-coloring fails, a variable node is chosen for memory spilling, simplifying the graph."
    },
    {
      "q": "What is a 'Live Range' of a variable in compiler analysis?",
      "a": [
        "The sequence of program execution statements between the first definition of a variable and its last use",
        "The lifespan of the physical CPU chip",
        "The time taken to boot the operating system",
        "The period when RAM power is turned on"
      ],
      "c": 0,
      "hint": "A variable's live range spans from its assignment (def) to its final read (use)."
    },
    {
      "q": "What architectural feature was pioneered by the UC Berkeley RISC project to reduce procedure call overhead?",
      "a": [
        "Overlapping Register Windows",
        "Microprogrammed control memory",
        "Virtual memory paging tables",
        "Unified L1 caches"
      ],
      "c": 0,
      "hint": "Register Windows provide procedural register subsets, avoiding stack push/pop overhead during function calls."
    },
    {
      "q": "In the Berkeley RISC Register Window architecture, how is a register window partitioned for a procedure?",
      "a": [
        "Parameter (In) registers, Local registers, and Temporary (Out) registers",
        "Code registers, Stack registers, Heap registers",
        "Global registers, Disk registers, Network registers",
        "User registers, Kernel registers, BIOS registers"
      ],
      "c": 0,
      "hint": "Each window contains Parameter (In), Local, and Temporary (Out) register sets."
    },
    {
      "q": "How do Overlapping Register Windows achieve zero-data-movement parameter passing during function calls?",
      "a": [
        "The 'Out' registers of the caller procedure overlap with and become the 'In' registers of the called procedure",
        "Parameters are written to hard drive sector 0",
        "Parameters are transferred over an Ethernet cable",
        "Parameters are converted to system call traps"
      ],
      "c": 0,
      "hint": "The Out registers of parent procedure N physical overlap with In registers of child procedure N+1."
    },
    {
      "q": "What hardware register points to the currently active register window in a Register Window architecture?",
      "a": [
        "Current Window Pointer (CWP)",
        "Program Counter (PC)",
        "Frame Pointer (FP)",
        "Stack Pointer (SP)"
      ],
      "c": 0,
      "hint": "The CWP register indexes the physical window set currently assigned to the active procedure."
    },
    {
      "q": "What event occurs when a function call depth exceeds the physical capacity of the circular Register Window buffer?",
      "a": [
        "Register Window Overflow Trap",
        "Division by Zero Trap",
        "Hard Drive Crash",
        "Memory Compaction Failure"
      ],
      "c": 0,
      "hint": "A Window Overflow trap fires, prompting the OS kernel to save the oldest window set to stack memory."
    },
    {
      "q": "What event occurs when returning from a function call whose register window was previously saved to memory?",
      "a": [
        "Register Window Underflow Trap",
        "Instruction Fetch Fault",
        "System Power Down",
        "Page Table Corruption"
      ],
      "c": 0,
      "hint": "A Window Underflow trap fires, prompting the OS kernel to restore the saved window set from stack memory."
    },
    {
      "q": "What is the primary hardware trade-off of implementing large Register Windows (e.g., SPARC architecture)?",
      "a": [
        "Increased silicon area, higher chip power consumption, and longer register file access delays",
        "Total elimination of main memory",
        "Inability to execute branch instructions",
        "Incompatibility with operating system kernels"
      ],
      "c": 0,
      "hint": "Large register files require significant silicon area, increase capacitive wire loads, and complicate context switches."
    },
    {
      "q": "What are 'Caller-Saved' registers in standard ABI calling conventions?",
      "a": [
        "Registers that the calling function must save to stack memory before making a function call if it needs their values afterwards",
        "Registers saved automatically by the hard drive",
        "Registers that cannot be modified by any function",
        "Registers reserved exclusively for the OS kernel"
      ],
      "c": 0,
      "hint": "Caller-saved (volatile) registers must be backed up by the caller prior to issuing a function call."
    },
    {
      "q": "What are 'Callee-Saved' registers in standard ABI calling conventions?",
      "a": [
        "Registers that the called function must preserve and restore before returning to the caller",
        "Registers cleared to zero on every instruction",
        "Registers used exclusively for system call traps",
        "Registers stored on optical discs"
      ],
      "c": 0,
      "hint": "Callee-saved (non-volatile) registers must be restored by the callee before executing the return instruction."
    },
    {
      "q": "How does compiler 'dead code elimination' improve register availability?",
      "a": [
        "It removes calculations whose results are never used, shortening variable live ranges and freeing registers",
        "It deletes C source code files",
        "It turns off physical CPU cores",
        "It formats secondary storage"
      ],
      "c": 0,
      "hint": "Eliminating unused computations frees registers and reduces interference graph edge density."
    },
    {
      "q": "How does compiler 'constant propagation' assist register allocation?",
      "a": [
        "It replaces variable register references with known constant values at compile time, eliminating register allocation for those variables",
        "It increases variable live ranges",
        "It converts all registers into float variables",
        "It forces constants to be loaded from disk"
      ],
      "c": 0,
      "hint": "Substituting constants directly eliminates register usage for static values."
    },
    {
      "q": "What is the typical size of a general-purpose register file in modern RISC architectures (like ARM64 or RISC-V RV64)?",
      "a": [
        "32 general-purpose registers (plus 32 floating-point/vector registers)",
        "2 registers",
        "1,000,000 registers",
        "0 registers"
      ],
      "c": 0,
      "hint": "Standard 64-bit RISC ISAs (ARM64, RISC-V) feature 32 general-purpose 64-bit registers."
    },
    {
      "q": "Why is compiler register optimization crucial for maximizing RISC processor throughput?",
      "a": [
        "Keeping operands in registers avoids high-latency RAM access, enabling continuous 1-cycle pipeline execution",
        "It forces all variables to be written to disk",
        "It eliminates hardware clock cycles",
        "It converts RISC instructions into CISC microcode"
      ],
      "c": 0,
      "hint": "High register hit rates keep pipeline execution fed without memory bus latency stalls."
    }
  ],
  "risc-pipeline": [
    {
      "q": "What is static compiler Instruction Scheduling?",
      "a": [
        "Reordering machine instructions at compile time to minimize pipeline stalls while maintaining program correctness",
        "Scheduling operating system processes at runtime",
        "Managing physical sign-up sheets for bare metal computers",
        "Assigning IP addresses to server nodes"
      ],
      "c": 0,
      "hint": "Static instruction scheduling reorders instructions in software to avoid hardware hazard stalls."
    },
    {
      "q": "What is the primary constraint that limits instruction reordering by a compiler?",
      "a": [
        "Preserving data flow semantics (true RAW dependencies and control flow correctness)",
        "Hard drive storage capacity",
        "CPU fan speed",
        "Display screen resolution"
      ],
      "c": 0,
      "hint": "Compilers must respect data dependencies (RAW) and control dependencies to ensure correct outputs."
    },
    {
      "q": "What is Loop Unrolling?",
      "a": [
        "Replicating the loop body multiple times in assembly code to reduce loop control overhead and expose Instruction-Level Parallelism (ILP)",
        "Deleting loops from programming languages",
        "Running a loop backwards from end to start",
        "Storing loops inside BIOS ROM"
      ],
      "c": 0,
      "hint": "Loop unrolling replicates loop iterations, reducing branch checks and increasing scheduling opportunities."
    },
    {
      "q": "How does loop unrolling reduce execution overhead?",
      "a": [
        "It decreases the total number of branch instructions and loop counter updates executed",
        "It speeds up hard drive rotational speeds",
        "It eliminates the need for CPU registers",
        "It turns off processor clock timers"
      ],
      "c": 0,
      "hint": "Unrolling by factor N executes N loop body iterations per branch test, cutting branch/increment overhead by N."
    },
    {
      "q": "Suppose a loop executes 100 times with 1 branch instruction per iteration. If unrolled by a factor of 4, how many branch instructions are executed?",
      "a": [
        "25 branch instructions",
        "100 branch instructions",
        "400 branch instructions",
        "0 branch instructions"
      ],
      "c": 0,
      "hint": "100 iterations / 4 iterations per loop = 25 branch executions."
    },
    {
      "q": "How does loop unrolling expose higher Instruction-Level Parallelism (ILP) to the compiler?",
      "a": [
        "It combines operations from adjacent iterations into a larger basic block, allowing independent instructions to be interleaved",
        "It converts scalar operations into system call traps",
        "It forces all instructions to run on secondary storage",
        "It disables pipeline register latches"
      ],
      "c": 0,
      "hint": "Larger basic blocks give compilers a bigger window of instructions to reorder and fill stall slots."
    },
    {
      "q": "What is a primary trade-off or downside of extensive Loop Unrolling?",
      "a": [
        "Code expansion (binary bloat), which can increase L1 Instruction Cache miss rates",
        "Complete loss of RAM data",
        "CPU core overheating",
        "Inability to perform floating-point math"
      ],
      "c": 0,
      "hint": "Unrolling expands binary code size, potentially exceeding L1 I-cache capacity and causing cache misses."
    },
    {
      "q": "What is a 'cleanup loop' or 'residual loop' in compiler loop unrolling?",
      "a": [
        "A small unrolled loop that handles remaining iterations when total loop count is not evenly divisible by the unroll factor",
        "Cleaning up hard drive temporary files",
        "Clearing register contents on system exit",
        "Flushing L2 cache lines"
      ],
      "c": 0,
      "hint": "If iteration count N is not divisible by unroll factor U, a residual loop handles N % U leftover iterations."
    },
    {
      "q": "What is Software Pipelining?",
      "a": [
        "A compiler optimization that reorganizes loops so that an iteration in the unrolled loop executes stages from different original iterations",
        "Connecting software programs with OS pipes",
        "Installing hardware copper pipes on CPU dies",
        "Writing programs in assembly code"
      ],
      "c": 0,
      "hint": "Software pipelining interleaves instructions from iteration i, i+1, i+2 in parallel, creating a pipeline in software."
    },
    {
      "q": "How does Software Pipelining differ from standard Loop Unrolling?",
      "a": [
        "Loop unrolling replicates full iterations; software pipelining overlaps parts of different iterations within a single loop body",
        "Software pipelining requires liquid nitrogen cooling",
        "Loop unrolling works only on CISC CPUs",
        "Software pipelining deletes all branch instructions"
      ],
      "c": 0,
      "hint": "Software pipelining structures loop bodies to execute stage-overlapped instructions from successive iterations."
    },
    {
      "q": "What is a 'Basic Block' in compiler optimization?",
      "a": [
        "A sequence of straight-line instructions with a single entry point at the beginning and a single exit point at the end",
        "A 4KB block on a hard drive",
        "A physical block of RAM chips",
        "A process control block"
      ],
      "c": 0,
      "hint": "Basic blocks have no internal branches or branch targets, making instruction reordering inside them straightforward."
    },
    {
      "q": "Why is instruction scheduling inside a small Basic Block often limited?",
      "a": [
        "Small basic blocks contain few independent instructions, offering limited opportunities to fill hazard stall slots",
        "Small basic blocks destroy register files",
        "Small basic blocks run only in kernel mode",
        "Small basic blocks take 100 cycles per instruction"
      ],
      "c": 0,
      "hint": "With only 3-5 instructions in a small basic block, true data dependencies quickly restrict valid reorderings."
    },
    {
      "q": "How does Global Instruction Scheduling overcome small basic block limitations?",
      "a": [
        "It moves instructions across branch boundaries (basic blocks) using speculative scheduling and trace scheduling",
        "It schedules instructions across multiple networked computers",
        "It rewrites the BIOS firmware",
        "It converts instructions into disk sectors"
      ],
      "c": 0,
      "hint": "Global scheduling moves independent code across branch boundaries to maximize pipeline fill."
    },
    {
      "q": "In loop scheduling, what is an 'Induction Variable'?",
      "a": [
        "A loop variable whose value changes by a fixed constant amount on each iteration (e.g., loop counter `i`)",
        "A variable stored on secondary disk drives",
        "A floating-point square root result",
        "A page table index"
      ],
      "c": 0,
      "hint": "Induction variables (like array index `i`) increment linearly per iteration and can be optimized via strength reduction."
    },
    {
      "q": "What compiler optimization replaces expensive operations (like multiplication) with cheaper operations (like addition or bit-shifts)?",
      "a": [
        "Strength Reduction",
        "Loop Unrolling",
        "Software Pipelining",
        "Dead Code Elimination"
      ],
      "c": 0,
      "hint": "Strength reduction replaces costly operations (e.g., `i * 4` -> `i << 2`) in loop bodies."
    },
    {
      "q": "How does loop unrolling interact with register allocation?",
      "a": [
        "Unrolled iterations require more temporary registers to hold simultaneous live variables, increasing register pressure",
        "Unrolling eliminates all register usage",
        "Unrolling maps all variables to hard drive sectors",
        "Unrolling forces all variables into `R0`"
      ],
      "c": 0,
      "hint": "Holding multiple unrolled iteration operands simultaneously increases variable live ranges and register demand."
    },
    {
      "q": "What is 'Loop Carried Dependency'?",
      "a": [
        "A data dependency where a statement in iteration i depends on the result of a statement executed in iteration i-1",
        "A loop saved on a USB drive",
        "A branch instruction that jumps to zero",
        "A hardware timer interrupt"
      ],
      "c": 0,
      "hint": "Loop carried dependencies occur when iteration i uses values computed by iteration i-1, limiting parallel unrolling."
    },
    {
      "q": "How can a compiler eliminate a loop carried dependency caused by an accumulator variable (e.g., `sum += A[i]`)?",
      "a": [
        "Using multiple parallel accumulator registers (e.g., `sum1`, `sum2`) in the unrolled loop and summing them at the end",
        "Deleting the sum variable",
        "Writing sum to hard drive sector 0",
        "Running the loop in kernel mode"
      ],
      "c": 0,
      "hint": "Splitting sum into partial accumulators breaks the serial RAW dependency chain across unrolled iterations."
    },
    {
      "q": "What is Trace Scheduling in compiler optimization?",
      "a": [
        "Identifying frequently executed execution paths (traces) through code and optimizing instruction scheduling along those paths",
        "Tracing physical copper wires on a motherboard",
        "Drawing software graphics traces",
        "Logging OS system calls"
      ],
      "c": 0,
      "hint": "Trace scheduling optimizes instruction order along dominant execution paths, inserting fixup code on rare branches."
    },
    {
      "q": "What ultimate benefit do compiler scheduling and loop unrolling provide to RISC processors?",
      "a": [
        "They maximize Instruction-Level Parallelism (ILP), keeping pipeline stages filled and driving average CPI closer to 1.0",
        "They eliminate the need for physical RAM",
        "They format secondary hard drive storage",
        "They convert assembly into HTML web pages"
      ],
      "c": 0,
      "hint": "Reordering and unrolling eliminate stalls and maximize instruction throughput."
    }
  ],
  "day-9-extra-1": [
    {
      "q": "What is the standard instruction encoding length in classical 32-bit RISC architectures (e.g., MIPS, ARM32, RISC-V RV32)?",
      "a": [
        "Fixed 32 bits (4 bytes) for all instructions",
        "Variable from 1 to 15 bytes",
        "Fixed 8 bits",
        "Variable depending on opcode"
      ],
      "c": 0,
      "hint": "Classical RISC ISAs enforce a uniform fixed 32-bit (4-byte) instruction encoding length."
    },
    {
      "q": "Why are RISC instruction formats designed with fixed field positions for register specifiers?",
      "a": [
        "To allow register file reading during ID stage in parallel with opcode decoding, before instruction type is fully decoded",
        "To conserve physical hard drive space",
        "To eliminate the need for ALUs",
        "To allow variable-length instructions"
      ],
      "c": 0,
      "hint": "Fixed bit positions (e.g., source registers always at bits 19-15 and 24-20) allow instant hardware register fetching."
    },
    {
      "q": "What are the primary fields present in a standard RISC Register-Type (R-Type) instruction format?",
      "a": [
        "Opcode, Destination Register (rd), Source Register 1 (rs1), Source Register 2 (rs2), and Function Code (funct)",
        "Disk Sector, RAM Frame, Page Bit, Off",
        "System Call, Interrupt Bit, Vector, Trap",
        "Header, Payload, Checksum, Trailer"
      ],
      "c": 0,
      "hint": "R-type instructions specify opcode, destination register `rd`, source registers `rs1` and `rs2`, and function modifiers."
    },
    {
      "q": "How many bits are allocated for a register specifier field in an ISA with 32 general-purpose registers?",
      "a": [
        "5 bits (since 2^5 = 32)",
        "32 bits",
        "8 bits",
        "1 bit"
      ],
      "c": 0,
      "hint": "Selecting one of 32 physical registers requires 5 bits of encoding field space (2^5 = 32)."
    },
    {
      "q": "What is an Immediate-Type (I-Type) instruction format used for?",
      "a": [
        "Operations that combine a register operand with a small constant value embedded directly inside the instruction word",
        "Writing data directly to magnetic hard drives",
        "Running system call traps",
        "Clearing physical RAM"
      ],
      "c": 0,
      "hint": "I-type formats embed an immediate numerical constant (e.g., 12-bit signed value) alongside register specifiers."
    },
    {
      "q": "What is Sign Extension when loading an immediate value from an I-Type instruction into a 32-bit ALU?",
      "a": [
        "Replicating the sign bit (most significant bit) of the immediate field across the upper bits to preserve its signed integer value",
        "Multiplying the value by -1",
        "Setting all bits to 1",
        "Clearing the register to 0"
      ],
      "c": 0,
      "hint": "Sign extension pads upper bits with 0s (for positive) or 1s (for negative) to maintain signed scalar value in 32-bit ALUs."
    },
    {
      "q": "What is a Store-Type (S-Type) instruction format in RISC-V?",
      "a": [
        "An instruction format optimized for memory stores, splitting the 12-bit immediate across two fields to keep rs1/rs2 in fixed bit locations",
        "A format for saving files to hard drives",
        "A format for setting float constants",
        "A format for system reboots"
      ],
      "c": 0,
      "hint": "S-type formats split immediate bits to preserve identical source register bit positions as R-type instructions."
    },
    {
      "q": "What is a Branch-Type (B-Type or SB-Type) instruction format used for?",
      "a": [
        "Conditional branch instructions that encode two source registers and a PC-relative branch target offset",
        "Unconditional jumps across 4 GB of memory",
        "Writing to L1 data cache",
        "Floating-point square roots"
      ],
      "c": 0,
      "hint": "B-type formats compare `rs1` and `rs2` and provide a PC-relative offset for conditional branching."
    },
    {
      "q": "What is a Jump-Type (J-Type or UJ-Type) instruction format used for?",
      "a": [
        "Unconditional jump instructions (like `JAL`) that encode a large target offset and a destination link register",
        "Reading single bytes from RAM",
        "Clearing register files",
        "Resetting CPU clock timers"
      ],
      "c": 0,
      "hint": "J-type formats dedicate maximum bit fields (e.g., 20 bits) to encode large PC-relative jump targets."
    },
    {
      "q": "What is the 'Hardwired Zero Register' (`R0` or `x0`) in RISC instruction sets?",
      "a": [
        "A dedicated general-purpose register specifier that permanently reads as 0 and discards any data written to it",
        "A register that stores hard drive error codes",
        "A register that holds the OS kernel address",
        "A register that counts clock cycles"
      ],
      "c": 0,
      "hint": "`x0` / `R0` is hardwired to zero, providing a constant 0 operand and serving as a bit bucket for discarded outputs."
    },
    {
      "q": "How is a `NOP` (No Operation) pseudo-instruction implemented in RISC assembly using the hardwired zero register?",
      "a": [
        "`ADD x0, x0, x0` (adding 0 to 0 and storing in x0, resulting in no state change)",
        "`JMP 0`",
        "`LOAD x0, [disk]`",
        "`SW x0, 0(x0)`"
      ],
      "c": 0,
      "hint": "`NOP` is synthesized as an operation with no side effects, such as `ADD x0, x0, x0` or `ADDI x0, x0, 0`."
    },
    {
      "q": "How is a register `MOV Rd, Rs` pseudo-instruction implemented in a 3-operand RISC instruction set?",
      "a": [
        "`ADD Rd, Rs, x0` (adding source register Rs to 0 and storing in Rd)",
        "`SW Rd, 0(Rs)`",
        "`LW Rd, 0(Rs)`",
        "`JAL Rd, Rs`"
      ],
      "c": 0,
      "hint": "`MOV Rd, Rs` is synthesized as `ADD Rd, Rs, x0` (or `ADDI Rd, Rs, 0`)."
    },
    {
      "q": "How is a unary `NOT Rd, Rs` (bitwise complement) operation synthesized in RISC?",
      "a": [
        "`XORI Rd, Rs, -1` (XORing Rs with all 1s)",
        "`ADD Rd, Rs, x0`",
        "`SUB Rd, x0, Rs`",
        "`MUL Rd, Rs, 0`"
      ],
      "c": 0,
      "hint": "Bitwise NOT is synthesized by XORing with -1 (all ones bitmask)."
    },
    {
      "q": "What is PC-Relative Addressing in RISC branch and jump formats?",
      "a": [
        "Calculating target addresses by adding a signed immediate offset to the current Program Counter (PC) value",
        "Reading physical RAM addresses from disk",
        "Multiplying PC by the stack pointer",
        "Setting PC equal to register R0"
      ],
      "c": 0,
      "hint": "PC-relative addressing computes target = `PC + SignExtend(offset)`, creating position-independent code."
    },
    {
      "q": "Why do 32-bit RISC instruction formats use 16-bit or 20-bit upper immediate instructions (like `LUI` - Load Upper Immediate)?",
      "a": [
        "To construct full 32-bit constant values in a register using two 32-bit instructions (`LUI` followed by `ADDI`)",
        "To access hard drive sector numbers",
        "To format physical memory frames",
        "To run floating-point divisions"
      ],
      "c": 0,
      "hint": "Since a 32-bit instruction cannot fit a 32-bit constant, `LUI` loads top 20 bits and `ADDI` adds lower 12 bits."
    },
    {
      "q": "What is a Triadic (3-Operand) instruction format?",
      "a": [
        "An instruction format specifying two source operands and one separate destination operand (`Rd = Rs1 OP Rs2`)",
        "An instruction with three opcode bytes",
        "An instruction executing across three CPUs",
        "An instruction modifying three memory addresses"
      ],
      "c": 0,
      "hint": "Triadic formats (`Rd = Rs1 + Rs2`) preserve source register contents, unlike 2-operand destructive formats (`R1 = R1 + R2`)."
    },
    {
      "q": "Why are 3-operand instruction formats preferred over 2-operand instruction formats in RISC?",
      "a": [
        "They preserve source register contents, eliminating extra `MOV` copy instructions",
        "They consume less silicon area",
        "They eliminate the need for instruction decoding",
        "They run 10x faster than 1-operand formats"
      ],
      "c": 0,
      "hint": "Separating destination `Rd` from sources `Rs1`/`Rs2` avoids overwriting input data."
    },
    {
      "q": "What is Compressed Instruction Set Encoding (e.g., ARM Thumb, RISC-V RVC 16-bit instructions)?",
      "a": [
        "Providing 16-bit alternative instruction encodings for common operations to reduce code size while expanding to 32-bit pipelines internally",
        "Compressing code files with ZIP before running",
        "Deleting branch instructions from binary files",
        "Storing instructions on secondary hard drives"
      ],
      "c": 0,
      "hint": "16-bit compressed instructions save 25%\u00e2\u20ac\u201c30% code space, expanding seamlessly in the ID stage."
    },
    {
      "q": "What field in a RISC opcode specifies sub-operations for a common primary opcode (e.g. `funct3` / `funct7` in RISC-V)?",
      "a": [
        "Function Code fields (Funct)",
        "Page Bit fields",
        "Interrupt Vector fields",
        "Base Register fields"
      ],
      "c": 0,
      "hint": "Function code fields (`funct3`, `funct7`) select specific ALU operations (ADD vs SUB vs SLT) under a shared main opcode."
    },
    {
      "q": "How does fixed instruction format decoding contribute to high clock frequencies?",
      "a": [
        "Hardware decoders use simple, shallow logic gates that decode opcodes and read register files in minimal nanoseconds",
        "Fixed formats turn off CPU clock signals",
        "Fixed formats eliminate secondary storage",
        "Fixed formats run without power supplies"
      ],
      "c": 0,
      "hint": "Simple decoding logic reduces critical path gate delays in the ID stage, supporting high clock frequencies."
    }
  ],
  "day-9-extra-2": [
    {
      "q": "What is the core concept of a Delayed Branch in RISC instruction execution?",
      "a": [
        "An instruction slot (Branch Delay Slot) immediately following a branch is ALWAYS executed regardless of whether the branch is taken",
        "Delaying branch execution by 10 minutes",
        "Branching only when physical memory is empty",
        "Executing branch instructions in secondary storage"
      ],
      "c": 0,
      "hint": "Delayed branch semantics mandate executing the instruction in the delay slot right after the branch."
    },
    {
      "q": "Why were Delayed Branches introduced in early RISC architectures (e.g., early MIPS, SPARC)?",
      "a": [
        "To keep the instruction pipeline filled and eliminate control stall cycles without requiring complex hardware branch predictors",
        "To eliminate register files",
        "To increase RAM capacity",
        "To prevent user mode execution"
      ],
      "c": 0,
      "hint": "Executing a useful instruction in the delay slot turned a potential 1-cycle branch stall into productive execution."
    },
    {
      "q": "In an architecture with 1 branch delay slot, what instruction executes immediately after a conditional branch `BEQ R1, R2, Target`?",
      "a": [
        "The instruction placed directly in the branch delay slot (sequential address PC+4)",
        "The instruction at `Target` immediately, skipping PC+4",
        "A NOP automatically inserted by the hard drive",
        "An OS kernel reboot trap"
      ],
      "c": 0,
      "hint": "The instruction at PC+4 (in the delay slot) is executed before control transfers to `Target`."
    },
    {
      "q": "How does a compiler fill a Branch Delay Slot most effectively?",
      "a": [
        "By moving a valid, independent instruction from BEFORE the branch into the delay slot (From Before strategy)",
        "By inserting a random store instruction",
        "By placing another branch inside the delay slot",
        "By clearing all CPU registers"
      ],
      "c": 0,
      "hint": "Moving an independent instruction from before the branch guarantees productive execution regardless of branch outcome."
    },
    {
      "q": "If a compiler CANNOT find an independent instruction to move into a branch delay slot, what must it insert?",
      "a": [
        "A `NOP` (No Operation) instruction",
        "A system call trap",
        "An invalid opcode",
        "A hard drive read call"
      ],
      "c": 0,
      "hint": "If no useful independent instruction can be scheduled safely, a `NOP` is inserted, acting like a standard stall."
    },
    {
      "q": "What is the 'From Target' strategy for filling a branch delay slot?",
      "a": [
        "Copying an instruction from the branch target destination into the delay slot (effective when branch is Taken)",
        "Copying code from secondary disk drives",
        "Copying the branch instruction itself",
        "Copying interrupt service routines"
      ],
      "c": 0,
      "hint": "'From Target' schedules the first instruction of the target path into the delay slot."
    },
    {
      "q": "What is the 'From Fall-Through' strategy for filling a branch delay slot?",
      "a": [
        "Copying an instruction from the sequential fall-through path into the delay slot (effective when branch is Not-Taken)",
        "Copying code from main memory frame 0",
        "Copying BIOS ROM code",
        "Copying network socket data"
      ],
      "c": 0,
      "hint": "'From Fall-Through' schedules the instruction from the sequential next path into the delay slot."
    },
    {
      "q": "What is a Branch Annulment (or Cancel-on-Mispredict) capability in delayed branch ISAs?",
      "a": [
        "A hardware feature where the delay slot instruction is squashed/cancelled if the branch outcome does not match prediction",
        "Annulled branch instructions delete C source files",
        "Cancelling physical RAM refresh cycles",
        "Disabling hard drive controllers"
      ],
      "c": 0,
      "hint": "Annulment bits cancel the delay slot instruction if the branch turns out Not-Taken (or mispredicted)."
    },
    {
      "q": "Why are branch delay slots ILLEGAL to chain (i.e., placing a branch instruction INSIDE another branch's delay slot)?",
      "a": [
        "It creates undefined hardware behavior and corrupts the Program Counter execution pipeline",
        "It increases CPU voltage by 500%",
        "It turns off physical memory",
        "It converts code into C++ source files"
      ],
      "c": 0,
      "hint": "Placing branches inside delay slots invalidates PC prediction logic and is strictly prohibited by ISAs."
    },
    {
      "q": "How does a delayed branch interact with precise interrupt/exception handling?",
      "a": [
        "It complicates precise state preservation because an exception in the delay slot requires saving two PC values (branch PC and delay PC)",
        "It eliminates all system exceptions",
        "It converts interrupts into NOPs",
        "It executes exceptions on secondary storage"
      ],
      "c": 0,
      "hint": "Handling traps during delay slot execution requires saving both current PC and target PC for accurate resumption."
    },
    {
      "q": "Why have modern RISC ISAs (like ARMv8 64-bit and RISC-V) DEPRECATED or REMOVED branch delay slots?",
      "a": [
        "High-accuracy dynamic hardware branch predictors and deep/wide pipelines make fixed single delay slots obsolete and burdensome",
        "Modern computers no longer execute branch instructions",
        "Delay slots were outlawed by software copyrights",
        "RAM memory became too slow"
      ],
      "c": 0,
      "hint": "With 95%+ dynamic branch prediction and multi-issue pipelines, single delay slots complicate out-of-order execution and yield little benefit."
    },
    {
      "q": "In an un-optimized delayed branch sequence with NOP, what is the effective branch penalty in cycles?",
      "a": [
        "1 clock cycle (the cycle consumed by executing NOP)",
        "0 clock cycles",
        "100 clock cycles",
        "50 clock cycles"
      ],
      "c": 0,
      "hint": "Filling a delay slot with `NOP` incurs a 1-cycle penalty, identical to a 1-cycle hardware stall."
    },
    {
      "q": "If a compiler successfully fills 80% of branch delay slots with useful instructions, what percentage of branch penalty cycles are eliminated?",
      "a": [
        "80%",
        "0%",
        "100%",
        "20%"
      ],
      "c": 0,
      "hint": "Filling 80% of delay slots productively recovers 80% of potential branch stall cycles."
    },
    {
      "q": "What structural pipeline change occurs when resolving branches in the ID stage (Stage 2) rather than EX stage (Stage 3)?",
      "a": [
        "Branch penalty is reduced from 2 cycles to 1 cycle (requiring only 1 delay slot)",
        "Branch penalty increases to 10 cycles",
        "Pipeline stages drop to zero",
        "Memory access is disabled"
      ],
      "c": 0,
      "hint": "Moving branch target/comparison to ID reduces branch resolution latency to 1 clock cycle."
    },
    {
      "q": "What constraint applies when moving an instruction 'From Before' a branch into its delay slot?",
      "a": [
        "The instruction must not affect the comparison operands evaluated by the branch instruction itself",
        "The instruction must be a Load instruction",
        "The instruction must be written in assembly",
        "The instruction must modify R0"
      ],
      "c": 0,
      "hint": "The delay slot instruction cannot alter registers used by the branch condition check."
    },
    {
      "q": "What assembly sequence illustrates a filled branch delay slot (using MIPS syntax)?",
      "a": [
        "`BEQ R1, R2, Target`; `ADD R3, R4, R5` (where ADD is executed unconditionally after BEQ)",
        "`BEQ R1, R2, Target`; `BEQ R3, R4, Target2`",
        "`NOP`; `NOP`",
        "`JMP 0`; `HALT`"
      ],
      "c": 0,
      "hint": "`ADD R3, R4, R5` sits in the delay slot of `BEQ` and executes while the branch target is fetched."
    },
    {
      "q": "How does a processor handle an instruction cache miss on a branch delay slot instruction?",
      "a": [
        "The pipeline stalls, preserving both the branch target state and delay slot address until cache fetch completes",
        "The delay slot instruction is skipped permanently",
        "The CPU reboots",
        "The branch is converted into a floating-point add"
      ],
      "c": 0,
      "hint": "I-cache misses in delay slots stall the pipeline, preserving PC state until memory returns the instruction."
    },
    {
      "q": "Why were multi-cycle branch delay slots (e.g., 2 or 3 delay slots) rarely implemented in computer ISAs?",
      "a": [
        "Compilers struggled to find 2 or 3 independent instructions to fill consecutive delay slots, leading to excessive NOP bloat",
        "Multi-cycle delay slots burned CPU transistors",
        "Hard drives could not store 3 instructions",
        "Multi-cycle slots disabled register files"
      ],
      "c": 0,
      "hint": "Finding multiple independent instructions per branch is difficult, leading to NOP overhead."
    },
    {
      "q": "What hardware register holds the return address during a procedure call with a delay slot (`JAL Procedure`)?",
      "a": [
        "Return Address register (RA) receives `PC + 8` (skipping the delay slot instruction at PC + 4)",
        "RA receives PC + 0",
        "RA receives hard drive sector 0",
        "RA is set to zero"
      ],
      "c": 0,
      "hint": "`JAL` sets `RA = PC + 8` so returning (`JR RA`) resumes after the delay slot instruction."
    },
    {
      "q": "What historical lesson does the evolution of delayed branches provide in computer architecture?",
      "a": [
        "Architectural features tied tightly to specific hardware pipeline depths become liabilities when micro-architectures evolve",
        "Software compilers can solve all hardware problems permanently",
        "RISC architectures never change over time",
        "Fixed delay slots eliminate the need for CPU caches"
      ],
      "c": 0,
      "hint": "Exposing specific pipeline depth quirks (like 1-cycle delay slots) in ISAs creates backward-compatibility problems when pipelines deepen."
    }
  ],
  "flynn": [
    {
      "q": "What two architectural criteria are used in Flynn's Taxonomy to classify computer systems?",
      "a": [
        "Number of Instruction Streams and Number of Data Streams",
        "Clock Speed and Hard Drive Capacity",
        "Bus Width and Memory Protection Mode",
        "Operating System Type and Compiler Version"
      ],
      "c": 0,
      "hint": "Flynn's Taxonomy categorizes computers by the number of concurrent instruction streams and data streams."
    },
    {
      "q": "What does SISD stand for in Flynn's Taxonomy?",
      "a": [
        "Single Instruction Single Data",
        "Sequential Instruction System Device",
        "Synchronous Input Storage Drive",
        "Serial Interface System Driver"
      ],
      "c": 0,
      "hint": "SISD stands for Single Instruction stream, Single Data stream (traditional uniprocessor)."
    },
    {
      "q": "Which category in Flynn's Taxonomy describes a traditional single-core processor executing one instruction stream on one data stream?",
      "a": [
        "SISD",
        "SIMD",
        "MISD",
        "MIMD"
      ],
      "c": 0,
      "hint": "A single-core uniprocessor executing a single sequential instruction stream is a SISD system."
    },
    {
      "q": "What does SIMD stand for in Flynn's Taxonomy?",
      "a": [
        "Single Instruction Multiple Data",
        "Serial Interface Memory Device",
        "Shared Instruction Multi Driver",
        "System Integrated Memory Domain"
      ],
      "c": 0,
      "hint": "SIMD stands for Single Instruction stream, Multiple Data streams."
    },
    {
      "q": "Which computing application relies heavily on SIMD architecture?",
      "a": [
        "Vector/matrix operations, image processing, graphics rendering, and AI/ML processing",
        "Single-threaded text editing",
        "Reading Job Control Language punch cards",
        "OS interrupt handler dispatching"
      ],
      "c": 0,
      "hint": "SIMD excels at vector/array processing where the same operation is applied concurrently across multiple data elements."
    },
    {
      "q": "How does a SIMD processor execute instructions across vector data elements?",
      "a": [
        "A single control unit issues one instruction that is executed simultaneously by multiple processing elements on different data",
        "Each processing element executes a completely different instruction stream",
        "Instructions are executed on magnetic tapes sequentially",
        "By running separate operating system kernels on every processing element"
      ],
      "c": 0,
      "hint": "SIMD uses a central control unit to broadcast one instruction to multiple execution units processing vector arrays."
    },
    {
      "q": "What does MISD stand for in Flynn's Taxonomy?",
      "a": [
        "Multiple Instruction Single Data",
        "Memory Integrated Storage Device",
        "Main Interface System Data",
        "Micro Instruction Serial Driver"
      ],
      "c": 0,
      "hint": "MISD stands for Multiple Instruction streams, Single Data stream."
    },
    {
      "q": "In what specialized domain is MISD architecture theoretically applied?",
      "a": [
        "Fault-tolerant redundant systems (e.g. aerospace flight computers) where multiple algorithms process the same input data stream for verification",
        "Desktop web browsers",
        "Smartphone app stores",
        "Secondary hard drive formatting"
      ],
      "c": 0,
      "hint": "MISD is rare, primarily used in fault-tolerant applications (like space shuttle guidance) running redundant software on identical input."
    },
    {
      "q": "What does MIMD stand for in Flynn's Taxonomy?",
      "a": [
        "Multiple Instruction Multiple Data",
        "Main Memory Integrated Data",
        "Multi Interface System Domain",
        "Modular Instruction Storage Driver"
      ],
      "c": 0,
      "hint": "MIMD stands for Multiple Instruction streams, Multiple Data streams."
    },
    {
      "q": "Which architectural category encompasses modern multicore CPUs, Symmetric Multiprocessors (SMP), NUMA systems, and Clusters?",
      "a": [
        "MIMD",
        "SISD",
        "MISD",
        "SIMD"
      ],
      "c": 0,
      "hint": "MIMD includes all parallel systems where independent processors execute distinct instruction streams on distinct data."
    },
    {
      "q": "What is the primary operational difference between SIMD and MIMD?",
      "a": [
        "SIMD executes ONE instruction across multiple data elements; MIMD executes MULTIPLE independent instruction streams concurrently",
        "SIMD uses secondary storage; MIMD uses RAM only",
        "MIMD operates without clock signals",
        "SIMD runs only in kernel mode"
      ],
      "c": 0,
      "hint": "SIMD uses single-instruction lockstep vector units; MIMD uses autonomous, independent CPU cores."
    },
    {
      "q": "Modern Graphics Processing Units (GPUs) are best classified under which Flynn category extension?",
      "a": [
        "SIMD / SIMT (Single Instruction Multiple Threads)",
        "SISD uniprocessor",
        "MISD redundant flight computer",
        "Single-stage prefetch buffer"
      ],
      "c": 0,
      "hint": "GPUs execute thousands of parallel threads in lockstep SIMD/SIMT pipelines."
    },
    {
      "q": "What is a Vector Processor?",
      "a": [
        "A CPU with specialized hardware instructions (e.g. AVX-512, ARM SVE) that operate on entire arrays/vectors of data in 1 cycle",
        "A processor that moves physical hard drive heads",
        "A computer that uses optical vectors instead of electricity",
        "A BIOS software routine"
      ],
      "c": 0,
      "hint": "Vector processors feature vector registers and pipelined vector ALUs for high-throughput array calculations."
    },
    {
      "q": "What is the difference between a Vector register and a standard Scalar register?",
      "a": [
        "A Scalar register holds a single data value; a Vector register holds a 1D array of multiple data elements (e.g. 512 bits = 16 x 32-bit floats)",
        "Vector registers reside on hard drives",
        "Scalar registers hold binary code only",
        "Vector registers do not require power"
      ],
      "c": 0,
      "hint": "Vector registers store multiple data slots (lanes) evaluated simultaneously by vector hardware."
    },
    {
      "q": "In MIMD systems, what is Shared Memory MIMD vs Distributed Memory MIMD?",
      "a": [
        "Shared Memory MIMD: processors share a single physical address space (RAM); Distributed Memory MIMD: processors have private RAM and communicate via messaging",
        "Shared Memory MIMD uses hard drives; Distributed Memory uses ROM",
        "Distributed Memory MIMD runs without an operating system",
        "Shared Memory MIMD uses single-stage prefetch"
      ],
      "c": 0,
      "hint": "Shared memory systems share RAM addresses (SMP/NUMA); distributed memory systems communicate via network messages (Clusters)."
    },
    {
      "q": "Which of the following is a classic example of a Shared Memory MIMD system?",
      "a": [
        "A dual-socket Intel Xeon motherboard with 64 cores sharing main RAM (SMP)",
        "A cluster of 1000 separate server chassis connected via Ethernet",
        "An 8-bit microcontroller",
        "A magnetic tape reader"
      ],
      "c": 0,
      "hint": "Symmetric Multiprocessors (SMP) share a physical address space, making them Shared Memory MIMD systems."
    },
    {
      "q": "Which of the following is a classic example of a Distributed Memory MIMD system?",
      "a": [
        "A High-Performance Computing (HPC) Cluster composed of independent server nodes communicating via MPI over InfiniBand",
        "A single-core ARM Cortex-M0 processor",
        "A SIMD vector coprocessor",
        "A hard drive buffer controller"
      ],
      "c": 0,
      "hint": "Server clusters with private memory networks (e.g., HPC systems using MPI) are Distributed Memory MIMD architectures."
    },
    {
      "q": "What is a Data Parallel application?",
      "a": [
        "An application where identical operations are performed concurrently across large collections of data elements (ideal for SIMD)",
        "An application with 0 data variables",
        "A program that runs only when the computer is turned off",
        "A process control block queue"
      ],
      "c": 0,
      "hint": "Data parallelism distributes data chunks across parallel processors executing the same program routine."
    },
    {
      "q": "What is Task Parallelism?",
      "a": [
        "Distributing distinct, independent sub-tasks or functions across different processor cores concurrently (ideal for MIMD)",
        "Running single-threaded assembly code",
        "Formatting hard drive sectors in parallel",
        "Executing sequential instruction fetch"
      ],
      "c": 0,
      "hint": "Task parallelism executes distinct threads/functions concurrently across independent cores."
    },
    {
      "q": "Why has MIMD become the dominant paradigm for general-purpose server and desktop computing?",
      "a": [
        "MIMD provides maximum flexibility for running heterogeneous multi-threaded operating systems, applications, and background processes simultaneously",
        "MIMD eliminates the need for processor caches",
        "MIMD allows computers to run without electricity",
        "MIMD replaces software compilers"
      ],
      "c": 0,
      "hint": "MIMD supports arbitrary, non-homogeneous concurrent workloads across autonomous execution cores."
    }
  ],
  "multiprocessor-org": [
    {
      "q": "What is a Symmetric Multiprocessor (SMP)?",
      "a": [
        "A standalone computer architecture with multiple identical processors sharing main memory and I/O sub-systems via a bus, with equal access time for all CPUs",
        "A cluster of computers located in different countries",
        "A system where Core 0 controls all other slave processors",
        "A single-core CPU running time-sharing software"
      ],
      "c": 0,
      "hint": "SMP systems feature symmetric CPU access to shared RAM over a shared interconnect with Uniform Memory Access (UMA)."
    },
    {
      "q": "What is Uniform Memory Access (UMA) in SMP architectures?",
      "a": [
        "Every CPU core experiences the exact same memory access latency to any physical RAM address",
        "Memory access time depends on which CPU requests the data",
        "RAM access time is randomized",
        "Access time to secondary disk drives is uniform"
      ],
      "c": 0,
      "hint": "UMA means memory access latency is identical for all processors across the system bus."
    },
    {
      "q": "What is the primary hardware scalability bottleneck of bus-based SMP systems?",
      "a": [
        "Shared system bus saturation and memory contention as processor count increases beyond 8 to 16 cores",
        "Lack of hard drive storage capacity",
        "Inability to execute user mode applications",
        "Page table entry overflow"
      ],
      "c": 0,
      "hint": "A shared bus becomes saturated when too many CPUs contend for memory bus access."
    },
    {
      "q": "What is Nonuniform Memory Access (NUMA)?",
      "a": [
        "A multiprocessing architecture where memory access time varies depending on whether the memory location is Local (on the same node/socket) or Remote (on another node/socket)",
        "An OS scheduling algorithm for hard drives",
        "A system where memory latency is always 0 ns",
        "A network protocol for display monitors"
      ],
      "c": 0,
      "hint": "NUMA partitions physical RAM across CPU sockets: local memory access is fast; remote memory access across interconnects takes longer."
    },
    {
      "q": "Why was NUMA developed to replace traditional UMA/SMP for high core-count servers?",
      "a": [
        "NUMA avoids shared bus bottlenecks by giving each CPU socket its own local memory controller and local RAM channels",
        "NUMA eliminates the need for operating systems",
        "NUMA makes hard drives spin 100x faster",
        "NUMA eliminates hardware instruction decoding"
      ],
      "c": 0,
      "hint": "NUMA scales memory bandwidth by pairing dedicated local memory controllers with processor sockets."
    },
    {
      "q": "What is Cache-Coherent NUMA (CC-NUMA)?",
      "a": [
        "A NUMA architecture that maintains hardware cache consistency seamlessly across all local and remote caches",
        "A NUMA system without CPU caches",
        "A software-simulated virtual memory pool",
        "A hard drive caching protocol"
      ],
      "c": 0,
      "hint": "CC-NUMA hardware automatically enforces cache coherence across all processors and NUMA nodes."
    },
    {
      "q": "In a CC-NUMA system, what is the latency relationship between Local memory access and Remote memory access?",
      "a": [
        "Local memory access is significantly faster (lower latency) than Remote memory access across inter-node interconnects",
        "Remote access is 10x faster than Local access",
        "Both accesses have 0 latency",
        "Remote access does not require physical wires"
      ],
      "c": 0,
      "hint": "Accessing local RAM on socket 0 is much faster than traversing inter-socket links (like QPI/UPI or Infinity Fabric) to access socket 1 RAM."
    },
    {
      "q": "What is a Computer Cluster?",
      "a": [
        "A group of independent, standalone computers (nodes) interconnected by high-speed networks, operating together as a single unified computing resource",
        "A single CPU die with multiple ALUs",
        "A folder of text files on a hard drive",
        "A collection of magnetic tape readers"
      ],
      "c": 0,
      "hint": "Clusters connect independent server nodes over high-speed networks (e.g. InfiniBand or Ethernet)."
    },
    {
      "q": "How does memory architecture differ between an SMP server and a Cluster?",
      "a": [
        "SMP shares a single physical RAM address space; Clusters consist of discrete nodes, each with private RAM, communicating via network messages",
        "SMP uses network messages; Clusters share a physical RAM bus",
        "SMP runs without RAM; Clusters run without hard drives",
        "SMP is distributed; Clusters are single-core"
      ],
      "c": 0,
      "hint": "SMP is shared-memory MIMD; Clusters are distributed-memory MIMD communicating via message passing (e.g., MPI)."
    },
    {
      "q": "What is a Single System Image (SSI) in cluster computing?",
      "a": [
        "Middleware/OS software that presents the collection of independent cluster nodes to users and applications as a single integrated computer",
        "A single JPG image saved on a server",
        "A BIOS firmware utility for monitors",
        "A single hard drive partition"
      ],
      "c": 0,
      "hint": "SSI hides cluster complexity, making the multi-node system look like a single machine to end users."
    },
    {
      "q": "What is High-Availability (HA) Clustering?",
      "a": [
        "A cluster configuration designed to provide continuous uptime by automatically failing over services from a failed node to an active standby node",
        "A cluster designed to render 3D movies only",
        "A system that turns off power during failures",
        "A single-node desktop computer"
      ],
      "c": 0,
      "hint": "HA clusters detect node failures and trigger failover to standby nodes to ensure continuous availability."
    },
    {
      "q": "What is Failover in cluster management?",
      "a": [
        "Automatically transferring active application workloads from a failed primary node to a backup secondary node",
        "Shutting down the entire computer network permanently",
        "Deleting user databases on disk errors",
        "Overclocking CPU cores until they fail"
      ],
      "c": 0,
      "hint": "Failover redirects traffic/workloads to healthy nodes when a primary server fails."
    },
    {
      "q": "What is Failback in cluster management?",
      "a": [
        "Restoring application workloads back to the primary node after it has been repaired and returned to service",
        "Rolling back operating system updates",
        "Deleting temporary disk files",
        "Formatting secondary storage drives"
      ],
      "c": 0,
      "hint": "Failback moves workloads back to the original primary server once it recovers."
    },
    {
      "q": "What is Message Passing Interface (MPI)?",
      "a": [
        "A standardized, portable message-passing library used by parallel programs to communicate data across nodes in a cluster",
        "A hardware bus wire on motherboards",
        "A web browser extension for messaging",
        "An OS kernel interrupt handler"
      ],
      "c": 0,
      "hint": "MPI is the standard programming model for distributed-memory parallel computing across cluster nodes."
    },
    {
      "q": "What is the main advantage of Clusters over large SMP systems in terms of scalability and cost?",
      "a": [
        "Clusters scale to thousands of nodes using commodity hardware components and standard networking, providing cost-effective expansion",
        "Clusters consume zero electrical power",
        "Clusters eliminate the need for software compilers",
        "Clusters run 100x faster per single core"
      ],
      "c": 0,
      "hint": "Clusters leverage off-the-shelf commodity hardware to achieve massive scale at lower cost than monolithic SMP mainframes."
    },
    {
      "q": "How does a NUMA-aware Operating System scheduler optimize thread placement?",
      "a": [
        "It schedules threads on CPU cores that are physically attached to the NUMA memory node where the thread's data resides",
        "It places all threads on socket 0 and leaves socket 1 idle",
        "It moves threads continuously across sockets every nanosecond",
        "It converts remote memory into hard drive sectors"
      ],
      "c": 0,
      "hint": "NUMA-aware scheduling maximizes local memory hits and minimizes high-latency remote interconnect traverses."
    },
    {
      "q": "What interconnect technologies are commonly used to link NUMA sockets on a motherboard?",
      "a": [
        "Intel Ultra Path Interconnect (UPI) and AMD Infinity Fabric",
        "Serial ATA (SATA) disk cables",
        "USB 2.0 cables",
        "VGA monitor cables"
      ],
      "c": 0,
      "hint": "Dedicated high-speed point-to-point interconnects (Intel UPI, AMD Infinity Fabric) link NUMA processor sockets."
    },
    {
      "q": "What interconnect technology is commonly used for low-latency node communications in HPC Clusters?",
      "a": [
        "InfiniBand or high-speed RDMA-enabled Ethernet",
        "Wi-Fi 802.11b",
        "Bluetooth 4.0",
        "Analog dial-up modems"
      ],
      "c": 0,
      "hint": "InfiniBand provides ultra-low latency and high bandwidth for inter-node MPI messaging."
    },
    {
      "q": "What is Remote Direct Memory Access (RDMA)?",
      "a": [
        "A networking feature allowing one cluster node to read/write memory directly on another node without involving either node's OS kernel",
        "A method for formatting hard drives over network",
        "An OS page table compaction tool",
        "A BIOS setup tool"
      ],
      "c": 0,
      "hint": "RDMA bypasses OS network stacks to achieve sub-microsecond memory-to-memory transfers across cluster nodes."
    },
    {
      "q": "Which system organization offers the highest degree of physical fault isolation between nodes?",
      "a": [
        "Clusters (a node crash does not bring down physical memory on other nodes)",
        "Bus-based SMP (a hardware memory bus fault crashes all cores)",
        "Uniprocessor SISD",
        "Single-stage instruction prefetch"
      ],
      "c": 0,
      "hint": "Clusters feature complete hardware independence per node, offering superior fault isolation compared to shared-memory SMP."
    }
  ],
  "cache-coherence": [
    {
      "q": "What is the Cache Coherence problem in multiprocessor systems?",
      "a": [
        "Inconsistency that arises when multiple processors maintain private cache copies of the exact same physical memory address, and one processor updates its copy",
        "Hard drive fragmentation causing slow reads",
        "Cache memory running out of power",
        "Operating system page faults"
      ],
      "c": 0,
      "hint": "Cache coherence ensures that updates to shared memory locations are propagated correctly across all private processor caches."
    },
    {
      "q": "Why does a Write-Back cache policy compound the cache coherence challenge?",
      "a": [
        "Main memory is NOT updated immediately when a cache line is modified, leaving RAM out of date relative to the modified private cache",
        "Write-back caches delete data on every cycle",
        "Write-back caches do not store dirty bits",
        "Write-back caches disable bus snooping"
      ],
      "c": 0,
      "hint": "Write-back caches hold modified data locally (dirty line) without writing immediately to RAM, creating stale memory views for other cores."
    },
    {
      "q": "What are the two primary categories of hardware cache coherence protocols?",
      "a": [
        "Snoopy (Bus-Snooping) Protocols and Directory-Based Protocols",
        "Paging Protocols and Segmentation Protocols",
        "Hard Drive Protocols and Flash Protocols",
        "User Mode Protocols and Kernel Mode Protocols"
      ],
      "c": 0,
      "hint": "Coherence protocols use either shared bus broadcasting (Snoopy) or centralized/distributed directory state tracking (Directory-based)."
    },
    {
      "q": "How does a Snoopy (Bus-Snooping) cache coherence protocol operate?",
      "a": [
        "Every private cache controller continuously monitors (snoops) the shared system bus for memory requests issued by other cores",
        "A central server manages cache reads over HTTP",
        "The operating system scheduler checks cache bits every 10 minutes",
        "Hard drive heads snoop RAM sectors"
      ],
      "c": 0,
      "hint": "Cache controllers snoop shared bus traffic to invalidate or update local copies when other cores issue writes."
    },
    {
      "q": "Why are Snoopy coherence protocols limited in scalability for large NUMA systems or clusters?",
      "a": [
        "They rely on broadcasting bus messages to all cores, which saturates interconnect bandwidth when core counts exceed 32-64",
        "They require liquid nitrogen cooling",
        "They cannot handle integer additions",
        "They destroy page table entries"
      ],
      "c": 0,
      "hint": "Broadcast traffic scales as O(N^2), saturating interconnects on high core-count systems."
    },
    {
      "q": "How does a Directory-Based cache coherence protocol operate?",
      "a": [
        "A directory data structure maintains state records of which caches hold copies of each memory block, sending targeted point-to-point messages instead of broadcasting",
        "It broadcasts messages to every computer on the Internet",
        "It writes all cache lines to hard drive sector 0",
        "It uses paper tape logs"
      ],
      "c": 0,
      "hint": "Directory protocols maintain sharing bitmasks per memory block, unicasting invalidation signals only to cores sharing that block."
    },
    {
      "q": "What does the MESI cache coherence protocol stand for?",
      "a": [
        "Modified, Exclusive, Shared, Invalid",
        "Memory, Execute, Store, Instruction",
        "Master, Enable, System, Interrupt",
        "Micro, Element, Segment, Index"
      ],
      "c": 0,
      "hint": "MESI is a 4-state coherence protocol: Modified, Exclusive, Shared, Invalid."
    },
    {
      "q": "In the MESI protocol, what does the 'Modified (M)' state signify for a cache line?",
      "a": [
        "The cache line is present ONLY in this cache and is dirty (updated relative to RAM); this cache has exclusive ownership",
        "The cache line is shared by all CPUs and matches RAM",
        "The cache line is invalid and cannot be read",
        "The cache line is saved on secondary storage"
      ],
      "c": 0,
      "hint": "Modified state means the line is dirty, valid in this private cache only, and out of date in main RAM."
    },
    {
      "q": "In the MESI protocol, what does the 'Exclusive (E)' state signify for a cache line?",
      "a": [
        "The cache line is present ONLY in this cache, but is clean (matches RAM memory); writing to it can transition to Modified without bus invalidation signals",
        "The cache line is shared across 100 caches",
        "The cache line is corrupted",
        "The cache line belongs to the OS kernel"
      ],
      "c": 0,
      "hint": "Exclusive state means clean data present in only one cache, allowing instant local write upgrade to Modified."
    },
    {
      "q": "In the MESI protocol, what does the 'Shared (S)' state signify for a cache line?",
      "a": [
        "The cache line is clean (matches RAM) and may be present in multiple private caches for read-only access",
        "The line is dirty and present in only one cache",
        "The line is invalid",
        "The line is stored on hard drive"
      ],
      "c": 0,
      "hint": "Shared state indicates clean, read-only data replicated across one or more private caches."
    },
    {
      "q": "In the MESI protocol, what does the 'Invalid (I)' state signify for a cache line?",
      "a": [
        "The cache line does not contain valid data; reading it results in a cache miss",
        "The line contains modified data",
        "The line is written to RAM",
        "The line is locked by BIOS"
      ],
      "c": 0,
      "hint": "Invalid state means the line holds no usable data (or was invalidated by another core's write)."
    },
    {
      "q": "In the MESI protocol, what action must a core take before writing to a cache line currently in the 'Shared (S)' state?",
      "a": [
        "Issue a Read-With-Intent-To-Modify (RWITM) or Invalidate signal on the bus to transition other cores' copies from Shared to Invalid",
        "Write the data directly to disk",
        "Reboot the CPU core",
        "Transition the line to Invalid locally"
      ],
      "c": 0,
      "hint": "To write to a Shared line, a core broadcasts an invalidation signal to invalidate all other copies before making the write."
    },
    {
      "q": "What is False Sharing in multi-threaded parallel programs?",
      "a": [
        "Two threads on different cores update independent variables that happen to reside on the EXACT SAME 64-byte cache line, causing continuous ping-pong invalidations",
        "Sharing fake passwords between users",
        "Hard drive sector sharing errors",
        "Page table entry duplication"
      ],
      "c": 0,
      "hint": "False sharing occurs when independent variables share a cache line, causing unnecessary coherence invalidations between cores."
    },
    {
      "q": "How does False Sharing impact parallel program performance?",
      "a": [
        "It causes severe performance degradation ('cache line bouncing') as the shared line ping-pongs between core caches in Modified state",
        "It accelerates execution speed by 10x",
        "It eliminates memory latency",
        "It turns off CPU power"
      ],
      "c": 0,
      "hint": "Continuous invalidation traffic (ping-ponging) degrades multi-threaded throughput dramatically."
    },
    {
      "q": "How can a software developer resolve False Sharing in C/C++ code?",
      "a": [
        "Padding data structures (e.g. `alignas(64)`) or using thread-local variables so independent variables occupy distinct cache lines",
        "Deleting all variables",
        "Disabling hardware caches in BIOS",
        "Running code in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Padding variables to 64-byte alignment or using thread-local accumulators prevents cache line co-location."
    },
    {
      "q": "What is the MOESI protocol extension?",
      "a": [
        "Adds the 'Owner (O)' state, allowing a dirty cache line to be shared for reading without writing back to RAM first",
        "Adds an 'Offline' state for dead cores",
        "Adds an 'Optical' state for laser buses",
        "Eliminates the Invalid state"
      ],
      "c": 0,
      "hint": "Owner state permits sharing dirty lines directly core-to-core, reducing RAM write-back traffic."
    },
    {
      "q": "What is the MESIF protocol extension (used by Intel)?",
      "a": [
        "Adds the 'Forward (F)' state, designating one specific cache in Shared state to respond to read requests on behalf of RAM",
        "Adds a 'Fault' state for corrupted lines",
        "Adds a 'File' state for secondary storage",
        "Eliminates Exclusive state"
      ],
      "c": 0,
      "hint": "Forward state designates a single reader to respond to new read requests, avoiding multi-responder bus collisions."
    },
    {
      "q": "What hardware component monitors bus traffic in a snoopy cache coherence system?",
      "a": [
        "The Cache Controller snooping logic",
        "The Floating-Point Unit",
        "The Hard Drive Controller",
        "The Operating System Scheduler"
      ],
      "c": 0,
      "hint": "Each core's private cache controller includes dedicated snoop logic wired to the shared interconnect."
    },
    {
      "q": "What is a Write-Invalidate protocol versus a Write-Update protocol?",
      "a": [
        "Write-Invalidate invalidates other copies on write; Write-Update broadcasts the new data value to update all copies",
        "Write-Invalidate writes to disk; Write-Update writes to ROM",
        "Write-Update deletes cache lines",
        "Both protocols operate without power"
      ],
      "c": 0,
      "hint": "Write-Invalidate sends short invalidation signals (standard); Write-Update broadcasts full new data bytes (higher bus bandwidth)."
    },
    {
      "q": "Why are Write-Invalidate protocols preferred over Write-Update protocols in modern processors?",
      "a": [
        "Write-Invalidate consumes significantly less bus bandwidth because subsequent local writes to an invalidated line require no further bus traffic",
        "Write-Invalidate eliminates register files",
        "Write-Update requires optical storage",
        "Write-Invalidate turns off CPU fans"
      ],
      "c": 0,
      "hint": "Once invalidated, a core holds exclusive access, allowing subsequent local writes without extra bus messages."
    }
  ],
  "threads-scalability": [
    {
      "q": "What is the fundamental difference between a Process and a Thread in operating systems?",
      "a": [
        "A process has its own virtual address space and resources; threads are lightweight execution units within a process sharing its address space",
        "A process runs in 1 cycle; a thread takes 100 cycles",
        "Threads have private file handles; processes share files",
        "Processes run on GPUs; threads run on CPUs"
      ],
      "c": 0,
      "hint": "Processes own isolated memory resources; threads share process memory while maintaining private execution context (PC, registers, stack)."
    },
    {
      "q": "Why is context switching between Threads within the same process cheaper than switching between different Processes?",
      "a": [
        "Thread switching does not require reloading page tables or flushing memory management units / TLBs",
        "Thread switching turns off CPU power",
        "Process switching requires formatting hard drives",
        "Thread switching bypasses CPU registers"
      ],
      "c": 0,
      "hint": "Because threads share the address space, MMU page tables and TLB entries remain valid during intra-process thread context switches."
    },
    {
      "q": "What is Explicit Multithreading in hardware architectures?",
      "a": [
        "Hardware capabilities (like SMT / Hyper-Threading) that allow a CPU core to execute multiple thread contexts concurrently",
        "Writing C code with while loops",
        "Installing multiple physical RAM chips",
        "Operating multiple display monitors"
      ],
      "c": 0,
      "hint": "Hardware multithreading equips CPU cores with duplicate architectural register sets to run threads simultaneously."
    },
    {
      "q": "What is Interleaved (Fine-Grained) Multithreading?",
      "a": [
        "The processor switches execution between different hardware threads on every single clock cycle in round-robin fashion",
        "The processor switches threads only when a hard drive crashes",
        "Threads are executed once per year",
        "All threads run on a single pipeline stage"
      ],
      "c": 0,
      "hint": "Fine-grained multithreading rotates thread execution cycle-by-cycle, hiding pipeline stalls."
    },
    {
      "q": "What is Blocked (Coarse-Grained) Multithreading?",
      "a": [
        "The processor executes thread A continuously until it encounters a long-latency event (like an L3 cache miss), then switches to thread B",
        "Blocking all threads from running permanently",
        "Running threads on optical storage",
        "Executing code in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Coarse-grained multithreading switches thread execution contexts only upon long-latency stalls (e.g. cache misses)."
    },
    {
      "q": "What is Simultaneous Multithreading (SMT) / Intel Hyper-Threading?",
      "a": [
        "A hardware architecture where instructions from multiple distinct hardware threads are issued and executed SIMULTANEOUSLY in the same clock cycle",
        "Running multiple operating systems on separate server chassis",
        "Formatting two hard drives at once",
        "Compiling code on two GPUs"
      ],
      "c": 0,
      "hint": "SMT allows a wide superscalar execution engine to dispatch micro-ops from two or more threads into execution units during the exact same cycle."
    },
    {
      "q": "How does SMT improve superscalar CPU execution efficiency?",
      "a": [
        "It fills empty execution slots (bubbles) that would otherwise be wasted due to single-thread data dependencies or stalls",
        "It increases CPU clock speed by 10x",
        "It eliminates the need for RAM",
        "It removes hard drive latency"
      ],
      "c": 0,
      "hint": "If Thread A is stalled on a data dependency, SMT issues independent instructions from Thread B to keep execution units active."
    },
    {
      "q": "What hardware components are DUPLICATED per hardware thread in an SMT / Hyper-Threaded core?",
      "a": [
        "Architectural register files, Program Counters (PC), and Interrupt Controllers",
        "Execution units (ALUs, FP multipliers)",
        "L1 and L2 physical cache RAM",
        "Main motherboard RAM chips"
      ],
      "c": 0,
      "hint": "SMT duplicates small register state (PCs, RAT, register files) while sharing large execution units and caches."
    },
    {
      "q": "What is Amdahl's Law equation for parallel speedup S(N)?",
      "a": [
        "S(N) = 1 / [ s + (1 - s) / N ] where s is the serial fraction of the code and N is the number of parallel processing cores",
        "S(N) = N x s",
        "S(N) = s / N",
        "S(N) = N^2"
      ],
      "c": 0,
      "hint": "Amdahl's Law: Speedup = 1 / [ s + (1 - s) / N ]."
    },
    {
      "q": "In Amdahl's Law, what does the parameter 's' represent?",
      "a": [
        "The strictly serial (non-parallelizable) fraction of the application code execution time",
        "The speed of the hard drive",
        "The size of the RAM memory",
        "The number of CPU sockets"
      ],
      "c": 0,
      "hint": "Parameter 's' is the fraction of workload that must execute sequentially."
    },
    {
      "q": "According to Amdahl's Law, if 10% of an application is inherently serial (s = 0.10), what is the theoretical maximum speedup as core count N approaches infinity?",
      "a": [
        "Maximum Speedup = 1 / s = 1 / 0.10 = 10x",
        "Infinite speedup",
        "100x speedup",
        "1x speedup"
      ],
      "c": 0,
      "hint": "As N -> infinity, (1-s)/N -> 0, so S(N) -> 1 / s = 1 / 0.10 = 10x maximum theoretical speedup."
    },
    {
      "q": "Calculate the parallel speedup S(N) using Amdahl's Law for N = 8 cores when 20% of the program is serial (s = 0.20).",
      "a": [
        "S(8) = 1 / [ 0.20 + 0.80 / 8 ] = 1 / [ 0.20 + 0.10 ] = 1 / 0.30 = 3.33x",
        "S(8) = 8.0x",
        "S(8) = 16.0x",
        "S(8) = 1.0x"
      ],
      "c": 0,
      "hint": "S(8) = 1 / (0.20 + 0.10) = 1 / 0.30 = 3.33x speedup."
    },
    {
      "q": "What key insight does Amdahl's Law demonstrate to computer system architects?",
      "a": [
        "Parallel performance scaling is severely bottlenecked by the serial portion of the program, regardless of how many CPU cores are added",
        "Adding more cores always yields linear performance gains",
        "Serial code runs faster on 1000 cores",
        "Hardware speedup depends only on RAM size"
      ],
      "c": 0,
      "hint": "Amdahl's Law emphasizes that serial bottlenecks dominate performance scaling at high core counts."
    },
    {
      "q": "What is Gustafson's Law in parallel computing?",
      "a": [
        "Scaled speedup model stating that as parallel hardware expands, problem sizes grow to fill available parallel capacity, mitigating serial limits",
        "Law stating that CPU clock speeds double every 18 months",
        "Law governing hard drive power consumption",
        "Law restricting thread creation"
      ],
      "c": 0,
      "hint": "Gustafson's Law argues that parallel workload problem sizes scale with core availability (Scaled Speedup)."
    },
    {
      "q": "Why can real-world parallel software speedup fall BELOW Amdahl's Law predictions?",
      "a": [
        "Real-world communication overhead, thread synchronization locks, cache coherence invalidations, and memory bandwidth saturation",
        "Because Amdahl's Law uses wrong arithmetic",
        "Because CPUs run too fast",
        "Because RAM chips overheat"
      ],
      "c": 0,
      "hint": "Amdahl's Law assumes zero communication overhead; real system overheads (locks, cache contention) further degrade speedup."
    },
    {
      "q": "What is Thread Contention for synchronization locks (e.g. mutexes)?",
      "a": [
        "Multiple parallel threads attempting to acquire the same exclusive lock simultaneously, forcing threads to block and stall",
        "Threads competing for screen brightness",
        "Threads deleting source code files",
        "Threads reading different hard drives"
      ],
      "c": 0,
      "hint": "Lock contention serializes thread execution, turning parallel region execution into sequential wait queues."
    },
    {
      "q": "What is a Lock-Free or Wait-Free data structure?",
      "a": [
        "Concurrent data structures designed using atomic hardware primitives (like Compare-And-Swap) that guarantee thread progress without mutex locks",
        "Data structures saved in ROM",
        "Data structures that do not use RAM",
        "Single-threaded array lists"
      ],
      "c": 0,
      "hint": "Lock-free structures use atomic CPU primitives (`CAS`, `LL/SC`) to avoid mutex lock overhead and thread blocking."
    },
    {
      "q": "What is Thread Affinity (CPU Pinning)?",
      "a": [
        "Binding a thread to execute exclusively on a specific CPU core or NUMA node to preserve L1/L2 cache warmth and local RAM access",
        "Running threads on optical storage",
        "Assigning unique names to threads",
        "Pinning application windows on desktop screens"
      ],
      "c": 0,
      "hint": "Thread affinity keeps threads bound to designated cores, preventing loss of warm cache state due to thread migration."
    },
    {
      "q": "What is Thread Migration?",
      "a": [
        "The OS scheduler moving an executing thread from one CPU core to another, incurring cache cold-start penalties",
        "Moving software over Ethernet cables",
        "Saving threads to disk on shutdown",
        "Converting C code to Java"
      ],
      "c": 0,
      "hint": "Thread migration shifts thread execution to a different core, flushing local cache benefits."
    },
    {
      "q": "What balance determines effective parallel program scaling?",
      "a": [
        "Maximizing parallel workload granularity while minimizing thread synchronization overhead, lock contention, and cache false sharing",
        "Increasing thread count to 1,000,000 regardless of workload size",
        "Disabling hardware caches and operating systems",
        "Executing all code in serial uniprogramming mode"
      ],
      "c": 0,
      "hint": "Efficient scaling balances parallel task partitioning against communication, lock, and cache overheads."
    }
  ],
  "day-10-extra-1": [
    {
      "q": "What defines a Modern Multicore Processor die layout?",
      "a": [
        "Multiple independent CPU cores integrated on a single silicon die, each with private L1/L2 caches and sharing an on-chip L3 cache",
        "Multiple hard drive controllers mounted on a PCI card",
        "Separate computer towers connected by VGA cables",
        "A single ALU with 100 magnetic tape readers"
      ],
      "c": 0,
      "hint": "Modern multicore chips integrate multiple execution cores, private L1/L2 caches, and a shared L3 cache on a single silicon die."
    },
    {
      "q": "In modern multicore processors, what is the hierarchy of cache sharing?",
      "a": [
        "L1 and L2 caches are typically private to each core; L3 cache (Last Level Cache - LLC) is shared across all cores on the die",
        "L1 is shared across cores; L3 is private",
        "All cache levels are located on secondary storage",
        "L1, L2, and L3 are private to RAM chips"
      ],
      "c": 0,
      "hint": "Cores feature low-latency private L1/L2 caches and share a larger, unified L3 cache (LLC)."
    },
    {
      "q": "What is Heterogeneous Multicore Architecture (e.g. Intel Alder Lake / Raptor Lake, ARM big.LITTLE / DynamIQ)?",
      "a": [
        "Combining high-performance cores (P-cores) and energy-efficient cores (E-cores) on the same processor die",
        "Mixing quantum computers with vacuum tubes",
        "Combining hard drives with floppy disks",
        "Using 8-bit cores with 128-bit memory buses"
      ],
      "c": 0,
      "hint": "Heterogeneous architecture pairs high-throughput Performance cores (P-cores) with low-power Efficiency cores (E-cores)."
    },
    {
      "q": "What is the primary operational goal of Performance Cores (P-cores) vs Efficiency Cores (E-cores)?",
      "a": [
        "P-cores deliver maximum single-thread IPC for foreground workloads; E-cores maximize multi-threaded power efficiency for background tasks",
        "P-cores process graphics; E-cores process text",
        "P-cores run in kernel mode; E-cores run in BIOS mode",
        "P-cores handle storage; E-cores handle display"
      ],
      "c": 0,
      "hint": "P-cores feature deep, wide out-of-order pipelines for speed; E-cores use compact pipelines to maximize energy efficiency."
    },
    {
      "q": "What is an On-Chip Ring Bus interconnect in multicore processors?",
      "a": [
        "A high-speed bidirectional ring topology connecting CPU cores, L3 cache slices, graphics engine, and system agent on the die",
        "An external network cable connecting server chassis",
        "A circular hard drive track",
        "A BIOS software queue"
      ],
      "c": 0,
      "hint": "Ring buses provide high-bandwidth, low-latency ring topology connections across on-die modules."
    },
    {
      "q": "Why do high core-count processors (e.g. 32-64+ cores) transition from Ring Bus to 2D Mesh on-chip interconnects?",
      "a": [
        "Ring buses suffer from increasing hop latency as node counts grow; 2D Mesh topologies scale bandwidth and lower average latency",
        "2D Mesh uses zero electrical power",
        "2D Mesh eliminates physical RAM",
        "Ring buses cannot handle floating-point math"
      ],
      "c": 0,
      "hint": "2D Mesh grid interconnects scale bisection bandwidth and reduce cross-die hop latency for massive core counts."
    },
    {
      "q": "What is Chiplet-Based Design (e.g. AMD EPYC / Ryzen, Intel Ponte Vecchio)?",
      "a": [
        "Disaggregating a monolithic processor die into multiple smaller specialized silicon dies (chiplets) bound together on an organic substrate",
        "Building computers out of potato chips",
        "Installing multiple CPU towers in a room",
        "Running software on external USB drives"
      ],
      "c": 0,
      "hint": "Chiplet design manufactures modular silicon dies (compute dies, I/O dies) and integrates them on an advanced packaging substrate."
    },
    {
      "q": "What is a major manufacturing yield advantage of Chiplet designs over monolithic dies?",
      "a": [
        "Smaller silicon dies have exponentially higher manufacturing yields and lower defect costs than massive monolithic dies",
        "Chiplets eliminate the need for silicon manufacturing",
        "Monolithic dies are illegal under international law",
        "Chiplets run without electrical power"
      ],
      "c": 0,
      "hint": "Silicon defect rates scale with die area; smaller chiplets achieve dramatically higher yield and lower production cost."
    },
    {
      "q": "How does Chiplet design enable mixing different semiconductor process nodes?",
      "a": [
        "High-performance compute chiplets can use cutting-edge nodes (e.g. 3nm), while I/O dies use mature, lower-cost nodes (e.g. 6nm)",
        "Compute chiplets can be made of copper and I/O dies of plastic",
        "I/O dies can be replaced with paper tape",
        "All chiplets must be manufactured on 1990 process nodes"
      ],
      "c": 0,
      "hint": "Mix-and-match nodes optimize cost: expensive cutting-edge nodes are reserved for compute logic, while mature nodes handle I/O."
    },
    {
      "q": "What is 3D Stacked Memory / 3D Vertical Cache (e.g. AMD 3D V-Cache)?",
      "a": [
        "Stacking additional L3 cache silicon dies vertically on top of the compute die using Through-Silicon Vias (TSVs)",
        "Stacking hard drives on top of computer cases",
        "Placing RAM chips inside the power supply",
        "Stacking display monitors"
      ],
      "c": 0,
      "hint": "3D packaging bonds extra cache dies vertically over compute cores via high-density TSVs, multiplying L3 capacity."
    },
    {
      "q": "What are Through-Silicon Vias (TSVs)?",
      "a": [
        "Vertical microscopic electrical connections passing directly through a silicon die to enable 3D chip stacking",
        "Air vents in CPU cooling fans",
        "Copper pipes for liquid cooling",
        "Optical network cables"
      ],
      "c": 0,
      "hint": "TSVs provide high-density vertical interconnect paths for 3D integrated circuits."
    },
    {
      "q": "What is UCIe (Universal Chiplet Interconnect Express)?",
      "a": [
        "An open industry standard protocol defining high-bandwidth, low-latency die-to-die interconnects for heterogeneous chiplets",
        "A software program for formatting hard drives",
        "An operating system system call",
        "A web browser plugin"
      ],
      "c": 0,
      "hint": "UCIe standardizes open die-to-die interconnects across different chiplet vendors."
    },
    {
      "q": "What is the function of the Integrated Memory Controller (IMC) on modern CPU dies?",
      "a": [
        "Managing physical data transfers between on-die caches and external system RAM (DDR4/DDR5) channels",
        "Managing secondary hard drive sectors",
        "Translating high-level C code to assembly",
        "Managing display monitor resolutions"
      ],
      "c": 0,
      "hint": "The IMC sits on-die to provide low-latency control over multi-channel DDR RAM interfaces."
    },
    {
      "q": "What is an On-Die System Agent / Uncore?",
      "a": [
        "Non-core circuitry on the CPU die containing memory controllers, PCIe controllers, power control units, and display engines",
        "Operating system kernel software",
        "Secondary magnetic disk storage",
        "High-level language compiler"
      ],
      "c": 0,
      "hint": "The 'uncore' or System Agent encompasses shared non-execution hardware on the CPU die."
    },
    {
      "q": "How does an inclusive L3 cache policy differ from an exclusive L3 cache policy?",
      "a": [
        "Inclusive: L3 holds copies of all data present in L1/L2 caches; Exclusive: L3 holds only data evicted from L1/L2 caches",
        "Inclusive L3 is readable only by Core 0",
        "Exclusive L3 stores data on hard drives",
        "Inclusive L3 runs without electricity"
      ],
      "c": 0,
      "hint": "Inclusive L3 mirrors L1/L2 lines for easier snoop invalidations; Exclusive L3 maximizes total unique cache capacity."
    },
    {
      "q": "What is Hardware Thread Director (e.g. Intel Thread Director)?",
      "a": [
        "A hardware microcontroller that monitors thread runtime characteristics (instruction types, stalls) to guide the OS scheduler on P-core vs E-core assignment",
        "An OS user interface window",
        "A compiler optimization flag",
        "A hard drive partition manager"
      ],
      "c": 0,
      "hint": "Hardware Thread Director provides real-time workload telemetry to help the OS assign threads to optimal core types."
    },
    {
      "q": "What thermal/power management challenge is unique to modern high-density multicore dies?",
      "a": [
        "Dark Silicon: thermal power limits (TDP) prevent all on-die cores and execution units from running at max frequency simultaneously",
        "Complete loss of physical memory addresses",
        "CPU dies freezing into solid ice",
        "Page table entry degradation"
      ],
      "c": 0,
      "hint": "'Dark Silicon' refers to silicon area that must remain powered down or throttled due to thermal density constraints (TDP)."
    },
    {
      "q": "What is Thermal Design Power (TDP)?",
      "a": [
        "The maximum amount of heat generated by a CPU chip that the cooling system is designed to dissipate under normal operation",
        "The voltage of the power outlet",
        "The storage size of the BIOS ROM",
        "The clock speed of the hard drive"
      ],
      "c": 0,
      "hint": "TDP defines the power/thermal envelope for CPU cooling design."
    },
    {
      "q": "How do modern multicore processors dynamically manage boost frequencies (e.g. Intel Turbo Boost, AMD Precision Boost)?",
      "a": [
        "By dynamically increasing clock frequency on active cores when operating within safe power (TDP), temperature, and current headroom",
        "By downloading extra clock speed from the Internet",
        "By turning off liquid cooling fans",
        "By clearing physical RAM contents"
      ],
      "c": 0,
      "hint": "Dynamic boost algorithms scale clock frequencies opportunistically based on thermal and electrical margins."
    },
    {
      "q": "Which architectural trend defines modern high-performance processor design?",
      "a": [
        "Transitioning from monolithic dies to chiplets, 3D stacked caches, heterogeneous cores, and standardized interconnects",
        "Returning to single-core uniprocessor bare-metal setups",
        "Eliminating hardware caches entirely",
        "Replacing silicon transistors with vacuum tubes"
      ],
      "c": 0,
      "hint": "Modern CPU design focuses on chiplets, 3D packaging, heterogeneous cores, and scalable on-die interconnects."
    }
  ],
  "day-10-extra-2": [
    {
      "q": "What is a primary challenge faced by operating system kernels when scaling across modern multicore systems?",
      "a": [
        "Kernel concurrency control, fine-grained locking, race conditions, and shared resource contention",
        "Inability to read user text files",
        "Lack of hard drive partition formats",
        "Inability to run basic C compilers"
      ],
      "c": 0,
      "hint": "Multicore OS kernels must manage concurrent access to internal kernel data structures without bottlenecking performance."
    },
    {
      "q": "What is a Giant Kernel Lock (Big Kernel Lock - BKL)?",
      "a": [
        "A coarse-grained lock that serializes ALL kernel execution, permitting only ONE CPU core to execute kernel code at a time",
        "A physical security lock on server chassis",
        "A password protection mechanism for user files",
        "An encryption protocol for hard drives"
      ],
      "c": 0,
      "hint": "The BKL protects kernel state by serializing all kernel entries, severely bottlenecking multicore scaling."
    },
    {
      "q": "Why do modern parallel operating systems replace a Giant Kernel Lock with Fine-Grained Locking?",
      "a": [
        "Fine-grained locking protects individual data structures with separate locks, allowing multiple cores to execute kernel code concurrently",
        "Fine-grained locking turns off CPU power",
        "Fine-grained locking eliminates memory protection",
        "Fine-grained locking runs code in user mode"
      ],
      "c": 0,
      "hint": "Fine-grained locks isolate critical sections, enabling true concurrent multi-core kernel execution."
    },
    {
      "q": "What is a Race Condition in parallel software?",
      "a": [
        "A flaw where system output depends on the uncoordinated execution sequence or timing of concurrent threads accessing shared memory",
        "Running processors at high clock speeds",
        "Competing for network internet bandwidth",
        "Fast hard drive read operations"
      ],
      "c": 0,
      "hint": "Race conditions occur when unsynchronized concurrent memory accesses lead to non-deterministic data corruption."
    },
    {
      "q": "What is a Critical Section in parallel execution?",
      "a": [
        "A region of code accessing shared resources (variables, queues) that must NOT be executed by more than one thread simultaneously",
        "A damaged sector on a hard drive",
        "The instruction prefetch buffer stage",
        "The BIOS boot menu"
      ],
      "c": 0,
      "hint": "Critical sections require mutual exclusion to protect shared data integrity."
    },
    {
      "q": "What synchronization primitive provides Mutual Exclusion (Mutex) for critical sections?",
      "a": [
        "Spinlocks, Mutexes, and Semaphores",
        "Instruction registers",
        "Translation Lookaside Buffers",
        "Page table entries"
      ],
      "c": 0,
      "hint": "Mutexes and spinlocks enforce mutual exclusion across concurrent threads entering critical sections."
    },
    {
      "q": "How does a Spinlock operate, and when is it appropriate to use?",
      "a": [
        "A thread continuously polls (busy-waits) in a loop until the lock becomes available; appropriate for short critical sections in OS kernels",
        "A spinlock puts the thread to sleep for 10 hours",
        "A spinlock writes data to magnetic disk",
        "A spinlock formats memory frames"
      ],
      "c": 0,
      "hint": "Spinlocks busy-wait on CPU cores, avoiding sleep/wake context switch overhead for brief kernel locks."
    },
    {
      "q": "What is a Deadlock in multiprocessor synchronization?",
      "a": [
        "A state where two or more threads are permanently blocked, each waiting for a lock held by the other thread",
        "A computer whose power cable is unplugged",
        "A hard drive platter that stops spinning",
        "A cleared physical register file"
      ],
      "c": 0,
      "hint": "Deadlock occurs when circular lock dependencies freeze thread execution indefinitely."
    },
    {
      "q": "What are the 4 Coffman conditions required for a Deadlock to occur?",
      "a": [
        "Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait",
        "Read, Write, Execute, Delete",
        "Fetch, Decode, Execute, WriteBack",
        "Input, Output, Storage, Processing"
      ],
      "c": 0,
      "hint": "Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait."
    },
    {
      "q": "How can an OS prevent Deadlocks using Lock Ordering?",
      "a": [
        "Enforcing a strict global hierarchy where all threads acquire multiple locks in the exact same predefined order",
        "Disabling all locks in the operating system",
        "Running all threads in uniprogramming mode",
        "Formatting secondary storage drives"
      ],
      "c": 0,
      "hint": "Strict lock ordering breaks the Circular Wait condition, preventing deadlocks."
    },
    {
      "q": "What is a Shared Ready Queue vs Per-Core Ready Queues in parallel OS scheduling?",
      "a": [
        "Shared Queue: single lock-protected ready queue for all cores (causes contention); Per-Core Queues: each core has a private queue (scalable)",
        "Shared Queue is for disk I/O; Per-Core Queues are for user text",
        "Shared Queue uses ROM; Per-Core Queues use hard drives",
        "Shared Queue runs only on single-core CPUs"
      ],
      "c": 0,
      "hint": "Per-core ready queues eliminate lock contention associated with a single global ready queue."
    },
    {
      "q": "What is Work Stealing in per-core scheduling architectures?",
      "a": [
        "An idle CPU core 'steals' runnable threads from the ready queue of an overloaded CPU core to balance workload",
        "Stealing physical RAM chips from another computer",
        "Deleting user processes",
        "Overclocking neighboring processor cores"
      ],
      "c": 0,
      "hint": "Work stealing balances multi-core workloads by pulling threads from busy core queues into idle core queues."
    },
    {
      "q": "What is an Inter-Processor Interrupt (IPI)?",
      "a": [
        "A special hardware interrupt sent by one CPU core to another core to signal events like TLB Shootdowns or rescheduling",
        "An interrupt sent over the Internet",
        "A user application keyboard event",
        "A secondary disk error trap"
      ],
      "c": 0,
      "hint": "IPIs allow CPU cores to send hardware signals to each other across interconnects."
    },
    {
      "q": "What is a TLB Shootdown in a multiprocessor OS?",
      "a": [
        "An operation where a core updating a page table sends IPIs to all other cores to flush stale entries from their local TLBs",
        "A hardware failure destroying TLB chips",
        "A computer shooting down rogue network packets",
        "Clearing hard drive sector caches"
      ],
      "c": 0,
      "hint": "TLB shootdowns maintain virtual memory consistency across private core TLBs when page tables change."
    },
    {
      "q": "What is Lock-Free Read-Copy-Update (RCU) in the Linux kernel?",
      "a": [
        "A synchronization mechanism allowing readers to access data without locks while writers copy, modify, and update pointers atomically",
        "A hard drive backup software",
        "A method for formatting memory chips",
        "A BIOS software routine"
      ],
      "c": 0,
      "hint": "RCU provides lock-free read access by decoupling data reads from delayed reclamation after atomic updates."
    },
    {
      "q": "How does a NUMA-aware memory allocator (e.g. `numactl` / kernel page allocator) place physical memory pages?",
      "a": [
        "It allocates physical RAM pages on the local memory node attached to the CPU core executing the allocation request",
        "It places all pages on node 0 regardless of requester",
        "It writes pages to secondary magnetic disk",
        "It allocates memory on random network servers"
      ],
      "c": 0,
      "hint": "First-touch allocation places RAM pages on the local NUMA node of the requesting core."
    },
    {
      "q": "What is Cache Line Bouncing in parallel kernel execution?",
      "a": [
        "High-frequency transfer of a shared lock or data line back and forth between core caches due to continuous atomic writes",
        "Physical movement of RAM chips",
        "Bouncing signals on display monitors",
        "Clearing secondary storage platters"
      ],
      "c": 0,
      "hint": "Atomic lock acquisition causes cache line bouncing, consuming bus bandwidth."
    },
    {
      "q": "What is Priority Inversion in concurrent scheduling?",
      "a": [
        "A scenario where a high-priority thread is blocked waiting for a lock held by a low-priority thread, which is preempted by a medium-priority thread",
        "Priority numbers turning into negative numbers",
        "High-priority jobs running on secondary storage",
        "Inverting physical RAM addresses"
      ],
      "c": 0,
      "hint": "Priority inversion delays high-priority threads when a lower-priority lock holder is preempted."
    },
    {
      "q": "How does Priority Inheritance resolve Priority Inversion?",
      "a": [
        "The low-priority thread holding the lock temporarily inherits the high priority of the blocked thread until it releases the lock",
        "By terminating the low-priority thread immediately",
        "By rebooting the operating system",
        "By disabling hardware interrupt timers"
      ],
      "c": 0,
      "hint": "Priority inheritance boosts the lock holder's priority so it finishes the critical section quickly."
    },
    {
      "q": "What ultimate goal defines modern parallel OS design?",
      "a": [
        "Achieving linear performance scaling across hundreds of cores through fine-grained locking, lock-free data structures, NUMA awareness, and low-overhead scheduling",
        "Returning to uniprogramming batch monitors",
        "Eliminating virtual memory protection",
        "Replacing software kernels with microcode ROMs"
      ],
      "c": 0,
      "hint": "Modern OS design focuses on scaling kernel throughput concurrently across massive multicore architectures."
    }
  ],
  "superscalar": [
    {
      "q": "What defines a Superscalar Processor architecture?",
      "a": [
        "A processor that can fetch, decode, issue, and execute MULTIPLE independent instructions simultaneously in a single clock cycle using parallel execution units",
        "A processor with a single 8-bit bus",
        "A computer with multiple display monitors",
        "A processor operating without a clock signal"
      ],
      "c": 0,
      "hint": "Superscalar architectures exploit instruction-level parallelism to execute >1 instruction per clock cycle."
    },
    {
      "q": "How does a Superscalar processor differ from a standard single-issue Pipelined processor?",
      "a": [
        "Single-issue pipelines fetch 1 instruction per cycle (peak IPC = 1.0); Superscalar pipelines fetch N instructions per cycle (peak IPC = N > 1.0)",
        "Single-issue pipelines run faster than superscalar",
        "Superscalar processors do not have register files",
        "Single-issue pipelines execute instructions out of order"
      ],
      "c": 0,
      "hint": "Superscalar CPUs replicate pipeline hardware to achieve peak IPC > 1.0."
    },
    {
      "q": "What is the primary operational goal of Superscalar hardware design?",
      "a": [
        "Maximizing Instruction-Level Parallelism (ILP) and Instruction Per Cycle (IPC) execution throughput",
        "Eliminating the need for RAM",
        "Reducing hard drive storage footprint",
        "Eliminating operating system system calls"
      ],
      "c": 0,
      "hint": "Superscalar engines extract dynamic ILP from single-threaded code to maximize IPC."
    },
    {
      "q": "What is the difference between a Superscalar processor and a Superpipelined processor?",
      "a": [
        "Superscalar executes multiple instructions in parallel per cycle; Superpipelined uses very fine-grained, deep pipeline stages at very high clock frequencies",
        "Superscalar runs on GPUs; Superpipelined runs on hard drives",
        "Superpipelined processors do not use clock signals",
        "Superscalar CPUs have 1 stage"
      ],
      "c": 0,
      "hint": "Superscalar multiplies hardware execution units horizontally; Superpipelining splits pipeline stages vertically for high clock speed."
    },
    {
      "q": "What are the core stages of a modern 7-stage Out-of-Order Superscalar pipeline?",
      "a": [
        "Instruction Fetch (IF), Decode (ID), Register Rename, Dispatch/Issue Queue, Execute (EX), Reorder Buffer (ROB), and Commit/Retire",
        "Read, Write, Add, Subtract, Shift, Store, Clear",
        "Input, Process, Output, Save, Format, Reboot, Exit",
        "Load, Store, Branch, Jump, Interrupt, Trap, Return"
      ],
      "c": 0,
      "hint": "Modern superscalar engines decouple fetch/decode, rename registers, dispatch to reservation stations, execute out-of-order, and commit in-order via ROB."
    },
    {
      "q": "What is the Instruction Window in a superscalar core?",
      "a": [
        "The pool of decoded instructions residing in reservation stations / issue queues waiting to execute when operands become ready",
        "A window on the desktop screen",
        "An area of RAM where text files are saved",
        "A buffer inside secondary storage"
      ],
      "c": 0,
      "hint": "The instruction window holds decoded instructions, searching dynamically for ready instructions to execute."
    },
    {
      "q": "Why is dynamic hardware scheduling in superscalar CPUs preferred over static compiler scheduling for general-purpose software?",
      "a": [
        "Dynamic hardware resolves runtime memory latencies (cache misses) and variable branch outcomes that static compilers cannot predict",
        "Compilers are illegal on superscalar systems",
        "Dynamic hardware requires zero electrical power",
        "Static compilers cannot generate assembly code"
      ],
      "c": 0,
      "hint": "Hardware dynamic scheduling adapts on-the-fly to unpredictable runtime events like cache misses and branch outcomes."
    },
    {
      "q": "Can superscalar execution techniques be applied to CISC instruction sets like x86?",
      "a": [
        "Yes, by using CISC front-end decoders that translate complex x86 instructions into uniform micro-operations (uops) fed to a superscalar RISC core",
        "No, superscalar works only on vacuum tubes",
        "No, CISC ISAs forbid parallel execution",
        "Yes, but only when running without an OS"
      ],
      "c": 0,
      "hint": "Modern x86 chips decode CISC instructions into RISC-like uops, which run on a wide superscalar out-of-order backend."
    },
    {
      "q": "What is Machine Parallelism vs Instruction-Level Parallelism (ILP)?",
      "a": [
        "Machine Parallelism: the hardware's capability to issue/execute parallel instructions; ILP: the inherent independence present in the software program",
        "Machine Parallelism is RAM size; ILP is hard drive size",
        "Machine Parallelism is OS version; ILP is compiler flag",
        "Both terms mean physical liquid cooling"
      ],
      "c": 0,
      "hint": "Machine Parallelism is hardware capacity (issue width, ALU count); ILP is software independence available to exploit."
    },
    {
      "q": "What happens if a program with low ILP (heavy data dependencies) is executed on a 4-wide superscalar CPU?",
      "a": [
        "Execution throughput drops significantly below peak 4.0 IPC due to data dependency stalls (unfilled execution slots)",
        "The CPU automatically runs at 4.0 IPC regardless of dependencies",
        "The CPU reboots automatically",
        "The code converts to assembly"
      ],
      "c": 0,
      "hint": "Without independent instructions (ILP), wide execution units sit idle, dropping IPC below theoretical peak."
    },
    {
      "q": "What is the O(N^2) hardware complexity bottleneck in superscalar scaling?",
      "a": [
        "The area and power cost of register file ports, bypass forwarding logic, and dependency checking logic scales quadratically with issue width N",
        "Operating system kernel page table sizing",
        "Hard drive rotation speeds",
        "Display screen pixel counts"
      ],
      "c": 0,
      "hint": "Bypass networks, issue queue crosschecks, and register ports scale quadratically O(N^2) with issue width N."
    },
    {
      "q": "Why did mainstream desktop CPUs cap maximum issue width around 4 to 8 instructions per cycle?",
      "a": [
        "Diminishing ILP returns in single-threaded software combined with quadratic O(N^2) hardware area, power, and clock latency penalties",
        "Microcode ROM size limits",
        "International hardware regulations",
        "RAM memory bus bit limits"
      ],
      "c": 0,
      "hint": "Beyond 4\u00e2\u20ac\u201c8 wide, software ILP limits and hardware O(N^2) complexity result in severe power/area inefficiency."
    },
    {
      "q": "In a 4-wide superscalar CPU, what is the theoretical maximum IPC?",
      "a": [
        "4.0 IPC",
        "1.0 IPC",
        "100.0 IPC",
        "0.25 IPC"
      ],
      "c": 0,
      "hint": "A 4-wide engine can complete at most 4 instructions per cycle (IPC = 4.0)."
    },
    {
      "q": "If a 4-wide superscalar processor achieves an average real-world IPC of 2.4 on a benchmark, what is its pipeline execution efficiency?",
      "a": [
        "Efficiency = Real IPC / Peak IPC = 2.4 / 4.0 = 60%",
        "100%",
        "24%",
        "10%"
      ],
      "c": 0,
      "hint": "Efficiency = Actual IPC / Peak IPC = 2.4 / 4.0 = 0.60 (60%)."
    },
    {
      "q": "How does a superscalar CPU handle instructions during the Fetch stage?",
      "a": [
        "It fetches a block of multiple contiguous instructions (e.g. 16 or 32 bytes) from the I-cache per cycle",
        "It fetches 1 bit per minute",
        "It fetches code directly from secondary hard drives",
        "It reads instructions from RAM via optical links"
      ],
      "c": 0,
      "hint": "Fetch units fetch wide instruction blocks (e.g. 128-bit or 256-bit cache lines) containing multiple instructions per cycle."
    },
    {
      "q": "What role does the Instruction Decode stage play in a superscalar core?",
      "a": [
        "It decodes multiple instructions in parallel, extracts register specifiers, and checks for intra-bundle dependencies",
        "It compiles C source code",
        "It formats hard drive sectors",
        "It executes floating-point square roots"
      ],
      "c": 0,
      "hint": "Parallel decoders break down multiple instructions simultaneously and pass them to register rename logic."
    },
    {
      "q": "What is an 'In-Flight' instruction in a superscalar processor?",
      "a": [
        "An instruction that has been fetched and decoded but has not yet committed its final result to the architectural state",
        "An instruction executed on an airplane",
        "An instruction saved on a USB drive",
        "An instruction executed inside BIOS"
      ],
      "c": 0,
      "hint": "In-flight instructions are active in the execution pipeline between IF and Commit."
    },
    {
      "q": "How do wide superscalar cores maintain high instruction supply to execution units?",
      "a": [
        "Using large L1 Instruction Caches, Op-Caches (uop caches), and highly accurate dynamic branch predictors",
        "Reading code from secondary storage",
        "Disabling branch instructions",
        "Running all code in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Op-caches and advanced branch prediction ensure the fetch/decode engine provides a steady instruction stream."
    },
    {
      "q": "What is the primary benefit of decoupling instruction fetch/decode from execution via queues?",
      "a": [
        "It allows fetch/decode to continue filling instruction queues during short execution unit stalls",
        "It eliminates physical register files",
        "It turns off CPU power",
        "It makes hard drives run faster"
      ],
      "c": 0,
      "hint": "Decoupling buffers instructions, smoothing out execution stalls and memory wait cycles."
    },
    {
      "q": "What architecture design synthesis defines modern high-performance superscalar processors?",
      "a": [
        "Wide parallel fetch/decode, dynamic register renaming, out-of-order execution, speculative branch prediction, and in-order ROB commit",
        "Single-issue in-order uniprogrammed batch execution",
        "Microprogrammed CISC execution without caches",
        "Pure software emulation on GPUs"
      ],
      "c": 0,
      "hint": "Modern cores combine wide fetch, register renaming, out-of-order execution, and ROB commit."
    }
  ],
  "ilp-dependencies": [
    {
      "q": "What is Instruction-Level Parallelism (ILP)?",
      "a": [
        "The measure of how many instructions in a single thread can be executed concurrently without violating program logic",
        "Running multiple program files on different computers",
        "Printing documents on parallel printers",
        "Formatting secondary storage platters"
      ],
      "c": 0,
      "hint": "ILP measures the natural data-independence between instructions in an execution stream."
    },
    {
      "q": "What is a Read-After-Write (RAW) data dependency (True Dependency)?",
      "a": [
        "Instruction B requires an input operand produced by Instruction A (`B` reads what `A` writes)",
        "Instruction B writes a register read by Instruction A",
        "Instruction B writes a register written by Instruction A",
        "Instruction B jumps to zero"
      ],
      "c": 0,
      "hint": "RAW is a true data dependency: data flows from producer instruction A to consumer instruction B."
    },
    {
      "q": "Why is a Read-After-Write (RAW) dependency called a 'True Data Dependency'?",
      "a": [
        "Because it reflects a fundamental data flow requirement that CANNOT be eliminated by register renaming",
        "Because it occurs only in ROM memory",
        "Because compiler errors cause it",
        "Because it destroys physical registers"
      ],
      "c": 0,
      "hint": "RAW reflects genuine data flow; consumer B must wait for producer A to calculate the value."
    },
    {
      "q": "What is a Write-After-Read (WAR) hazard (Anti-Dependency)?",
      "a": [
        "Instruction B attempts to write a register before a preceding Instruction A has read its current value",
        "Instruction B reads a value before A writes it",
        "Instruction B branches to an invalid target",
        "Instruction B fetches data from L1 cache"
      ],
      "c": 0,
      "hint": "WAR occurs when B writes a register name that older instruction A needs to read."
    },
    {
      "q": "What is a Write-After-Write (WAW) hazard (Output Dependency)?",
      "a": [
        "Instruction B attempts to write a destination register before a preceding Instruction A writes to the exact same register",
        "Instruction B reads data written by Instruction A",
        "Instruction B triggers a page fault",
        "Instruction B stalls the IF stage"
      ],
      "c": 0,
      "hint": "WAW occurs when two instructions write to the same destination register name out of program order."
    },
    {
      "q": "Why are WAR and WAW hazards called 'False Dependencies' or 'Name Dependencies'?",
      "a": [
        "They arise purely because finite architectural register names are reused, NOT because data flows between the instructions",
        "They do not exist in real processors",
        "They are caused by hard drive errors",
        "They occur only in assembly comments"
      ],
      "c": 0,
      "hint": "WAR and WAW are false dependencies caused by register name reuse; no actual data flows between the instructions."
    },
    {
      "q": "How does dynamic Hardware Register Renaming eliminate WAR and WAW false dependencies?",
      "a": [
        "By allocating distinct physical registers from a large physical pool to each new destination register write",
        "By deleting the instructions",
        "By writing values to hard drive sector 0",
        "By converting instructions to system call traps"
      ],
      "c": 0,
      "hint": "Renaming maps identical architectural register names to different physical registers, breaking false dependencies."
    },
    {
      "q": "What is a Procedural (Control) Dependency?",
      "a": [
        "A dependency created by conditional branch instructions, where execution of subsequent instructions depends on branch evaluation",
        "A hardware failure in the ALU",
        "A memory bus collision",
        "A page table compaction request"
      ],
      "c": 0,
      "hint": "Control dependencies arise because instruction execution depends on conditional branch outcomes."
    },
    {
      "q": "What is Resource Contention (Structural Hazard) in ILP execution?",
      "a": [
        "A bottleneck occurring when two independent instructions require the exact same physical execution unit simultaneously",
        "A failure of the power supply",
        "Operating system page fault handling",
        "Hard drive head collisions"
      ],
      "c": 0,
      "hint": "Structural contention occurs when limited hardware units (e.g. 1 FP divider) cannot serve parallel instruction requests."
    },
    {
      "q": "What is a Data Dependency Graph (DAG)?",
      "a": [
        "A directed graph where nodes represent instructions and directed edges represent data dependencies (RAW, WAR, WAW)",
        "A network diagram of computer servers",
        "A chart of hard drive file directories",
        "A memory page table diagram"
      ],
      "c": 0,
      "hint": "DAGs graph instruction dependencies to determine valid parallel execution paths."
    },
    {
      "q": "In a Data Dependency Graph (DAG), what defines the 'Critical Path'?",
      "a": [
        "The longest sequence of dependent instructions that dictates the minimum theoretical execution time of the program",
        "The shortest path to zero",
        "The hard drive read head path",
        "The BIOS boot sequence"
      ],
      "c": 0,
      "hint": "The critical path is the longest chain of true RAW dependencies, bounding maximum speedup."
    },
    {
      "q": "Consider the instruction sequence: 1) `ADD R1, R2, R3`; 2) `SUB R4, R1, R5`; 3) `AND R1, R6, R7`. What dependencies exist?",
      "a": [
        "RAW between Inst 1 & 2 on R1; WAW between Inst 1 & 3 on R1; WAR between Inst 2 & 3 on R1",
        "No dependencies exist",
        "Only control dependencies exist",
        "Only structural hazards exist"
      ],
      "c": 0,
      "hint": "Inst 2 reads `R1` produced by Inst 1 (RAW). Inst 3 writes `R1` after Inst 1 writes `R1` (WAW). Inst 3 writes `R1` after Inst 2 reads `R1` (WAR)."
    },
    {
      "q": "In the sequence above, which dependencies can be completely eliminated by Register Renaming?",
      "a": [
        "The WAW and WAR dependencies on register R1 (by renaming Inst 3's output R1 to physical register P90)",
        "The RAW dependency between Inst 1 & 2",
        "All dependencies",
        "None of the dependencies"
      ],
      "c": 0,
      "hint": "Renaming Inst 3's target `R1` to `P90` breaks WAW and WAR, while preserving Inst 2's RAW read of Inst 1's `R1`."
    },
    {
      "q": "What is Machine-Level Parallelism (MLP) vs Instruction-Level Parallelism (ILP)?",
      "a": [
        "MLP: parallel memory accesses in-flight simultaneously; ILP: parallel ALU instruction execution in-flight simultaneously",
        "MLP is hard drive speed; ILP is RAM size",
        "MLP is operating system version; ILP is compiler flag",
        "Both terms mean GPU graphics"
      ],
      "c": 0,
      "hint": "ILP focuses on parallel execution of ALU code; MLP focuses on parallel out-of-order memory load accesses."
    },
    {
      "q": "Why does memory access latency (cache misses) severely restrict usable ILP?",
      "a": [
        "An L3 cache miss stalls dependent instructions for 100+ cycles, clogging reservation stations and blocking younger independent code",
        "Memory cache misses destroy register files",
        "Cache misses force the CPU to reboot",
        "Cache misses convert code into microcode"
      ],
      "c": 0,
      "hint": "Long-latency memory misses fill issue queues with stalled dependent instructions, causing head-of-line blocking."
    },
    {
      "q": "How does speculative execution mitigate control dependencies?",
      "a": [
        "By predicting branch outcomes and executing instructions down the predicted path before the branch condition is resolved",
        "By deleting branch instructions",
        "By running branches in user mode only",
        "By storing branches on hard drives"
      ],
      "c": 0,
      "hint": "Speculative execution converts control dependencies into speculative execution paths."
    },
    {
      "q": "What happens to ILP when a program consists primarily of pointer-chasing data structures (like linked lists)?",
      "a": [
        "Usable ILP drops to near 1.0 because each node access depends strictly on reading the pointer from the previous node (serial RAW chain)",
        "Usable ILP increases to 100",
        "Usable ILP is unaffected",
        "ILP turns into SIMD vectorization"
      ],
      "c": 0,
      "hint": "Pointer chasing (`ptr = ptr->next`) forms a strict serial RAW chain, eliminating parallel execution opportunities."
    },
    {
      "q": "How can loop unrolling expand available ILP for superscalar processors?",
      "a": [
        "By creating a larger pool of independent instructions across multiple unrolled iterations that can be issued concurrently",
        "By reducing physical RAM size",
        "By eliminating register files",
        "By running loops in kernel mode"
      ],
      "c": 0,
      "hint": "Unrolling exposes independent operations from adjacent iterations to superscalar issue logic."
    },
    {
      "q": "What hardware component dynamically analyzes instruction readiness in a superscalar core?",
      "a": [
        "Reservation Stations / Issue Queues",
        "L2 Cache Controller",
        "Program Counter Register",
        "Interrupt Vector Table"
      ],
      "c": 0,
      "hint": "Reservation stations monitor operand readiness and issue ready instructions to execution units."
    },
    {
      "q": "What fundamental constraint bounds the maximum performance of any superscalar execution engine?",
      "a": [
        "The critical path of true RAW data dependencies and memory latency inherent in the executing software stream",
        "The capacity of the hard drive",
        "The display monitor refresh rate",
        "The operating system file permission settings"
      ],
      "c": 0,
      "hint": "True RAW dependencies and memory latencies dictate the absolute execution time floor."
    }
  ],
  "ooo-renaming": [
    {
      "q": "What is Out-of-Order (OoO) Execution in computer architecture?",
      "a": [
        "A hardware technique where instructions are fetched in program order, executed dynamically as their operands become available (out of program order), and committed in program order",
        "Executing machine code backwards from end to start",
        "Randomly selecting instructions to execute",
        "Running software without an operating system"
      ],
      "c": 0,
      "hint": "OoO execution runs instructions dynamically based on operand readiness, while preserving program order at commit."
    },
    {
      "q": "Why is Out-of-Order Execution superior to In-Order execution for superscalar processors?",
      "a": [
        "It prevents a stalled instruction (e.g. waiting for memory) from blocking younger, independent instructions ready to execute",
        "It eliminates physical RAM chips",
        "It turns off CPU cooling fans",
        "It eliminates the need for instructions"
      ],
      "c": 0,
      "hint": "OoO execution bypasses stalled instructions, executing younger ready instructions to keep execution units busy."
    },
    {
      "q": "What are the three core phases of an Out-of-Order processor pipeline?",
      "a": [
        "In-Order Fetch/Decode/Rename -> Out-of-Order Execution -> In-Order Commit/Retire",
        "Out-of-Order Fetch -> In-Order Execute -> Out-of-Order Commit",
        "Out-of-Order Decode -> Out-of-Order Fetch -> In-Order Execute",
        "In-Order Execute -> In-Order Fetch -> Out-of-Order Rename"
      ],
      "c": 0,
      "hint": "Instructions are fetched/renamed IN-ORDER, executed OUT-OF-ORDER, and committed IN-ORDER."
    },
    {
      "q": "What hardware module maps Architectural Registers (e.g. R0-R31) to Physical Registers (e.g. P0-P127)?",
      "a": [
        "Register Alias Table (RAT) / Register Renaming Unit",
        "Memory Management Unit (MMU)",
        "Floating-Point Divider",
        "Direct Memory Access Controller"
      ],
      "c": 0,
      "hint": "The RAT maintains the active mapping between logical architectural registers and physical register locations."
    },
    {
      "q": "What happens in the Register Alias Table (RAT) during the Register Rename stage for a instruction `ADD R1, R2, R3`?",
      "a": [
        "Source registers R2 and R3 look up their physical tags; destination register R1 is assigned a fresh physical register (e.g. P50), updating the RAT for R1",
        "R1, R2, and R3 are set to zero",
        "The RAT is flushed to disk",
        "R1 is deleted from the architecture"
      ],
      "c": 0,
      "hint": "Source registers look up current physical tags; the destination register gets a new physical register allocation."
    },
    {
      "q": "What are Reservation Stations (Issue Queues)?",
      "a": [
        "Buffers where renamed instructions wait until their physical source operands are ready and an execution unit is free",
        "Hard drive storage buffers",
        "Operating system task queues",
        "Display buffer frames"
      ],
      "c": 0,
      "hint": "Reservation stations hold renamed instructions, monitoring the execution bus for ready operand tags."
    },
    {
      "q": "How do Reservation Stations know when a required operand has been computed by an execution unit?",
      "a": [
        "Execution units broadcast completed physical register tags on a Common Data Bus (CDB), matching waiting instruction tags",
        "Reservation stations query main RAM memory",
        "The operating system sends an IPI interrupt",
        "By checking clock timers"
      ],
      "c": 0,
      "hint": "Bypass/CDB networks broadcast result tags; reservation stations match tags and mark operands ready."
    },
    {
      "q": "What is the Reorder Buffer (ROB)?",
      "a": [
        "A circular FIFO hardware queue that tracks in-flight instructions in strict program order to enforce in-order commit and state retirement",
        "A disk drive sector buffer",
        "A memory page table queue",
        "A network routing buffer"
      ],
      "c": 0,
      "hint": "The ROB holds in-flight instructions in program order, ensuring state modifications commit sequentially."
    },
    {
      "q": "Why MUST an Out-of-Order processor commit (retire) instructions strictly IN-ORDER?",
      "a": [
        "To guarantee precise exception handling, precise interrupt processing, and correct architectural state rollbacks",
        "Because out-of-order commit is illegal in C++",
        "To prevent hard drive sector corruption",
        "Because RAM cannot write data out of order"
      ],
      "c": 0,
      "hint": "In-order commit ensures that if an exception occurs, architectural state reflects exact program sequential execution."
    },
    {
      "q": "What is the difference between an Architectural Register File (ARF) and a Unified Physical Register File (PRF)?",
      "a": [
        "ARF holds committed state matching ISA register names; PRF holds all speculative and committed physical register values indexed by physical tags",
        "ARF is stored on hard drive; PRF is stored in RAM",
        "ARF uses float numbers; PRF uses integers",
        "Both terms mean secondary storage"
      ],
      "c": 0,
      "hint": "PRF unifies speculative and architectural state in a single large physical register array."
    },
    {
      "q": "What is 'Head-of-Line Blocking' in an Out-of-Order processor queue?",
      "a": [
        "When an un-ready instruction at the head of a non-out-of-order queue prevents younger ready instructions behind it from executing",
        "A traffic gridlock on motherboard buses",
        "A deadlock in network routers",
        "Operating system thread preemption"
      ],
      "c": 0,
      "hint": "Head-of-line blocking occurs in rigid FIFO queues when an un-ready instruction blocks subsequent ready instructions."
    },
    {
      "q": "How do Reservation Stations eliminate Head-of-Line Blocking?",
      "a": [
        "By searching across ALL entries in the reservation station dynamically and issuing ANY instruction whose operands are ready",
        "By deleting blocked instructions",
        "By converting instructions into NOPs",
        "By clearing physical RAM"
      ],
      "c": 0,
      "hint": "Reservation stations inspect all entries non-sequentially, issuing any instruction with ready operands."
    },
    {
      "q": "What is a Load/Store Queue (LSQ) in an Out-of-Order execution core?",
      "a": [
        "Specialized queues (Load Queue and Store Queue) that track memory operations out-of-order while guaranteeing memory disambiguation",
        "A hard drive buffer queue",
        "An OS task queue",
        "A display buffer"
      ],
      "c": 0,
      "hint": "LSQs manage out-of-order memory operations, enforcing memory ordering and store-to-load forwarding."
    },
    {
      "q": "What is Store-to-Load Forwarding in an LSQ?",
      "a": [
        "Forwarding data from a pending Store in the Store Queue directly to a younger Load reading the exact same memory address, bypassing RAM",
        "Writing data directly to secondary storage",
        "Forwarding instructions to the IF stage",
        "Reading page tables from ROM"
      ],
      "c": 0,
      "hint": "Store Queue forwarding supplies data to younger loads instantly if addresses match, avoiding memory access delays."
    },
    {
      "q": "What is Memory Disambiguation?",
      "a": [
        "Hardware logic in the LSQ that checks whether a speculative Load targets the same memory address as an older, un-evaluated Store",
        "Formatting memory chips",
        "Clearing virtual page tables",
        "Sorting text files on disk"
      ],
      "c": 0,
      "hint": "Memory disambiguation prevents loads from speculatively reading stale RAM data before preceding stores compute their addresses."
    },
    {
      "q": "What happens if a speculative Load executes before an older Store, and the LSQ later discovers their memory addresses MATCH (Memory Violation)?",
      "a": [
        "Memory Order Violation trap: the speculative Load and all younger instructions are flushed from the ROB and re-executed",
        "The CPU crashes permanently",
        "The data is written to hard drive sector 0",
        "The operation is ignored"
      ],
      "c": 0,
      "hint": "Memory order violations trigger pipeline flushes from the faulting Load onward to restore correct memory semantics."
    },
    {
      "q": "What is the Retirement / Commit stage of an OoO processor?",
      "a": [
        "Moving completed instruction results at the head of the ROB into permanent architectural state and freeing physical registers",
        "Turning off CPU core power",
        "Deleting assembly code",
        "Rebooting the operating system"
      ],
      "c": 0,
      "hint": "Commit/Retire commits ROB head entries to architectural state in strict program order."
    },
    {
      "q": "What happens to physical registers when an instruction commits in a Unified PRF architecture?",
      "a": [
        "The physical register holding the PREVIOUS value of the destination architectural register is freed back to the free list",
        "The committed physical register is deleted",
        "All physical registers are set to zero",
        "Data is written to secondary storage"
      ],
      "c": 0,
      "hint": "Committing updates the architectural map, freeing the old physical register previously bound to that ISA register."
    },
    {
      "q": "Why does Out-of-Order execution consume significantly higher electrical power than In-Order execution?",
      "a": [
        "Complex continuous associative searches in reservation stations, RAT lookups, LSQ address matching, and ROB management logic",
        "OoO engines run at 100x higher voltage",
        "OoO engines use liquid nitrogen pumps",
        "OoO engines run hard drive motors continuously"
      ],
      "c": 0,
      "hint": "Associative tag matching across reservation stations, RAT lookups, LSQ checks, and ROB updates consume high dynamic power."
    },
    {
      "q": "Which modern processors feature Out-of-Order execution cores?",
      "a": [
        "High-performance desktop and server CPUs (Intel Core, AMD Ryzen, Apple M-series, ARM Cortex-A78/X-series)",
        "8-bit microcontrollers (Arduino ATmega)",
        "Basic smartcard chips",
        "Simple paper tape readers"
      ],
      "c": 0,
      "hint": "All modern high-performance CPUs (Apple Silicon, Intel, AMD, ARM Cortex-X) use Out-of-Order execution engines."
    }
  ],
  "speculation": [
    {
      "q": "Why is high-accuracy Branch Prediction MANDATORY for wide Out-of-Order Superscalar processors?",
      "a": [
        "Deep/wide OoO pipelines hold dozens of in-flight instructions; a branch misprediction wastes tens of execution slots during pipeline flushes",
        "Branch prediction increases hard drive space",
        "Branch prediction eliminates physical RAM",
        "Branch prediction runs software without compilers"
      ],
      "c": 0,
      "hint": "Wide OoO pipelines have deep execution windows; mispredictions flush dozens of in-flight instructions, severely hurting IPC."
    },
    {
      "q": "What is Speculative Execution in an Out-of-Order processor?",
      "a": [
        "Fetching, decoding, renaming, and executing instructions down a predicted branch path BEFORE the branch condition is resolved",
        "Buying computer chips on stock markets",
        "Writing un-tested code",
        "Running programs without power"
      ],
      "c": 0,
      "hint": "Speculative execution processes predicted instructions out-of-order, holding results un-committed until branch validation."
    },
    {
      "q": "How does a Reorder Buffer (ROB) isolate speculative execution from permanent Architectural State?",
      "a": [
        "Speculative results are written to physical registers/ROB entries, but CANNOT modify architectural state until the branch resolves correctly and commits",
        "Speculative results are saved to hard drive sector 0",
        "Speculative results are sent over network cables",
        "Speculative results clear page tables"
      ],
      "c": 0,
      "hint": "ROB acts as a firewall: speculative outputs remain un-committed until the branch resolves as correctly predicted."
    },
    {
      "q": "What complete sequence of events occurs when a Branch Misprediction is detected in the EX stage of an OoO core?",
      "a": [
        "1) Squash speculative ROB entries younger than the branch; 2) Roll back RAT to pre-branch state; 3) Redirect Fetch to correct target PC",
        "Reboot the operating system kernel",
        "Delete all C source code files",
        "Clear physical RAM memory"
      ],
      "c": 0,
      "hint": "Misprediction recovery squashes speculative ROB entries, restores pre-branch RAT mappings, and redirects IF to the correct PC."
    },
    {
      "q": "What is a Branch Target Buffer (BTB)?",
      "a": [
        "An associative hardware cache accessed during the IF stage that predicts the target address of branch instructions",
        "A secondary disk storage partition",
        "An OS task queue",
        "A floating-point register file"
      ],
      "c": 0,
      "hint": "BTB provides instant branch target addresses during IF, avoiding target calculation delays."
    },
    {
      "q": "What is a Pattern History Table (PHT)?",
      "a": [
        "A hardware table of 2-bit saturating counters indexed by branch address bits used to predict Taken vs Not-Taken branch direction",
        "A table of hard drive sector layout",
        "An OS page table directory",
        "A compiler optimization flag"
      ],
      "c": 0,
      "hint": "PHT stores 2-bit saturating counter states to predict conditional branch direction."
    },
    {
      "q": "What is a Global Branch History Register (GBHR)?",
      "a": [
        "A shift register that records the Taken/Not-Taken outcomes of the most recent N global branches across the entire program",
        "A register storing CPU fan speed",
        "A register storing total system RAM",
        "A register holding the OS kernel address"
      ],
      "c": 0,
      "hint": "GBHR tracks global execution path history to predict correlated branches."
    },
    {
      "q": "How does a Gshare Branch Predictor combine branch address bits and global branch history?",
      "a": [
        "It XORs the branch instruction PC address bits with the Global Branch History Register bits to index the Pattern History Table",
        "It adds PC to hard drive sector numbers",
        "It multiplies PC by 2",
        "It clears global history on every branch"
      ],
      "c": 0,
      "hint": "Gshare XORs PC bits with global history bits to reduce alias collisions in branch prediction tables."
    },
    {
      "q": "What is a TAGE (TAGged Geometric history length) Branch Predictor?",
      "a": [
        "A state-of-the-art predictor using multiple tagged tables indexed by geometrically increasing history lengths, achieving 95%+ accuracy",
        "A predictor that runs on secondary disk drives",
        "A predictor designed for 8-bit microcontrollers",
        "A simple 1-bit predictor"
      ],
      "c": 0,
      "hint": "TAGE is the benchmark dynamic branch predictor in modern CPUs, using multiple history lengths to capture complex correlations."
    },
    {
      "q": "What is a Return Address Stack (RAS) and why is it used?",
      "a": [
        "A dedicated hardware LIFO stack that pushes PC+4 on procedure `CALL` and pops to predict return addresses for `RET` instructions",
        "A stack stored on hard drives",
        "An OS thread stack",
        "A floating-point queue"
      ],
      "c": 0,
      "hint": "RAS accurately predicts subroutine return targets by matching nested call/return stacks."
    },
    {
      "q": "What is Speculative Load Execution?",
      "a": [
        "Issuing a Load instruction speculatively before older Store target addresses are fully resolved",
        "Loading software from magnetic tape",
        "Reading files from hard drive sector 0",
        "Loading instructions without power"
      ],
      "c": 0,
      "hint": "Speculative loading executes loads ahead of unresolved stores, relying on LSQ memory disambiguation to catch violations."
    },
    {
      "q": "What is a Memory Order Violation flush caused by speculative load execution?",
      "a": [
        "A pipeline flush triggered when an older Store computes its target address and finds a younger speculative Load read stale data from that address",
        "A physical hard drive collision",
        "An OS kernel memory protection fault",
        "A floating-point division error"
      ],
      "c": 0,
      "hint": "If a speculative load read stale data before an older store to the same address executed, the pipeline flushes the speculative load."
    },
    {
      "q": "How does Speculative Execution impact Security (e.g. Spectre and Meltdown vulnerabilities)?",
      "a": [
        "Speculatively executed instructions alter micro-architectural state (like L1 cache lines), creating side-channels that leak secret data",
        "Speculative execution deletes hard drive files",
        "Speculative execution turns off CPU power",
        "Speculative execution destroys physical RAM"
      ],
      "c": 0,
      "hint": "Spectre/Meltdown exploits speculative execution side-effects (cache line fills) to extract unauthorized memory secrets."
    },
    {
      "q": "What micro-architectural state is modified during speculative execution even when an instruction is squashed?",
      "a": [
        "L1/L2 Data Caches, Translation Lookaside Buffers (TLB), and Branch Predictor Tables",
        "Architectural Register File",
        "Hard drive persistent files",
        "Main memory BIOS ROM"
      ],
      "c": 0,
      "hint": "Speculative memory accesses leave footprint artifacts in L1 cache lines and TLB entries, enabling cache side-channel attacks."
    },
    {
      "q": "How do modern CPUs mitigate Spectre side-channel attacks?",
      "a": [
        "Hardware fences (`LFENCE`), speculative barrier instructions, branch target injection defenses, and isolated page tables (KPTI)",
        "Disabling CPU caches entirely",
        "Removing branch instructions from ISAs",
        "Running computers without electricity"
      ],
      "c": 0,
      "hint": "Mitigations use hardware fences, speculative barriers, and OS isolation (KPTI) to block speculative cache leaks."
    },
    {
      "q": "What is Branch Misprediction Recovery Latency in a modern OoO core?",
      "a": [
        "The time (cycles) from misprediction detection in EX until the first correct-path instruction reaches the EX stage (typically 15-20+ cycles)",
        "0 cycles",
        "1000 cycles",
        "1 cycle"
      ],
      "c": 0,
      "hint": "Deep pipelines require 15-20+ cycles to flush, redirect fetch, decode, rename, and issue correct path instructions."
    },
    {
      "q": "What is an Indirect Branch (e.g. `JMP [R1]`) and why is it challenging to predict?",
      "a": [
        "A branch whose target address is stored in a register/memory location and can change dynamically at runtime (requiring Indirect Predictors)",
        "A branch that jumps to hard drive sector 0",
        "A branch that runs in user mode only",
        "A branch with 0 target address"
      ],
      "c": 0,
      "hint": "Indirect branches target dynamic register addresses, requiring specialized target predictors (like ITLB / BTB)."
    },
    {
      "q": "What is a Branch Target Predictor vs a Branch Direction Predictor?",
      "a": [
        "Direction Predictor: predicts Taken vs Not-Taken (boolean); Target Predictor: predicts the 32/64-bit target PC address",
        "Direction Predictor runs on disk; Target Predictor runs in RAM",
        "Both terms mean floating-point addition",
        "Target Predictor predicts CPU temperature"
      ],
      "c": 0,
      "hint": "Direction predictors predict Taken/Not-Taken; Target predictors supply the target PC address."
    },
    {
      "q": "What is 'Speculative Store Buffering' in the Store Queue?",
      "a": [
        "Holding speculative Store data in the Store Queue so it CANNOT modify physical L1 data cache until the Store instruction commits in the ROB",
        "Writing stores to hard drive sector 0",
        "Clearing physical RAM",
        "Sending stores over network cables"
      ],
      "c": 0,
      "hint": "Store Queues isolate speculative writes, flushing data to L1 cache only after the store commits in-order."
    },
    {
      "q": "Why is speculative execution essential for modern high-performance microprocessors?",
      "a": [
        "Without speculative execution, deep out-of-order pipelines would spend 30%-50%+ of execution time stalled waiting for branch resolutions",
        "Speculative execution eliminates the need for RAM",
        "Speculative execution formats secondary storage",
        "Speculative execution replaces software compilers"
      ],
      "c": 0,
      "hint": "Speculative execution keeps deep out-of-order execution windows full, driving real-world IPC performance."
    }
  ],
  "day-11-extra-1": [
    {
      "q": "What is Issue Width in a superscalar processor?",
      "a": [
        "The maximum number of instructions the processor can dispatch/issue from issue queues to execution units in a single clock cycle",
        "The physical width of the motherboard bus in inches",
        "The storage size of the L1 cache",
        "The number of pins on the CPU socket"
      ],
      "c": 0,
      "hint": "Issue Width defines peak parallel instruction dispatch capacity per clock cycle."
    },
    {
      "q": "In a 4-wide superscalar CPU, what is the theoretical peak instruction issue rate?",
      "a": [
        "4 instructions per cycle",
        "1 instruction per cycle",
        "16 instructions per cycle",
        "0.5 instructions per cycle"
      ],
      "c": 0,
      "hint": "A 4-wide engine can issue up to 4 instructions per cycle."
    },
    {
      "q": "What are Heterogeneous Execution Units in a superscalar core?",
      "a": [
        "Specialized execution units (e.g. Integer ALUs, Vector/SIMD units, Floating-Point ALUs, Branch Units, Load/Store AGUs) tailored for specific instruction types",
        "Execution units located on different server towers",
        "Execution units made of plastic and metal",
        "Hard drive head controllers"
      ],
      "c": 0,
      "hint": "Execution units are specialized (Int ALU, FP, Vector, AGU) to handle distinct instruction operations concurrently."
    },
    {
      "q": "What is an Address Generation Unit (AGU)?",
      "a": [
        "A dedicated execution unit that calculates memory addresses (`Base + Offset`) for Load and Store instructions",
        "A unit that assigns IP addresses to servers",
        "A unit that generates MAC addresses",
        "A unit that formats hard drive sectors"
      ],
      "c": 0,
      "hint": "AGUs calculate memory address offsets for load and store operations."
    },
    {
      "q": "What is an Execution Port in a superscalar dispatch engine?",
      "a": [
        "An interface connecting the reservation stations to one or more execution units through which ready instructions are dispatched",
        "A USB port on the computer chassis",
        "An Ethernet network port",
        "A serial monitor port"
      ],
      "c": 0,
      "hint": "Execution ports route ready instructions from issue queues to specific functional units."
    },
    {
      "q": "If a 4-wide superscalar CPU has 2 Integer ALUs and 2 Load/Store AGUs, what happens if 4 Integer ADD instructions are ready in the same cycle?",
      "a": [
        "Structural Port Contention: only 2 ADD instructions can issue to the 2 Integer ALUs; the remaining 2 ADDs must wait for the next cycle",
        "All 4 ADDs execute in 0 cycles",
        "The CPU reboots",
        "The extra ADDs are sent to secondary hard drive storage"
      ],
      "c": 0,
      "hint": "Port contention occurs when ready instruction types exceed the available functional units for that instruction category."
    },
    {
      "q": "What is Pipeline Flow Alignment across superscalar stages?",
      "a": [
        "Balancing stage bandwidths so Fetch Width >= Decode Width >= Rename Width >= Issue Width >= Commit Width",
        "Aligning hard drive sectors with RAM frames",
        "Aligning display pixels",
        "Aligning CPU voltage lines"
      ],
      "c": 0,
      "hint": "Balanced front-end width ensures downstream execution units are fully fed without bottlenecking."
    },
    {
      "q": "Why does a multi-ported Physical Register File (PRF) scale in area and complexity as Issue Width increases?",
      "a": [
        "An N-wide issue engine with 3-operand instructions requires up to 2N Read Ports and N Write Ports, scaling register file silicon area as O(N^2)",
        "PRFs require liquid nitrogen cooling at 4-wide",
        "PRFs replace main RAM memory",
        "PRFs store assembly code comments"
      ],
      "c": 0,
      "hint": "Register file port counts scale linearly with issue width, driving area and access latency quadratically O(N^2)."
    },
    {
      "q": "What is a Unified Reservation Station vs Distributed Reservation Stations?",
      "a": [
        "Unified: single pool queue serving all execution ports; Distributed: separate dedicated queues for Integer, FP, and Memory units",
        "Unified uses hard drives; Distributed uses RAM",
        "Unified runs in kernel mode; Distributed runs in user mode",
        "Both terms mean cloud servers"
      ],
      "c": 0,
      "hint": "Unified queues share issue entries across all ports; Distributed queues assign dedicated queues per execution domain."
    },
    {
      "q": "What is the primary advantage of Distributed Reservation Stations over a Unified Reservation Station?",
      "a": [
        "Simpler, smaller queue logic per execution domain, enabling higher clock frequencies and lower power consumption",
        "Total elimination of main memory",
        "Inability to execute branch instructions",
        "Zero silicon area"
      ],
      "c": 0,
      "hint": "Distributed queues split issue logic, reducing entry counts and tag-matching complexity per queue."
    },
    {
      "q": "What is an Op-Cache (Micro-op Cache / uop Cache)?",
      "a": [
        "A high-speed cache that stores pre-decoded micro-ops, allowing the CPU to bypass the complex x86 Instruction Fetch and Decode stages",
        "A cache for hard drive files",
        "A cache for web browser pages",
        "A BIOS software queue"
      ],
      "c": 0,
      "hint": "Op-caches store decoded uops, feeding the rename engine directly and bypassing front-end decode bottlenecks."
    },
    {
      "q": "How does an Op-Cache improve superscalar throughput in x86 processors?",
      "a": [
        "It supplies up to 6-8 micro-ops per cycle directly to the rename engine with lower latency and power than x86 instruction decoders",
        "It eliminates physical register files",
        "It converts x86 code into C source files",
        "It speeds up hard drive spinning"
      ],
      "c": 0,
      "hint": "Bypassing x86 decoders delivers high uop bandwidth at lower latency and power consumption."
    },
    {
      "q": "What is Fused Multiply-Add (FMA) in floating-point execution units?",
      "a": [
        "A hardware execution unit that performs `(A x B) + C` in a single calculation with a single rounding step",
        "Fusing two physical CPUs together",
        "Adding two hard drives together",
        "Fusing network sockets"
      ],
      "c": 0,
      "hint": "FMA computes multiplication and addition in 1 hardware pass, doubling floating-point peak throughput and reducing rounding error."
    },
    {
      "q": "Why do modern superscalar processors include SIMD / Vector execution units (AVX-512, ARM Neon/SVE)?",
      "a": [
        "To execute data-parallel matrix and array calculations across 128-bit, 256-bit, or 512-bit wide vector registers",
        "To read text files faster",
        "To manage operating system page tables",
        "To format hard drive sectors"
      ],
      "c": 0,
      "hint": "Vector units perform SIMD operations on wide registers, boosting data-parallel math throughput."
    },
    {
      "q": "What is Instruction Fusion (e.g. Macro-op Fusion / Micro-op Fusion)?",
      "a": [
        "Combining two adjacent instructions (like a Compare and a Branch) into a single micro-op that consumes 1 pipeline slot",
        "Fusing hard drive partitions",
        "Fusing CPU cores together",
        "Fusing network packets"
      ],
      "c": 0,
      "hint": "Instruction fusion merges complementary adjacent operations into single uops, increasing effective pipeline capacity."
    },
    {
      "q": "What is Execution Clustered Architecture?",
      "a": [
        "Partitioning execution units and physical register files into distinct clusters (e.g. Cluster A and Cluster B) to reduce wire delays",
        "Connecting server towers in a cluster",
        "Running software on external drives",
        "Formatting secondary storage"
      ],
      "c": 0,
      "hint": "Clustering splits wide execution engines into localized clusters to mitigate cross-chip wire propagation delays."
    },
    {
      "q": "What is the impact of an Execution Port Conflict on real-world IPC?",
      "a": [
        "It causes dispatch stalls for ready instructions targeting occupied ports, dropping IPC below peak width",
        "It increases peak IPC to infinity",
        "It reboots the CPU core",
        "It clears physical RAM"
      ],
      "c": 0,
      "hint": "Port contention holds back ready instructions, reducing cycle throughput."
    },
    {
      "q": "In a 6-wide superscalar CPU with 4 Integer ALUs, what is the maximum number of Integer ADD instructions that can issue in 1 cycle?",
      "a": [
        "4 ADD instructions (bounded by the 4 Integer ALUs)",
        "6 ADD instructions",
        "1 ADD instruction",
        "64 ADD instructions"
      ],
      "c": 0,
      "hint": "Issue rate is capped by functional unit count: 4 ALUs can execute at most 4 ADDs per cycle."
    },
    {
      "q": "How does a superscalar core handle Floating-Point vs Integer execution latency differences?",
      "a": [
        "Integer ALUs typically have 1-cycle latency; FP units have multi-cycle latency (3-5 cycles), managed out-of-order via ROB and reservation stations",
        "FP instructions freeze the entire CPU for 1 hour",
        "Integer instructions are executed on secondary hard drives",
        "FP instructions bypass the ROB"
      ],
      "c": 0,
      "hint": "Dynamic scheduling buffers multi-cycle FP operations in issue queues while independent integer operations continue executing."
    },
    {
      "q": "What design tradeoff governs superscalar Issue Width selection?",
      "a": [
        "Balancing parallel issue throughput gains against O(N^2) area/power costs of register ports, bypass networks, and issue queue complexity",
        "Balancing hard drive size against RAM size",
        "Balancing monitor resolution against keyboard speed",
        "Balancing operating system versions"
      ],
      "c": 0,
      "hint": "Architects balance issue width throughput against quadratic silicon area, dynamic power, and physical wiring limits."
    }
  ],
  "day-11-extra-2": [
    {
      "q": "What is a Precise Exception (or Precise Interrupt) in computer architecture?",
      "a": [
        "An exception state where all instructions preceding the faulting instruction have fully committed, and no instruction following it has modified state",
        "An exception that occurs at exactly 12:00 PM",
        "An exception caused by hard drive power failure",
        "An error that cannot be fixed"
      ],
      "c": 0,
      "hint": "Precise exceptions guarantee that architectural state matches strict sequential instruction execution up to the exact faulting instruction."
    },
    {
      "q": "Why does Out-of-Order Execution naturally threaten Precise Exceptions?",
      "a": [
        "Because younger instructions may execute and modify registers/memory OUT OF ORDER before an older instruction triggers an exception",
        "Because OoO engines do not have Program Counters",
        "Because OoO engines operate without RAM",
        "Because OoO engines run in user mode only"
      ],
      "c": 0,
      "hint": "Executing younger code ahead of older faulting code would corrupt architectural state if an exception occurred."
    },
    {
      "q": "What two strict conditions MUST be satisfied for an exception to be considered Precise?",
      "a": [
        "1) All instructions prior to the exception PC must be committed; 2) No instruction at or after the exception PC has modified architectural state",
        "1) Hard drive is formatted; 2) CPU clock is turned off",
        "1) RAM is cleared; 2) BIOS is updated",
        "1) User mode is disabled; 2) Kernel mode is deleted"
      ],
      "c": 0,
      "hint": "Precise exceptions require exact sequential boundaries: prior instructions complete, faulting and subsequent instructions commit nothing."
    },
    {
      "q": "How does the Reorder Buffer (ROB) guarantee Precise Exceptions in an Out-of-Order processor?",
      "a": [
        "Exceptions are recorded in ROB entries as instructions execute OoO, but exceptions are TRAPPED only when the faulting instruction reaches the HEAD of the ROB to commit",
        "ROB deletes exception instructions",
        "ROB writes exceptions to secondary disk storage",
        "ROB reboots the operating system instantly"
      ],
      "c": 0,
      "hint": "ROB delays exception handling until the faulting instruction reaches the head of the ROB for in-order commit."
    },
    {
      "q": "What is an Imprecise Exception?",
      "a": [
        "An exception where architectural state is corrupted because younger instructions committed results before an older instruction faulted",
        "An exception that happens randomly",
        "An exception caused by hard drive sector errors",
        "An exception written in C source code"
      ],
      "c": 0,
      "hint": "Imprecise exceptions leave architectural registers inconsistent, making software recovery or debugging impossible."
    },
    {
      "q": "Why are Imprecise Exceptions unacceptable in modern general-purpose processors?",
      "a": [
        "They prevent reliable operating system virtual memory page fault handling, process debugging, and software fault recovery",
        "They make physical RAM chips explode",
        "They are illegal under C++ language rules",
        "They turn off CPU power fans"
      ],
      "c": 0,
      "hint": "Virtual memory demand paging and OS debugging require precise state restoration to resume faulting processes."
    },
    {
      "q": "How does a demand paging Page Fault depend on Precise Exceptions?",
      "a": [
        "The OS page fault handler must save the precise faulting PC, load the missing page from disk, and re-execute the exact faulting instruction seamlessly",
        "Page faults format hard drive sectors",
        "Page faults turn off CPU power",
        "Page faults require manual hardware setup"
      ],
      "c": 0,
      "hint": "Demand paging requires exact state restoration so the faulting load/store instruction can be re-executed cleanly after disk I/O."
    },
    {
      "q": "What happens to speculatively executed younger instructions in the ROB when an older instruction traps at the head of the ROB?",
      "a": [
        "All younger speculative entries in the ROB are flushed/squashed, restoring physical register mappings via RAT rollback",
        "Younger instructions are written to hard drive sector 0",
        "Younger instructions are sent to main RAM",
        "Younger instructions are executed 100 times"
      ],
      "c": 0,
      "hint": "Trapping at ROB commit flushes all younger speculative ROB entries and rolls back RAT state."
    },
    {
      "q": "How does an Out-of-Order processor rollback the Register Alias Table (RAT) during an exception trap?",
      "a": [
        "By copying the committed Architectural State Map into the active RAT (or stepping back ROB state entries)",
        "By clearing all physical RAM memory",
        "By formatting secondary hard drive storage",
        "By turning off CPU electrical power"
      ],
      "c": 0,
      "hint": "RAT state is restored from the architectural map, discarding speculative physical register mappings."
    },
    {
      "q": "What is the difference between a Synchronous Exception and an Asynchronous Interrupt regarding precise handling?",
      "a": [
        "Synchronous (e.g. divide-by-zero, page fault) generated by instruction execution; Asynchronous (e.g. timer, I/O) generated by external hardware",
        "Synchronous runs on hard drives; Asynchronous runs in RAM",
        "Asynchronous exceptions cannot be precise",
        "Both terms mean BIOS firmware traps"
      ],
      "c": 0,
      "hint": "Synchronous traps originate from internal instruction execution; Asynchronous interrupts originate from external hardware events."
    },
    {
      "q": "How does the ROB process an Asynchronous Hardware Interrupt precisely?",
      "a": [
        "The CPU stops committing new instructions from the ROB, allows in-flight instructions prior to the interrupt point to commit, then traps at the ROB head",
        "The CPU reboots instantly",
        "The CPU flushes all main RAM memory",
        "The CPU clears all physical registers"
      ],
      "c": 0,
      "hint": "Asynchronous interrupts halt new commits, drain prior in-flight ROB entries, and trap cleanly at the precise instruction boundary."
    },
    {
      "q": "What is a Future File architecture for precise exception management?",
      "a": [
        "Maintaining an Architectural Register File (committed) alongside a Future Register File (updated speculatively by OoO execution)",
        "Storing future files on secondary storage",
        "A file system for hard drives",
        "A BIOS setup utility"
      ],
      "c": 0,
      "hint": "Future File pairs a speculative register file (for fast OoO execution) with an architectural file (for precise recovery)."
    },
    {
      "q": "What is a History Buffer architecture for precise exception management?",
      "a": [
        "Storing old original register values in a LIFO History Buffer so speculative updates can be undone step-by-step during an exception",
        "Storing web browser history on disk",
        "Storing CPU temperature logs",
        "Storing system log files"
      ],
      "c": 0,
      "hint": "History Buffers log overwritten register values to unwind state during exception rollbacks."
    },
    {
      "q": "Why CANNOT Store instructions speculatively write directly to physical main memory or L1 Data Cache in an OoO processor?",
      "a": [
        "Memory writes CANNOT be un-done; stores must stay buffered in the Store Queue until the Store instruction commits at the head of the ROB",
        "Memory writes take 1000 hours",
        "L1 cache does not accept writes",
        "Main memory is read-only"
      ],
      "c": 0,
      "hint": "RAM writes are irreversible side-effects; stores remain isolated in Store Queues until ROB commit."
    },
    {
      "q": "At what exact moment is a Store instruction allowed to write its data to the L1 Data Cache?",
      "a": [
        "Immediately AFTER the Store instruction reaches the HEAD of the ROB and safely COMMITS",
        "As soon as the instruction is fetched",
        "During the Register Rename stage",
        "Before the instruction is decoded"
      ],
      "c": 0,
      "hint": "Stores drain data from Store Queue to L1 cache only after reaching the ROB head for safe commit."
    },
    {
      "q": "What happens if a floating-point divide instruction generates a Divide-By-Zero exception in an OoO engine?",
      "a": [
        "The exception flag is set in the instruction's ROB entry; when it reaches ROB head, speculative state is flushed and the exception handler is invoked",
        "The CPU explodes physically",
        "The code is converted into integer additions",
        "The exception is written to hard drive sector 0"
      ],
      "c": 0,
      "hint": "FP divide exceptions record a trap flag in the ROB, executing the handler when the instruction reaches ROB head."
    },
    {
      "q": "How do hardware Debug Breakpoints (e.g. `INT 3` or trap instructions) rely on Precise Exceptions?",
      "a": [
        "Debuggers require exact register and memory state at the precise breakpoint instruction so developers can inspect program variables accurately",
        "Breakpoints format secondary hard drives",
        "Breakpoints clear physical RAM memory",
        "Breakpoints turn off CPU cooling fans"
      ],
      "c": 0,
      "hint": "Debugging relies on precise state to inspect exact register and memory contents at the breakpoint."
    },
    {
      "q": "What is the performance overhead of maintaining Precise Exception hardware in OoO processors?",
      "a": [
        "Large silicon area and dynamic power consumed by ROB queues, store buffering, and RAT checkpoint rollback hardware",
        "90% drop in clock frequency",
        "Total loss of RAM capacity",
        "Elimination of execution units"
      ],
      "c": 0,
      "hint": "ROB queues, store buffers, and RAT checkpointing consume silicon area and power to ensure precise recovery."
    },
    {
      "q": "How does a precise exception handle instructions executing in speculative branch paths?",
      "a": [
        "If a speculative branch path instruction encounters an exception, the exception is IGNORED unless that branch path actually commits",
        "The OS crashes immediately",
        "The exception is written to disk",
        "The computer reboots"
      ],
      "c": 0,
      "hint": "Speculative exceptions are suppressed; if the branch was mispredicted, the speculative path (and its exception) is flushed cleanly."
    },
    {
      "q": "Which statement synthesizes the role of Precise Exceptions in modern computer architecture?",
      "a": [
        "Precise exceptions bridge out-of-order execution hardware performance with clean, sequential software semantics, supporting virtual memory, debugging, and fault recovery",
        "Precise exceptions allow computers to run without electricity",
        "Precise exceptions eliminate the need for operating system kernels",
        "Precise exceptions force all programs to run in uniprogramming mode"
      ],
      "c": 0,
      "hint": "Precise exceptions reconcile out-of-order execution performance with strict sequential execution state semantics."
    }
  ]
};
})(typeof window === "undefined" ? null : window);

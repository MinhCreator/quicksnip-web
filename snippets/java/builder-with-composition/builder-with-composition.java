public class Computer {
    private final CPU cpu;
    private final RAM ram;
    private final Storage storage;
    private final GPU gpu;           // optional

    private Computer(Builder builder) {
        this.cpu = builder.cpu;
        this.ram = builder.ram;
        this.storage = builder.storage;
        this.gpu = builder.gpu;
    }

    // Getters...

    public static class Builder {
        private CPU cpu;
        private RAM ram;
        private Storage storage;
        private GPU gpu;

        public Builder cpu(CPU cpu) { this.cpu = cpu; return this; }
        public Builder ram(RAM ram) { this.ram = ram; return this; }
        public Builder storage(Storage storage) { this.storage = storage; return this; }
        public Builder gpu(GPU gpu) { this.gpu = gpu; return this; }

        public Computer build() {
            if (cpu == null || ram == null || storage == null) {
                throw new IllegalStateException("CPU, RAM, Storage required");
            }
            return new Computer(this);
        }
    }
}

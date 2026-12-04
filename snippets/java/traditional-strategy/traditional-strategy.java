public interface CompressionStrategy {
    byte[] compress(byte[] data);
    byte[] decompress(byte[] data);
}

public class ZipCompression implements CompressionStrategy {
    @Override
    public byte[] compress(byte[] data) {
        System.out.println("Compressing with ZIP");
        return data; // actual zip logic
    }

    @Override
    public byte[] decompress(byte[] data) {
        System.out.println("Decompressing with ZIP");
        return data;
    }
}

public class GzipCompression implements CompressionStrategy {
    @Override
    public byte[] compress(byte[] data) {
        System.out.println("Compressing with GZIP");
        return data;
    }

    @Override
    public byte[] decompress(byte[] data) {
        System.out.println("Decompressing with GZIP");
        return data;
    }
}

// Context
public class FileProcessor {
    private CompressionStrategy strategy;

    public FileProcessor(CompressionStrategy strategy) {
        this.strategy = strategy;
    }

    public void setStrategy(CompressionStrategy strategy) {
        this.strategy = strategy;
    }

    public byte[] save(byte[] data) {
        return strategy.compress(data);
    }

    public byte[] load(byte[] compressed) {
        return strategy.decompress(compressed);
    }
}

// Usage
FileProcessor processor = new FileProcessor(new ZipCompression());
processor.save(data);
processor.setStrategy(new GzipCompression());
processor.save(data);

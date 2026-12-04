public abstract class DocumentGenerator {
    // Factory method
    protected abstract Document createDocument();

    public Document generate(String content) {
        Document doc = createDocument();
        doc.setContent(content);
        doc.validate();
        return doc;
    }
}

public class PdfGenerator extends DocumentGenerator {
    @Override
    protected Document createDocument() {
        return new PdfDocument();
    }
}

public class HtmlGenerator extends DocumentGenerator {
    @Override
    protected Document createDocument() {
        return new HtmlDocument();
    }
}

// Usage
DocumentGenerator generator = new PdfGenerator();
Document doc = generator.generate("Hello");

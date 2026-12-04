sealed interface Tree permits Leaf, Node {}
record Leaf(int value) implements Tree {}
record Node(Tree left, Tree right) implements Tree {}

public int sum(Tree tree) {
    return switch (tree) {
        case Leaf(int v) -> v;
        case Node(Tree left, Tree right) -> sum(left) + sum(right);
        // No default needed - exhaustive over sealed types
    };
}
